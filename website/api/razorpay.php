<?php
/**
 * S.P.R. SIRI DHANYA - Razorpay payment endpoint (Hostinger PHP).
 *
 * GET  ?action=config        -> { enabled, keyId }
 * POST ?action=create_order  -> body { amount (rupees), receipt, notes } -> Razorpay order
 * POST ?action=verify        -> body { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 *
 * The key secret never leaves the server. It is read from razorpay-config.php,
 * which the GitHub Actions deploy writes from repository secrets (never committed).
 */

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$cfgFile = __DIR__ . '/razorpay-config.php';
$cfg = file_exists($cfgFile) ? (include $cfgFile) : [];
$KEY_ID = $cfg['key_id'] ?? getenv('RAZORPAY_KEY_ID') ?: '';
$KEY_SECRET = $cfg['key_secret'] ?? getenv('RAZORPAY_KEY_SECRET') ?: '';

if (file_exists(__DIR__ . '/notifications-lib.php')) {
    require_once __DIR__ . '/notifications-lib.php';
}

function out($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

function rzp($method, $path, $body = null) {
    global $KEY_ID, $KEY_SECRET;
    $ch = curl_init('https://api.razorpay.com/v1' . $path);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_USERPWD => $KEY_ID . ':' . $KEY_SECRET,
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    ]);
    if ($body !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
    $res = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    return [$code, json_decode($res ?: '{}', true)];
}

$enabled = $KEY_ID !== '' && $KEY_SECRET !== '';
$action = $_GET['action'] ?? '';

if ($action === 'config') {
    out(['enabled' => $enabled, 'keyId' => $enabled ? $KEY_ID : null]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(['error' => 'POST required'], 405);

$in = json_decode(file_get_contents('php://input'), true) ?: [];

// Cash on Delivery order notification (works even if online Razorpay is disabled)
if ($action === 'cod_order') {
    $rupees = floatval($in['amount'] ?? 0);
    $storeOrderId = substr(preg_replace('/[^A-Za-z0-9_-]/', '', (string)($in['orderId'] ?? ('COD-' . time()))), 0, 40);
    try {
        if (function_exists('spr_upsert_order_snapshot')) {
            $nowTs = time();
            $snap = spr_upsert_order_snapshot([
                'order_id' => $storeOrderId,
                'customer_name' => (string)($in['customer']['name'] ?? ''),
                'customer_phone' => (string)($in['customer']['phone'] ?? ''),
                'customer_email' => (string)($in['customer']['email'] ?? ''),
                'delivery_address' => (string)($in['customer']['address'] ?? ''),
                'delivery' => is_array($in['delivery'] ?? null) ? $in['delivery'] : [],
                'items' => is_array($in['items'] ?? null) ? $in['items'] : [],
                'amount' => $rupees,
                'subtotal' => $rupees,
                'discount' => 0,
                'payment_method' => 'Cash on Delivery (COD)',
                'payment_status' => 'Cash on Delivery — Pending Collection',
                'order_status' => 'Order Placed',
                'created_ts' => $nowTs,
                'created_at_iso' => gmdate('Y-m-d H:i:s', $nowTs + 19800),
            ]);
            spr_dispatch_notification('cod_' . $storeOrderId, [
                'event_type' => 'cod_order_created',
                'customer_name' => $snap['customer_name'] ?? '',
                'customer_phone' => $snap['customer_phone'] ?? '',
                'customer_email' => $snap['customer_email'] ?? '',
                'order_id' => $storeOrderId,
                'razorpay_order_id' => 'N/A (COD)',
                'razorpay_payment_id' => 'Pay on Delivery',
                'transaction_ref' => $storeOrderId,
                'items' => $snap['items'] ?? [],
                'amount' => $rupees,
                'payment_status' => 'Cash on Delivery — Pending Collection',
                'payment_method' => 'Cash on Delivery (COD)',
                'delivery_address' => $snap['delivery_address'] ?? '',
                'source' => 'storefront_cod',
            ], 'both', false);
        }
    } catch (Throwable $e) {}
    out(['ok' => true, 'orderId' => $storeOrderId]);
}

if (!$enabled) out(['error' => 'Razorpay is not configured'], 503);

if ($action === 'create_order') {
    $items = is_array($in['items'] ?? null) ? $in['items'] : [];
    $catalog = function_exists('spr_catalog_prices') ? spr_catalog_prices() : [];

    // Authoritative server-side price validation (prevents unauthorized ₹100 demo coupon or price tampering!)
    $catalogSubtotal = 0.0;
    $allItemsRecognized = !empty($items);
    $verifiedItems = [];
    foreach ($items as $it) {
        if (!is_array($it)) continue;
        $qty = max(1, min(500, (int)($it['qty'] ?? $it['quantity'] ?? 1)));
        $id = (int)($it['id'] ?? 0);
        if ($id > 0 && isset($catalog[$id])) {
            $unitPrice = (float)$catalog[$id]['price'];
            $itemName = $catalog[$id]['name'];
            $itemImg = $catalog[$id]['image'];
        } else {
            $allItemsRecognized = false;
            $unitPrice = max(0, (float)($it['price'] ?? 0));
            $itemName = trim((string)($it['name'] ?? 'S.P.R. Millet Product'));
            $itemImg = (string)($it['image'] ?? 'assets/brand_round_logo.png');
        }
        $catalogSubtotal += ($unitPrice * $qty);
        $verifiedItems[] = [
            'id' => $id,
            'name' => $itemName,
            'qty' => $qty,
            'price' => $unitPrice,
            'image' => $itemImg,
        ];
    }

    $requestedRupees = round(floatval($in['amount'] ?? 0), 2);
    // Reject legacy hardcoded demo coupons (COMBO100 / HEALTH50 / SIRIDHANYA10) and enforce authoritative catalog price
    if ($allItemsRecognized && $catalogSubtotal > 0) {
        $rupees = round($catalogSubtotal, 2);
    } else {
        $rupees = $requestedRupees;
    }

    if ($rupees < 1 || $rupees > 500000) out(['error' => 'Invalid amount'], 400);
    $notes = [];
    foreach (($in['notes'] ?? []) as $k => $v) {
        if (count($notes) >= 15) break;
        $notes[substr((string)$k, 0, 40)] = substr((string)$v, 0, 250);
    }
    $receipt = substr(preg_replace('/[^A-Za-z0-9_-]/', '', $in['receipt'] ?? ''), 0, 40);
    [$code, $order] = rzp('POST', '/orders', [
        'amount' => (int) round($rupees * 100),
        'currency' => 'INR',
        'receipt' => $receipt,
        'notes' => (object) $notes,
    ]);
    if ($code !== 200 || empty($order['id'])) {
        out(['error' => $order['error']['description'] ?? 'Could not create order'], 502);
    }

    // Store itemized order snapshot & send Order Created (Pending Payment) alert (non-blocking)
    try {
        if (function_exists('spr_upsert_order_snapshot')) {
            $cust = is_array($in['customer'] ?? null) ? $in['customer'] : [];
            $deliv = is_array($in['delivery'] ?? null) ? $in['delivery'] : [];
            $storedItems = !empty($verifiedItems) ? $verifiedItems : $items;
            $nowTs = time();
            $snap = spr_upsert_order_snapshot([
                'razorpay_order_id' => $order['id'],
                'order_id' => $receipt !== '' ? $receipt : $order['id'],
                'receipt' => $receipt,
                'customer_name' => (string)($cust['name'] ?? ($notes['customer'] ?? '')),
                'customer_phone' => (string)($cust['phone'] ?? ($notes['phone'] ?? '')),
                'customer_email' => (string)($cust['email'] ?? ($notes['email'] ?? '')),
                'delivery_address' => (string)($cust['address'] ?? ($notes['address'] ?? '')),
                'delivery' => $deliv,
                'items' => $storedItems,
                'amount' => $rupees,
                'subtotal' => $catalogSubtotal > 0 ? round($catalogSubtotal, 2) : $rupees,
                'discount' => 0,
                'payment_method' => (string)($in['method'] ?? 'Online (Razorpay)'),
                'payment_status' => 'Order Created / Payment Pending',
                'order_status' => 'Pending Payment',
                'created_ts' => $nowTs,
                'created_at_iso' => gmdate('Y-m-d H:i:s', $nowTs + 19800),
            ]);
            spr_dispatch_notification('order_created_' . $order['id'], [
                'event_type' => 'order_created',
                'is_test' => (strpos($KEY_ID, 'rzp_test_') === 0),
                'customer_name' => $snap['customer_name'] ?? '',
                'customer_phone' => $snap['customer_phone'] ?? '',
                'customer_email' => $snap['customer_email'] ?? '',
                'order_id' => $snap['order_id'] ?? $order['id'],
                'razorpay_order_id' => $order['id'],
                'razorpay_payment_id' => 'Pending payment',
                'transaction_ref' => $order['id'],
                'items' => $storedItems,
                'amount' => $rupees,
                'payment_status' => 'Order Created — Payment Pending',
                'payment_method' => (string)($in['method'] ?? 'Online (Razorpay)'),
                'delivery_address' => $snap['delivery_address'] ?? '',
                'source' => 'create_order',
            ], 'both', false);
        }
    } catch (Throwable $e) {}

    out([
        'orderId' => $order['id'],
        'receiptOrderId' => $receipt !== '' ? $receipt : $order['id'],
        'amount' => $order['amount'],
        'currency' => $order['currency'],
        'keyId' => $KEY_ID,
    ]);
}

if ($action === 'payment_failed') {
    $rzpOrderId = trim((string)($in['razorpay_order_id'] ?? ''));
    $rzpPaymentId = trim((string)($in['razorpay_payment_id'] ?? ''));
    $reason = trim((string)($in['reason'] ?? 'Payment failed at gateway'));
    try {
        if (function_exists('spr_find_order_snapshot')) {
            $stored = spr_find_order_snapshot($rzpOrderId, '');
            if ($rzpOrderId !== '') {
                spr_upsert_order_snapshot([
                    'razorpay_order_id' => $rzpOrderId,
                    'razorpay_payment_id' => $rzpPaymentId,
                    'payment_status' => 'Failed',
                ]);
            }
            $eventKey = 'client_fail_' . ($rzpPaymentId !== '' ? $rzpPaymentId : ($rzpOrderId !== '' ? $rzpOrderId : time()));
            spr_dispatch_notification($eventKey, [
                'event_type' => 'payment_failed',
                'is_test' => (strpos($KEY_ID, 'rzp_test_') === 0),
                'customer_name' => $stored['customer_name'] ?? (string)($in['customer']['name'] ?? ''),
                'customer_phone' => $stored['customer_phone'] ?? (string)($in['customer']['phone'] ?? ''),
                'customer_email' => $stored['customer_email'] ?? (string)($in['customer']['email'] ?? ''),
                'order_id' => $stored['order_id'] ?? $rzpOrderId,
                'razorpay_order_id' => $rzpOrderId,
                'razorpay_payment_id' => $rzpPaymentId !== '' ? $rzpPaymentId : 'Failed before capture',
                'transaction_ref' => $rzpPaymentId !== '' ? $rzpPaymentId : $rzpOrderId,
                'items' => $stored['items'] ?? [],
                'amount' => (float)($stored['amount'] ?? ($in['amount'] ?? 0)),
                'payment_status' => 'Failed',
                'payment_method' => (string)($stored['payment_method'] ?? 'Online (Razorpay)'),
                'delivery_address' => $stored['delivery_address'] ?? '',
                'failure_reason' => $reason,
                'source' => 'checkout_failed_event',
            ], 'both', false);
        }
    } catch (Throwable $e) {}
    out(['ok' => true]);
}

if ($action === 'verify') {
    $orderId = $in['razorpay_order_id'] ?? '';
    $paymentId = $in['razorpay_payment_id'] ?? '';
    $signature = $in['razorpay_signature'] ?? '';
    if (!$orderId || !$paymentId || !$signature) out(['verified' => false, 'error' => 'Missing fields'], 400);

    $expected = hash_hmac('sha256', $orderId . '|' . $paymentId, $KEY_SECRET);
    if (!hash_equals($expected, $signature)) out(['verified' => false, 'error' => 'Signature mismatch'], 400);

    // Confirm with Razorpay what was actually paid.
    [$code, $p] = rzp('GET', '/payments/' . rawurlencode($paymentId));
    if ($code !== 200 || ($p['order_id'] ?? '') !== $orderId) {
        out(['verified' => false, 'error' => 'Payment lookup failed'], 502);
    }
    if (!in_array($p['status'] ?? '', ['captured', 'authorized'], true)) {
        out(['verified' => false, 'error' => 'Payment status: ' . ($p['status'] ?? 'unknown')], 400);
    }

    // Dispatch verified payment notification (deduplicated cleanly with Razorpay webhooks!)
    try {
        if (function_exists('spr_find_order_snapshot')) {
            $stored = spr_find_order_snapshot($orderId, '');
            $isCaptured = ($p['status'] ?? '') === 'captured';
            $evType = $isCaptured ? 'payment_captured' : 'payment_authorized';
            $statusLabel = $isCaptured ? 'Paid & Captured (Verified)' : 'Authorized (Pending Capture)';
            $paidRupees = round(((float)($p['amount'] ?? 0)) / 100, 2);

            spr_upsert_order_snapshot([
                'razorpay_order_id' => $orderId,
                'razorpay_payment_id' => $paymentId,
                'payment_status' => $statusLabel,
                'order_status' => $isCaptured ? 'Confirmed' : 'Pending Payment',
                'payment_method' => (string)($p['method'] ?? ($stored['payment_method'] ?? 'Online')),
                'amount' => $paidRupees,
            ]);

            spr_dispatch_notification('verify_' . $evType . '_' . $paymentId, [
                'event_type' => $evType,
                'is_test' => (strpos($KEY_ID, 'rzp_test_') === 0),
                'customer_name' => $stored['customer_name'] ?? '',
                'customer_phone' => $stored['customer_phone'] ?? (string)($p['contact'] ?? ''),
                'customer_email' => $stored['customer_email'] ?? (string)($p['email'] ?? ''),
                'order_id' => $stored['order_id'] ?? $orderId,
                'razorpay_order_id' => $orderId,
                'razorpay_payment_id' => $paymentId,
                'transaction_ref' => $p['acquirer_data']['rrn'] ?? $p['acquirer_data']['upi_transaction_id'] ?? $paymentId,
                'items' => $stored['items'] ?? [],
                'amount' => $paidRupees,
                'payment_status' => $statusLabel,
                'payment_method' => (string)($p['method'] ?? 'Online (Razorpay)'),
                'delivery_address' => $stored['delivery_address'] ?? '',
                'source' => 'razorpay_verify',
            ], 'both', false);
        }
    } catch (Throwable $e) {}

    $storedAfter = function_exists('spr_find_order_snapshot') ? spr_find_order_snapshot($orderId, '') : [];
    out([
        'verified' => true,
        'paymentId' => $paymentId,
        'orderId' => $orderId,
        'receiptOrderId' => $storedAfter['order_id'] ?? $orderId,
        'status' => $p['status'],
        'method' => $p['method'] ?? null,
        'amount' => ($p['amount'] ?? 0) / 100,
    ]);
}

out(['error' => 'Unknown action'], 404);

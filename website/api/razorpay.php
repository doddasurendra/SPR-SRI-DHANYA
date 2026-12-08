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

if (!$enabled) out(['error' => 'Razorpay is not configured'], 503);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(['error' => 'POST required'], 405);

$in = json_decode(file_get_contents('php://input'), true) ?: [];

if ($action === 'create_order') {
    $rupees = floatval($in['amount'] ?? 0);
    if ($rupees < 1 || $rupees > 500000) out(['error' => 'Invalid amount'], 400);
    $notes = [];
    foreach (($in['notes'] ?? []) as $k => $v) {
        if (count($notes) >= 15) break;
        $notes[substr((string)$k, 0, 40)] = substr((string)$v, 0, 250);
    }
    [$code, $order] = rzp('POST', '/orders', [
        'amount' => (int) round($rupees * 100),
        'currency' => 'INR',
        'receipt' => substr(preg_replace('/[^A-Za-z0-9_-]/', '', $in['receipt'] ?? ''), 0, 40),
        'notes' => (object) $notes,
    ]);
    if ($code !== 200 || empty($order['id'])) {
        out(['error' => $order['error']['description'] ?? 'Could not create order'], 502);
    }
    out(['orderId' => $order['id'], 'amount' => $order['amount'], 'currency' => $order['currency'], 'keyId' => $KEY_ID]);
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
    out([
        'verified' => true,
        'paymentId' => $paymentId,
        'orderId' => $orderId,
        'status' => $p['status'],
        'method' => $p['method'] ?? null,
        'amount' => ($p['amount'] ?? 0) / 100,
    ]);
}

out(['error' => 'Unknown action'], 404);

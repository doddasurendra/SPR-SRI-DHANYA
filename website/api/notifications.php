<?php
/**
 * S.P.R. SIRI DHANYA — Admin Notification Management & Safe Retry API
 *
 * GET  ?action=summary            -> Returns KPI counts, config readiness & notification log history
 * POST ?action=retry              -> { log_id, channel: "email"|"whatsapp"|"both" } (re-sends without duplicating orders)
 * POST ?action=test_notification  -> { channel: "email"|"whatsapp"|"both", event_type } (sends [TEST] alert)
 *
 * Authenticated via X-Admin-Key header (verified against server ADMIN_NOTIFY_KEY or SHA-256 admin hash).
 */

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

require_once __DIR__ . '/notifications-lib.php';

function api_out(array $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

function spr_verify_admin_auth(): void {
    $cfg = spr_load_config();
    $provided = trim((string)($_SERVER['HTTP_X_ADMIN_KEY'] ?? ''));
    if ($provided === '') {
        api_out(['ok' => false, 'error' => 'Admin authentication required'], 401);
    }

    // 1. Check optional dedicated ADMIN_NOTIFY_KEY from server secrets
    if ($cfg['admin_notify_key'] !== '' && hash_equals($cfg['admin_notify_key'], $provided)) {
        return;
    }

    // 2. Check SHA-256 hash of existing Admin Portal passphrase (no plaintext secret in PHP source)
    $defaultPassHash = '6b5a6c5ca74e404df7ee9ba819fb09b92a2c8b469aeeb6a54cfe5ccc4560c894';
    if (hash_equals($defaultPassHash, hash('sha256', $provided))) {
        return;
    }

    api_out(['ok' => false, 'error' => 'Invalid admin credentials'], 403);
}

spr_verify_admin_auth();

$action = $_GET['action'] ?? 'summary';

if ($action === 'summary') {
    api_out(array_merge(['ok' => true], spr_get_notification_summary()), 200);
}

if ($action === 'orders') {
    api_out(['ok' => true, 'orders' => spr_get_all_server_orders()], 200);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    api_out(['ok' => false, 'error' => 'POST required'], 405);
}

$in = json_decode(file_get_contents('php://input'), true) ?: [];

if ($action === 'update_order') {
    $orderId = trim((string)($in['orderId'] ?? ''));
    if ($orderId === '') api_out(['ok' => false, 'error' => 'Missing orderId'], 400);
    $res = spr_update_server_order($orderId, [
        'status' => $in['status'] ?? '',
        'paymentStatus' => $in['paymentStatus'] ?? '',
        'shipping' => is_array($in['shipping'] ?? null) ? $in['shipping'] : null,
    ]);
    api_out($res, $res['ok'] ? 200 : 404);
}

if ($action === 'retry') {
    $logId = trim((string)($in['log_id'] ?? ''));
    $channel = in_array($in['channel'] ?? 'both', ['email', 'whatsapp', 'both'], true) ? $in['channel'] : 'both';
    if ($logId === '') api_out(['ok' => false, 'error' => 'Missing log_id'], 400);

    $res = spr_retry_notification($logId, $channel);
    if (empty($res['ok'])) api_out($res, 404);
    api_out($res, 200);
}

if ($action === 'test_notification') {
    $channel = in_array($in['channel'] ?? 'both', ['email', 'whatsapp', 'both'], true) ? $in['channel'] : 'both';
    $eventType = trim((string)($in['event_type'] ?? 'payment_captured'));
    $testOrderId = 'TEST-ORD-' . date('His');
    $testPayId = 'pay_test_' . substr(bin2hex(random_bytes(4)), 0, 8);

    $res = spr_dispatch_notification('test_' . time() . '_' . mt_rand(100, 999), [
        'event_type' => $eventType,
        'is_test' => true,
        'customer_name' => 'Test Customer (S.P.R. Verification)',
        'customer_phone' => '+91 8121158817',
        'customer_email' => 'sprsiridhanya6@gmail.com',
        'order_id' => $testOrderId,
        'razorpay_order_id' => 'order_test_' . substr(bin2hex(random_bytes(4)), 0, 8),
        'razorpay_payment_id' => $testPayId,
        'transaction_ref' => $testPayId,
        'items' => [
            ['name' => 'S.P.R. Instant Ragi Dosa Mix (500 g)', 'qty' => 2, 'price' => 119],
            ['name' => 'S.P.R. Multi Grain Atta (1 kg)', 'qty' => 1, 'price' => 150],
        ],
        'amount' => 388,
        'payment_status' => spr_event_meta($eventType)['status_label'],
        'payment_method' => 'UPI (Test Mode)',
        'delivery_address' => 'Kamepalli Village, Santhamaguluru X Road, Bapatla District, AP - 523302',
        'source' => 'admin_test_panel',
    ], $channel, true);

    api_out(['ok' => true, 'result' => $res], 200);
}

api_out(['ok' => false, 'error' => 'Unknown action'], 404);

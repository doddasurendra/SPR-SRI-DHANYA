<?php
/**
 * S.P.R. SIRI DHANYA — Secure Razorpay Webhook Receiver
 * URL: https://spr-siridhanya.com/api/razorpay-webhook.php
 *
 * Handled Razorpay Events:
 *  - payment.authorized  -> Payment Authorized / Pending Capture (NOT marked Paid yet!)
 *  - payment.captured    -> Payment Captured & Verified (Marks order Paid)
 *  - payment.failed      -> Payment Failed (Includes gateway failure reason)
 *  - order.paid          -> Order Paid & Verified (Deduplicated cleanly with payment.captured)
 *  - refund.created      -> Refund Initiated
 *  - refund.processed    -> Refund Completed
 *
 * Security & Reliability:
 *  - Verifies X-Razorpay-Signature using HMAC-SHA256 + hash_equals() against RAZORPAY_WEBHOOK_SECRET.
 *  - Prevents duplicate notifications using X-Razorpay-Event-Id + payment-stage idempotency keys.
 *  - Merges full customer & product details from orders-store.json + Razorpay notes.
 */

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

require_once __DIR__ . '/notifications-lib.php';

function webhook_out(array $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    webhook_out(['ok' => false, 'error' => 'POST required'], 405);
}

$cfg = spr_load_config();
$webhookSecret = $cfg['webhook_secret'] ?? '';
if ($webhookSecret === '') {
    webhook_out(['ok' => false, 'error' => 'RAZORPAY_WEBHOOK_SECRET is not configured on the server'], 503);
}

$rawBody = file_get_contents('php://input');
if ($rawBody === false || trim($rawBody) === '') {
    webhook_out(['ok' => false, 'error' => 'Empty webhook payload'], 400);
}

// Strict Razorpay HMAC-SHA256 signature verification
$signature = $_SERVER['HTTP_X_RAZORPAY_SIGNATURE'] ?? '';
if ($signature === '') {
    webhook_out(['ok' => false, 'error' => 'Missing X-Razorpay-Signature header'], 401);
}

$expectedSig = hash_hmac('sha256', $rawBody, $webhookSecret);
if (!hash_equals($expectedSig, $signature)) {
    webhook_out(['ok' => false, 'error' => 'Invalid webhook signature'], 401);
}

$data = json_decode($rawBody, true);
if (!is_array($data) || empty($data['event'])) {
    webhook_out(['ok' => false, 'error' => 'Malformed JSON payload'], 400);
}

$eventName = (string)$data['event'];
$eventHeaderId = trim((string)($_SERVER['HTTP_X_RAZORPAY_EVENT_ID'] ?? ''));

$paymentEntity = $data['payload']['payment']['entity'] ?? [];
$orderEntity = $data['payload']['order']['entity'] ?? [];
$refundEntity = $data['payload']['refund']['entity'] ?? [];

$rzpOrderId = (string)($paymentEntity['order_id'] ?? $orderEntity['id'] ?? '');
$rzpPaymentId = (string)($paymentEntity['id'] ?? $refundEntity['payment_id'] ?? '');
$refundId = (string)($refundEntity['id'] ?? '');
$receipt = (string)($orderEntity['receipt'] ?? '');

// Merge stored order details from orders-store.json (captures full product items & address!)
$stored = spr_find_order_snapshot($rzpOrderId, $receipt);
$notes = array_merge(
    is_array($orderEntity['notes'] ?? null) ? $orderEntity['notes'] : [],
    is_array($paymentEntity['notes'] ?? null) ? $paymentEntity['notes'] : [],
    is_array($refundEntity['notes'] ?? null) ? $refundEntity['notes'] : []
);

// Map Razorpay event -> internal event_type & verified payment status
$eventMap = [
    'payment.authorized' => ['type' => 'payment_authorized', 'status' => 'Authorized (Pending Capture)'],
    'payment.captured'   => ['type' => 'payment_captured',   'status' => 'Paid & Captured (Verified)'],
    'payment.failed'     => ['type' => 'payment_failed',     'status' => 'Failed'],
    'order.paid'         => ['type' => 'payment_success',    'status' => 'Paid (Verified)'],
    'refund.created'     => ['type' => 'refund_initiated',   'status' => 'Refund Initiated'],
    'refund.processed'   => ['type' => 'refund_completed',   'status' => 'Refund Completed'],
];

if (!isset($eventMap[$eventName])) {
    webhook_out(['ok' => true, 'ignored' => true, 'event' => $eventName], 200);
}

$mapped = $eventMap[$eventName];

// Compute amount in rupees from gateway payload (authoritative!) or stored snapshot
$amountPaise = $paymentEntity['amount'] ?? $orderEntity['amount_paid'] ?? $orderEntity['amount'] ?? $refundEntity['amount'] ?? null;
$amountRupees = $amountPaise !== null ? round(((float)$amountPaise) / 100, 2) : (float)($stored['amount'] ?? 0);
$refundRupees = isset($refundEntity['amount']) ? round(((float)$refundEntity['amount']) / 100, 2) : null;

$method = (string)($paymentEntity['method'] ?? ($stored['payment_method'] ?? ''));
if (!empty($paymentEntity['bank'])) $method .= ' (' . $paymentEntity['bank'] . ')';
elseif (!empty($paymentEntity['wallet'])) $method .= ' (' . $paymentEntity['wallet'] . ')';
elseif (!empty($paymentEntity['vpa'])) $method .= ' (' . $paymentEntity['vpa'] . ')';

$failureReason = '';
if ($eventName === 'payment.failed') {
    $parts = array_filter([
        $paymentEntity['error_description'] ?? '',
        $paymentEntity['error_reason'] ?? '',
        $paymentEntity['error_code'] ?? '',
    ]);
    $failureReason = implode(' | ', $parts);
}

// Update stored order status accurately (NEVER mark paid on authorized/failed!)
if ($rzpOrderId !== '' || $receipt !== '') {
    spr_upsert_order_snapshot([
        'razorpay_order_id' => $rzpOrderId,
        'order_id' => $stored['order_id'] ?? ($receipt !== '' ? $receipt : $rzpOrderId),
        'razorpay_payment_id' => $rzpPaymentId,
        'payment_status' => $mapped['status'],
        'payment_method' => $method,
        'amount' => $amountRupees,
        'last_webhook_event' => $eventName,
    ]);
}

// Deterministic deduplication key (uses Razorpay's X-Razorpay-Event-Id when present)
$eventKey = $eventHeaderId !== ''
    ? 'rzp_evt_' . $eventHeaderId
    : 'rzp_' . $eventName . '_' . ($refundId ?: ($rzpPaymentId ?: $rzpOrderId));

$createdAtTs = (int)($data['created_at'] ?? $paymentEntity['created_at'] ?? $refundEntity['created_at'] ?? time());

$payload = [
    'event_type' => $mapped['type'],
    'is_test' => (strpos($rzpPaymentId, 'pay_test') === 0 || strpos($cfg['key_id'], 'rzp_test_') === 0),
    'customer_name' => $stored['customer_name'] ?? ($notes['customer'] ?? $notes['name'] ?? ''),
    'customer_phone' => $stored['customer_phone'] ?? ($paymentEntity['contact'] ?? $notes['phone'] ?? ''),
    'customer_email' => $stored['customer_email'] ?? ($paymentEntity['email'] ?? $notes['email'] ?? ''),
    'order_id' => $stored['order_id'] ?? ($receipt !== '' ? $receipt : $rzpOrderId),
    'razorpay_order_id' => $rzpOrderId,
    'razorpay_payment_id' => $rzpPaymentId,
    'transaction_ref' => $paymentEntity['acquirer_data']['rrn']
        ?? $paymentEntity['acquirer_data']['upi_transaction_id']
        ?? $paymentEntity['acquirer_data']['bank_transaction_id']
        ?? ($refundId !== '' ? $refundId : ($rzpPaymentId !== '' ? $rzpPaymentId : $rzpOrderId)),
    'items' => $stored['items'] ?? [],
    'items_summary' => $notes['items'] ?? '',
    'amount' => $amountRupees,
    'currency' => $paymentEntity['currency'] ?? $orderEntity['currency'] ?? 'INR',
    'payment_status' => $mapped['status'],
    'payment_method' => $method !== '' ? $method : 'Online (Razorpay)',
    'delivery_address' => $stored['delivery_address'] ?? ($notes['address'] ?? ($notes['pincode'] ? 'Pincode: ' . $notes['pincode'] : '')),
    'failure_reason' => $failureReason,
    'refund_id' => $refundId,
    'refund_amount' => $refundRupees,
    'timestamp_ist' => spr_format_ist($createdAtTs),
    'source' => 'razorpay_webhook:' . $eventName,
];

$dispatch = spr_dispatch_notification($eventKey, $payload, 'both', false);

webhook_out([
    'ok' => true,
    'event' => $eventName,
    'event_key' => $eventKey,
    'duplicate' => !empty($dispatch['duplicate']),
    'log_id' => $dispatch['duplicate'] ? ($dispatch['log_id'] ?? null) : ($dispatch['entry']['log_id'] ?? null),
    'email_status' => $dispatch['duplicate'] ? 'duplicate_skipped' : ($dispatch['entry']['email']['status'] ?? 'unknown'),
    'whatsapp_status' => $dispatch['duplicate'] ? 'duplicate_skipped' : ($dispatch['entry']['whatsapp']['status'] ?? 'unknown'),
], 200);

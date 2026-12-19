<?php
/**
 * S.P.R. SIRI DHANYA — Automated Payment Notification Engine (Email + Official WhatsApp Cloud API)
 *
 * Reads all credentials exclusively on the server from razorpay-config.php or environment variables.
 * Never exposes secret keys, SMTP passwords, or WhatsApp access tokens to the frontend.
 *
 * Features:
 *  - Branded S.P.R. SIRI DHANYA HTML + plain-text Email notifications via authenticated SMTP (TLS/SSL)
 *    with optional Resend HTTPS API or PHP mail() fallback.
 *  - Official Meta WhatsApp Business Cloud API (Graph API v21.0) supporting both approved message
 *    templates and session text messages (never uses unofficial WhatsApp automation).
 *  - Atomic file-locked JSON persistence (website/api/data/orders-store.json & notification-log.json)
 *    with strict webhook event ID & payment-stage deduplication to prevent duplicate alerts.
 *  - Safe notification retry without creating duplicate orders or payments.
 */

if (!defined('SPR_NOTIFY_LIB_LOADED')) {
    define('SPR_NOTIFY_LIB_LOADED', true);
}

/**
 * Load server-only configuration from razorpay-config.php + environment variables.
 */
function spr_load_config(): array {
    static $cached = null;
    if ($cached !== null) return $cached;

    $cfgFile = __DIR__ . '/razorpay-config.php';
    $fileCfg = file_exists($cfgFile) ? (include $cfgFile) : [];
    if (!is_array($fileCfg)) $fileCfg = [];

    $get = function (string $key, string $envName, string $default = '') use ($fileCfg): string {
        if (isset($fileCfg[$key]) && trim((string)$fileCfg[$key]) !== '') {
            return trim((string)$fileCfg[$key]);
        }
        $envVal = getenv($envName);
        if ($envVal !== false && trim((string)$envVal) !== '') {
            return trim((string)$envVal);
        }
        return $default;
    };

    $cached = [
        // Razorpay
        'key_id' => $get('key_id', 'RAZORPAY_KEY_ID', ''),
        'key_secret' => $get('key_secret', 'RAZORPAY_KEY_SECRET', ''),
        'webhook_secret' => $get('webhook_secret', 'RAZORPAY_WEBHOOK_SECRET', ''),

        // Business notification destinations (configured to S.P.R. SIRI DHANYA defaults)
        'notify_email' => $get('notify_email', 'NOTIFY_EMAIL', 'sprsiridhanya6@gmail.com'),
        'notify_whatsapp' => preg_replace('/\D+/', '', $get('notify_whatsapp', 'WHATSAPP_TO', '918121158817')),

        // Email SMTP (works with Gmail App Password or Hostinger Email SMTP)
        'smtp_host' => $get('smtp_host', 'SMTP_HOST', ''),
        'smtp_port' => (int)($get('smtp_port', 'SMTP_PORT', '587')),
        'smtp_user' => $get('smtp_user', 'SMTP_USER', ''),
        'smtp_pass' => $get('smtp_pass', 'SMTP_PASS', ''),
        'smtp_from' => $get('smtp_from', 'SMTP_FROM', ''),
        'smtp_secure' => strtolower($get('smtp_secure', 'SMTP_SECURE', 'tls')), // tls | ssl | none
        'resend_api_key' => $get('resend_api_key', 'RESEND_API_KEY', ''),

        // Official Meta WhatsApp Business Cloud API
        'whatsapp_token' => $get('whatsapp_token', 'WHATSAPP_TOKEN', ''),
        'whatsapp_phone_number_id' => $get('whatsapp_phone_number_id', 'WHATSAPP_PHONE_NUMBER_ID', ''),
        'whatsapp_template_name' => $get('whatsapp_template_name', 'WHATSAPP_TEMPLATE_NAME', ''),
        'whatsapp_template_lang' => $get('whatsapp_template_lang', 'WHATSAPP_TEMPLATE_LANG', 'en'),
        'whatsapp_api_version' => $get('whatsapp_api_version', 'WHATSAPP_API_VERSION', 'v21.0'),

        // Admin API key (optional override; defaults to SHA-256 check of existing store admin passphrase)
        'admin_notify_key' => $get('admin_notify_key', 'ADMIN_NOTIFY_KEY', ''),
    ];

    return $cached;
}

/**
 * Ensure private data directory exists with .htaccess protection.
 */
function spr_data_dir(): string {
    $dir = __DIR__ . '/data';
    if (!is_dir($dir)) {
        @mkdir($dir, 0750, true);
    }
    $ht = $dir . '/.htaccess';
    if (!file_exists($ht)) {
        @file_put_contents($ht, "Require all denied\n");
    }
    return $dir;
}

/**
 * Atomic JSON read/modify/write helper using flock().
 */
function spr_json_store_update(string $filename, callable $mutator, $default = []) {
    $path = spr_data_dir() . '/' . $filename;
    $fp = @fopen($path, 'c+');
    if (!$fp) {
        return $mutator($default);
    }
    flock($fp, LOCK_EX);
    rewind($fp);
    $raw = stream_get_contents($fp);
    $data = ($raw !== false && trim($raw) !== '') ? json_decode($raw, true) : null;
    if (!is_array($data)) $data = $default;

    $result = $mutator($data);

    // $mutator returns ['data' => updatedArray, 'return' => optionalReturnValue]
    $newData = is_array($result) && array_key_exists('data', $result) ? $result['data'] : $data;
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($newData, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);

    return is_array($result) && array_key_exists('return', $result) ? $result['return'] : $newData;
}

function spr_json_store_read(string $filename, $default = []) {
    $path = spr_data_dir() . '/' . $filename;
    if (!file_exists($path)) return $default;
    $raw = @file_get_contents($path);
    if ($raw === false || trim($raw) === '') return $default;
    $data = json_decode($raw, true);
    return is_array($data) ? $data : $default;
}

/**
 * Format current or given Unix timestamp in IST (Asia/Kolkata).
 */
function spr_format_ist(?int $ts = null): string {
    $dt = new DateTime('@' . ($ts ?: time()));
    $dt->setTimezone(new DateTimeZone('Asia/Kolkata'));
    return $dt->format('d M Y, h:i:s A') . ' IST';
}

/**
 * Save or merge order snapshot into orders-store.json so webhook events always have
 * full itemized product list, customer contact, and delivery address.
 */
function spr_upsert_order_snapshot(array $order): array {
    $rzpOrderId = trim((string)($order['razorpay_order_id'] ?? ''));
    $storeOrderId = trim((string)($order['order_id'] ?? $order['receipt'] ?? ''));
    $key = $rzpOrderId !== '' ? $rzpOrderId : ($storeOrderId !== '' ? $storeOrderId : ('ORD-' . time()));

    return spr_json_store_update('orders-store.json', function (array $store) use ($key, $order) {
        $existing = $store[$key] ?? [];
        $merged = array_merge($existing, array_filter($order, function ($v) {
            return $v !== null && $v !== '' && $v !== [];
        }));
        if (empty($merged['created_at'])) {
            $merged['created_at'] = spr_format_ist();
        }
        $merged['updated_at'] = spr_format_ist();

        // Keep at most 1000 recent orders to keep file compact
        $store[$key] = $merged;
        if (count($store) > 1000) {
            $store = array_slice($store, -1000, null, true);
        }
        return ['data' => $store, 'return' => $merged];
    }, []);
}

/**
 * Lookup saved order snapshot by Razorpay Order ID or Store Order ID / Receipt.
 */
function spr_find_order_snapshot(string $rzpOrderId = '', string $storeOrderId = ''): array {
    $store = spr_json_store_read('orders-store.json', []);
    if ($rzpOrderId !== '' && isset($store[$rzpOrderId])) {
        return $store[$rzpOrderId];
    }
    if ($storeOrderId !== '' && isset($store[$storeOrderId])) {
        return $store[$storeOrderId];
    }
    foreach ($store as $rec) {
        if ($rzpOrderId !== '' && ($rec['razorpay_order_id'] ?? '') === $rzpOrderId) return $rec;
        if ($storeOrderId !== '' && (($rec['order_id'] ?? '') === $storeOrderId || ($rec['receipt'] ?? '') === $storeOrderId)) return $rec;
    }
    return [];
}

/**
 * Map event types to clear human-readable labels, badges, and normalized payment statuses.
 */
function spr_event_meta(string $eventType): array {
    $map = [
        'order_created' => [
            'title' => 'New Order Created (Payment Pending)',
            'badge' => 'ORDER CREATED',
            'color' => '#2874f0',
            'bg' => '#eff6ff',
            'status_label' => 'Order Created / Payment Pending',
            'bucket' => 'pending',
        ],
        'payment_pending' => [
            'title' => 'Payment Pending / Authorized (Awaiting Capture)',
            'badge' => 'PAYMENT PENDING',
            'color' => '#d97706',
            'bg' => '#fffbeb',
            'status_label' => 'Pending / Authorized (Not Yet Captured)',
            'bucket' => 'pending',
        ],
        'payment_authorized' => [
            'title' => 'Payment Authorized (Pending Capture)',
            'badge' => 'AUTHORIZED / PENDING',
            'color' => '#d97706',
            'bg' => '#fffbeb',
            'status_label' => 'Authorized — Pending Final Capture',
            'bucket' => 'pending',
        ],
        'payment_captured' => [
            'title' => 'Payment Captured & Verified Successfully',
            'badge' => 'PAYMENT CAPTURED',
            'color' => '#15803d',
            'bg' => '#f0fdf4',
            'status_label' => 'Paid & Captured (Verified)',
            'bucket' => 'successful',
        ],
        'payment_success' => [
            'title' => 'Payment Successful (Order Paid)',
            'badge' => 'PAYMENT SUCCESSFUL',
            'color' => '#15803d',
            'bg' => '#f0fdf4',
            'status_label' => 'Paid (Verified)',
            'bucket' => 'successful',
        ],
        'payment_failed' => [
            'title' => 'Payment Failed',
            'badge' => 'PAYMENT FAILED',
            'color' => '#dc2626',
            'bg' => '#fef2f2',
            'status_label' => 'Failed',
            'bucket' => 'failed',
        ],
        'refund_initiated' => [
            'title' => 'Refund Initiated',
            'badge' => 'REFUND INITIATED',
            'color' => '#7c3aed',
            'bg' => '#f5f3ff',
            'status_label' => 'Refund Initiated',
            'bucket' => 'refund',
        ],
        'refund_completed' => [
            'title' => 'Refund Completed',
            'badge' => 'REFUND COMPLETED',
            'color' => '#0f766e',
            'bg' => '#f0fdfa',
            'status_label' => 'Refund Completed',
            'bucket' => 'refund',
        ],
        'cod_order_created' => [
            'title' => 'New Cash on Delivery (COD) Order Placed',
            'badge' => 'COD ORDER',
            'color' => '#0369a1',
            'bg' => '#f0f9ff',
            'status_label' => 'Cash on Delivery — Pending Collection',
            'bucket' => 'pending',
        ],
    ];
    return $map[$eventType] ?? [
        'title' => 'Payment Update: ' . $eventType,
        'badge' => strtoupper($eventType),
        'color' => '#103B2B',
        'bg' => '#f8fafc',
        'status_label' => ucfirst(str_replace('_', ' ', $eventType)),
        'bucket' => 'other',
    ];
}

/**
 * Normalize payload fields gracefully even when customer details are partially missing.
 */
function spr_normalize_payload(array $payload): array {
    $items = [];
    if (!empty($payload['items']) && is_array($payload['items'])) {
        foreach ($payload['items'] as $it) {
            if (!is_array($it)) continue;
            $qty = max(1, (int)($it['qty'] ?? $it['quantity'] ?? 1));
            $price = (float)($it['price'] ?? 0);
            $items[] = [
                'name' => trim((string)($it['name'] ?? 'S.P.R. Millet Product')),
                'qty' => $qty,
                'price' => $price,
                'total' => round($price * $qty, 2),
            ];
        }
    } elseif (!empty($payload['items_summary'])) {
        $items[] = [
            'name' => trim((string)$payload['items_summary']),
            'qty' => 1,
            'price' => (float)($payload['amount'] ?? 0),
            'total' => (float)($payload['amount'] ?? 0),
        ];
    }

    $safe = function ($val, $fallback = 'Not provided'): string {
        $s = trim((string)($val ?? ''));
        return $s !== '' ? $s : $fallback;
    };

    $amount = round((float)($payload['amount'] ?? 0), 2);
    return [
        'event_type' => $safe($payload['event_type'] ?? '', 'payment_update'),
        'is_test' => !empty($payload['is_test']),
        'customer_name' => $safe($payload['customer_name'] ?? ''),
        'customer_phone' => $safe($payload['customer_phone'] ?? ''),
        'customer_email' => $safe($payload['customer_email'] ?? ''),
        'order_id' => $safe($payload['order_id'] ?? $payload['razorpay_order_id'] ?? '', 'N/A'),
        'razorpay_order_id' => $safe($payload['razorpay_order_id'] ?? '', 'N/A'),
        'razorpay_payment_id' => $safe($payload['razorpay_payment_id'] ?? '', 'Not assigned yet'),
        'transaction_ref' => $safe($payload['transaction_ref'] ?? $payload['razorpay_payment_id'] ?? $payload['razorpay_order_id'] ?? '', 'N/A'),
        'items' => $items,
        'amount' => $amount,
        'currency' => $safe($payload['currency'] ?? 'INR', 'INR'),
        'payment_status' => $safe($payload['payment_status'] ?? ''),
        'payment_method' => $safe($payload['payment_method'] ?? '', 'Pending / Not specified'),
        'delivery_address' => $safe($payload['delivery_address'] ?? '', 'Not collected'),
        'failure_reason' => trim((string)($payload['failure_reason'] ?? '')),
        'refund_id' => trim((string)($payload['refund_id'] ?? '')),
        'refund_amount' => isset($payload['refund_amount']) ? round((float)$payload['refund_amount'], 2) : null,
        'timestamp_ist' => $safe($payload['timestamp_ist'] ?? '', spr_format_ist()),
        'source' => $safe($payload['source'] ?? 'backend', 'backend'),
    ];
}

/**
 * Build professional S.P.R. SIRI DHANYA branded HTML + plain-text email.
 */
function spr_build_email_content(array $p): array {
    $meta = spr_event_meta($p['event_type']);
    $testPrefix = $p['is_test'] ? '[TEST] ' : '';
    $amountStr = '₹' . number_format($p['amount'], 2);
    $subject = sprintf(
        '%s[S.P.R. SIRI DHANYA] %s — %s (Order %s)',
        $testPrefix,
        $meta['badge'],
        $amountStr,
        $p['order_id']
    );

    $h = function (string $s): string {
        return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    };

    // Build HTML product rows & plain-text lines
    $itemsHtml = '';
    $itemsPlain = '';
    if (!empty($p['items'])) {
        foreach ($p['items'] as $it) {
            $unit = $it['price'] > 0 ? '₹' . number_format($it['price'], 2) : '—';
            $line = $it['total'] > 0 ? '₹' . number_format($it['total'], 2) : '—';
            $itemsHtml .= '<tr>'
                . '<td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#1e293b;font-weight:600;">' . $h($it['name']) . '</td>'
                . '<td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:center;color:#334155;">' . (int)$it['qty'] . '</td>'
                . '<td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;color:#334155;">' . $h($unit) . '</td>'
                . '<td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;color:#103B2B;">' . $h($line) . '</td>'
                . '</tr>';
            $itemsPlain .= "  - {$it['name']} | Qty: {$it['qty']} | Unit: {$unit} | Line Total: {$line}\n";
        }
    } else {
        $itemsHtml = '<tr><td colspan="4" style="padding:10px 12px;color:#64748b;font-style:italic;">Itemized breakdown not attached to this gateway event (Total: ' . $h($amountStr) . ').</td></tr>';
        $itemsPlain = "  - Order Total: {$amountStr} (item details not attached to event)\n";
    }

    $extraAlertsHtml = '';
    $extraAlertsPlain = '';
    if ($p['failure_reason'] !== '') {
        $extraAlertsHtml .= '<div style="margin:14px 0;padding:12px 14px;background:#fef2f2;border-left:4px solid #dc2626;border-radius:6px;color:#991b1b;font-size:13px;"><strong>Failure Reason:</strong> ' . $h($p['failure_reason']) . '</div>';
        $extraAlertsPlain .= "Failure Reason: {$p['failure_reason']}\n";
    }
    if ($p['refund_id'] !== '') {
        $refAmt = $p['refund_amount'] !== null ? '₹' . number_format($p['refund_amount'], 2) : $amountStr;
        $extraAlertsHtml .= '<div style="margin:14px 0;padding:12px 14px;background:#f5f3ff;border-left:4px solid #7c3aed;border-radius:6px;color:#5b21b6;font-size:13px;"><strong>Refund ID:</strong> ' . $h($p['refund_id']) . ' &nbsp;|&nbsp; <strong>Refund Amount:</strong> ' . $h($refAmt) . '</div>';
        $extraAlertsPlain .= "Refund ID: {$p['refund_id']} | Refund Amount: {$refAmt}\n";
    }

    $statusText = $p['payment_status'] !== 'Not provided' ? $p['payment_status'] : $meta['status_label'];

    $html = '<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">'
        . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:24px 12px;"><tr><td align="center">'
        . '<table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 4px 16px rgba(0,0,0,0.06);">'
        // Branded Header
        . '<tr><td style="background:#103B2B;padding:22px 26px;border-bottom:4px solid #fbc02d;">'
        . '<div style="font-size:21px;font-weight:800;color:#fbc02d;letter-spacing:0.6px;">S.P.R. SIRI DHANYA</div>'
        . '<div style="font-size:12px;color:#d1fae5;margin-top:3px;">100% Positive Millets • Automated Payment &amp; Order Notification</div>'
        . '</td></tr>'
        // Status Banner
        . '<tr><td style="padding:20px 26px 8px 26px;">'
        . '<span style="display:inline-block;padding:5px 12px;border-radius:20px;font-size:11.5px;font-weight:800;letter-spacing:0.5px;background:' . $meta['bg'] . ';color:' . $meta['color'] . ';border:1px solid ' . $meta['color'] . ';">' . $h($testPrefix . $meta['badge']) . '</span>'
        . '<h2 style="margin:10px 0 4px 0;font-size:19px;color:#0f172a;">' . $h($meta['title']) . '</h2>'
        . '<div style="font-size:13px;color:#64748b;">Recorded on ' . $h($p['timestamp_ist']) . '</div>'
        . $extraAlertsHtml
        . '</td></tr>'
        // Key Payment & Order Details
        . '<tr><td style="padding:12px 26px;">'
        . '<table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:13.5px;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">'
        . '<tr style="background:#f8fafc;"><td style="padding:9px 12px;color:#64748b;width:40%;border-bottom:1px solid #e2e8f0;"><strong>Total Order Amount</strong></td><td style="padding:9px 12px;font-size:17px;font-weight:800;color:#103B2B;border-bottom:1px solid #e2e8f0;">' . $h($amountStr) . '</td></tr>'
        . '<tr><td style="padding:9px 12px;color:#64748b;border-bottom:1px solid #e2e8f0;"><strong>Payment Status</strong></td><td style="padding:9px 12px;font-weight:700;color:' . $meta['color'] . ';border-bottom:1px solid #e2e8f0;">' . $h($statusText) . '</td></tr>'
        . '<tr style="background:#f8fafc;"><td style="padding:9px 12px;color:#64748b;border-bottom:1px solid #e2e8f0;"><strong>Order ID</strong></td><td style="padding:9px 12px;color:#0f172a;font-family:monospace;border-bottom:1px solid #e2e8f0;">' . $h($p['order_id']) . '</td></tr>'
        . '<tr><td style="padding:9px 12px;color:#64748b;border-bottom:1px solid #e2e8f0;"><strong>Razorpay Payment ID</strong></td><td style="padding:9px 12px;color:#0f172a;font-family:monospace;border-bottom:1px solid #e2e8f0;">' . $h($p['razorpay_payment_id']) . '</td></tr>'
        . '<tr style="background:#f8fafc;"><td style="padding:9px 12px;color:#64748b;border-bottom:1px solid #e2e8f0;"><strong>Transaction Reference</strong></td><td style="padding:9px 12px;color:#0f172a;font-family:monospace;border-bottom:1px solid #e2e8f0;">' . $h($p['transaction_ref']) . '</td></tr>'
        . '<tr><td style="padding:9px 12px;color:#64748b;border-bottom:1px solid #e2e8f0;"><strong>Payment Method</strong></td><td style="padding:9px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">' . $h(strtoupper($p['payment_method'])) . '</td></tr>'
        . '<tr style="background:#f8fafc;"><td style="padding:9px 12px;color:#64748b;border-bottom:1px solid #e2e8f0;"><strong>Customer Name</strong></td><td style="padding:9px 12px;color:#0f172a;font-weight:700;border-bottom:1px solid #e2e8f0;">' . $h($p['customer_name']) . '</td></tr>'
        . '<tr><td style="padding:9px 12px;color:#64748b;border-bottom:1px solid #e2e8f0;"><strong>Customer Phone</strong></td><td style="padding:9px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">' . $h($p['customer_phone']) . '</td></tr>'
        . '<tr style="background:#f8fafc;"><td style="padding:9px 12px;color:#64748b;border-bottom:1px solid #e2e8f0;"><strong>Customer Email</strong></td><td style="padding:9px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">' . $h($p['customer_email']) . '</td></tr>'
        . '<tr><td style="padding:9px 12px;color:#64748b;"><strong>Delivery Address</strong></td><td style="padding:9px 12px;color:#0f172a;line-height:1.45;">' . $h($p['delivery_address']) . '</td></tr>'
        . '</table>'
        . '</td></tr>'
        // Itemized Products Table
        . '<tr><td style="padding:10px 26px 20px 26px;">'
        . '<h3 style="margin:0 0 8px 0;font-size:14px;color:#103B2B;text-transform:uppercase;letter-spacing:0.4px;">Ordered Products</h3>'
        . '<table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:13px;border:1px solid #e2e8f0;">'
        . '<thead><tr style="background:#103B2B;color:#ffffff;">'
        . '<th align="left" style="padding:9px 12px;">Product Name</th>'
        . '<th align="center" style="padding:9px 12px;">Qty</th>'
        . '<th align="right" style="padding:9px 12px;">Price</th>'
        . '<th align="right" style="padding:9px 12px;">Subtotal</th>'
        . '</tr></thead><tbody>' . $itemsHtml . '</tbody></table>'
        . '</td></tr>'
        // Footer
        . '<tr><td style="background:#f8fafc;padding:16px 26px;border-top:1px solid #e2e8f0;font-size:11.5px;color:#64748b;text-align:center;">'
        . '<strong>S.P.R. SIRI DHANYA</strong> • Kamepalli, Santhamaguluru X Road, Bapatla District, AP - 523302<br>'
        . 'FSSAI Lic: 20126152000402 • Support: +91 8121158817 • <a href="https://spr-siridhanya.com" style="color:#103B2B;font-weight:700;">spr-siridhanya.com</a>'
        . '</td></tr>'
        . '</table></td></tr></table></body></html>';

    $plain = "S.P.R. SIRI DHANYA — {$testPrefix}{$meta['title']}\n"
        . "====================================================\n"
        . "Date & Time: {$p['timestamp_ist']}\n"
        . "Payment Status: {$statusText}\n"
        . "Total Order Amount: {$amountStr}\n"
        . "Order ID: {$p['order_id']}\n"
        . "Razorpay Order ID: {$p['razorpay_order_id']}\n"
        . "Razorpay Payment ID: {$p['razorpay_payment_id']}\n"
        . "Transaction Ref: {$p['transaction_ref']}\n"
        . "Payment Method: {$p['payment_method']}\n"
        . $extraAlertsPlain
        . "\nCustomer Details:\n"
        . "  Name: {$p['customer_name']}\n"
        . "  Phone: {$p['customer_phone']}\n"
        . "  Email: {$p['customer_email']}\n"
        . "  Delivery Address: {$p['delivery_address']}\n"
        . "\nProducts:\n"
        . $itemsPlain
        . "====================================================\n"
        . "S.P.R. SIRI DHANYA | https://spr-siridhanya.com\n";

    return ['subject' => $subject, 'html' => $html, 'plain' => $plain];
}

/**
 * Build concise, complete WhatsApp notification summary text.
 */
function spr_build_whatsapp_text(array $p): string {
    $meta = spr_event_meta($p['event_type']);
    $testPrefix = $p['is_test'] ? '[TEST] ' : '';
    $amountStr = 'Rs. ' . number_format($p['amount'], 2);
    $statusText = $p['payment_status'] !== 'Not provided' ? $p['payment_status'] : $meta['status_label'];

    $itemLines = [];
    if (!empty($p['items'])) {
        foreach ($p['items'] as $it) {
            $itemLines[] = "• {$it['name']} x{$it['qty']} (Rs. " . number_format($it['total'], 2) . ")";
        }
    } else {
        $itemLines[] = "• Order Amount: {$amountStr}";
    }

    $lines = [
        "*{$testPrefix}S.P.R. SIRI DHANYA — {$meta['badge']}*",
        "Status: {$statusText}",
        "Amount: *{$amountStr}*",
        "Order ID: {$p['order_id']}",
        "Payment ID: {$p['razorpay_payment_id']}",
        "Method: " . strtoupper($p['payment_method']),
        "Date: {$p['timestamp_ist']}",
        "",
        "*Customer Details:*",
        "Name: {$p['customer_name']}",
        "Phone: {$p['customer_phone']}",
        "Email: {$p['customer_email']}",
        "Address: {$p['delivery_address']}",
        "",
        "*Products:*",
        implode("\n", $itemLines),
    ];
    if ($p['failure_reason'] !== '') {
        $lines[] = "\nFailure Reason: {$p['failure_reason']}";
    }
    if ($p['refund_id'] !== '') {
        $lines[] = "\nRefund ID: {$p['refund_id']}";
    }
    return implode("\n", $lines);
}

/**
 * Minimal, dependency-free SMTP client supporting STARTTLS (587) & SSL (465) + AUTH LOGIN.
 */
function spr_smtp_send(array $cfg, string $toEmail, string $subject, string $htmlBody, string $plainBody): array {
    $host = $cfg['smtp_host'];
    $port = (int)($cfg['smtp_port'] ?: 587);
    $user = $cfg['smtp_user'];
    $pass = $cfg['smtp_pass'];
    $secure = $cfg['smtp_secure'] ?: ($port === 465 ? 'ssl' : 'tls');
    $fromEmail = $cfg['smtp_from'] ?: $user;

    $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $sock = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$sock) {
        return ['status' => 'failed', 'provider' => 'smtp', 'error' => "SMTP connect failed ({$errno}): {$errstr}"];
    }
    stream_set_timeout($sock, 15);

    $read = function () use ($sock): string {
        $resp = '';
        while (($line = fgets($sock, 515)) !== false) {
            $resp .= $line;
            if (strlen($line) >= 4 && $line[3] === ' ') break;
        }
        return trim($resp);
    };
    $cmd = function (string $c) use ($sock, $read): string {
        fwrite($sock, $c . "\r\n");
        return $read();
    };

    try {
        $greet = $read();
        if (strpos($greet, '220') !== 0) throw new Exception("Bad greeting: {$greet}");

        $ehlo = $cmd('EHLO spr-siridhanya.com');
        if (strpos($ehlo, '250') !== 0) throw new Exception("EHLO failed: {$ehlo}");

        if ($secure === 'tls') {
            $tls = $cmd('STARTTLS');
            if (strpos($tls, '220') !== 0) throw new Exception("STARTTLS failed: {$tls}");
            if (!@stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new Exception('TLS handshake failed');
            }
            $ehlo2 = $cmd('EHLO spr-siridhanya.com');
            if (strpos($ehlo2, '250') !== 0) throw new Exception("Post-TLS EHLO failed: {$ehlo2}");
        }

        if ($user !== '' && $pass !== '') {
            $auth = $cmd('AUTH LOGIN');
            if (strpos($auth, '334') !== 0) throw new Exception("AUTH LOGIN rejected: {$auth}");
            $uResp = $cmd(base64_encode($user));
            if (strpos($uResp, '334') !== 0) throw new Exception("SMTP username rejected: {$uResp}");
            $pResp = $cmd(base64_encode($pass));
            if (strpos($pResp, '235') !== 0) throw new Exception("SMTP password rejected: {$pResp}");
        }

        $mf = $cmd("MAIL FROM:<{$fromEmail}>");
        if (strpos($mf, '250') !== 0) throw new Exception("MAIL FROM failed: {$mf}");

        $rt = $cmd("RCPT TO:<{$toEmail}>");
        if (strpos($rt, '250') !== 0 && strpos($rt, '251') !== 0) throw new Exception("RCPT TO failed: {$rt}");

        $dt = $cmd('DATA');
        if (strpos($dt, '354') !== 0) throw new Exception("DATA failed: {$dt}");

        $boundary = 'SPR_' . bin2hex(random_bytes(8));
        $encodedSubj = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $headers = "From: S.P.R. SIRI DHANYA <{$fromEmail}>\r\n"
            . "To: <{$toEmail}>\r\n"
            . "Subject: {$encodedSubj}\r\n"
            . "Date: " . date('r') . "\r\n"
            . "MIME-Version: 1.0\r\n"
            . "Content-Type: multipart/alternative; boundary=\"{$boundary}\"\r\n";

        $body = "--{$boundary}\r\n"
            . "Content-Type: text/plain; charset=UTF-8\r\n"
            . "Content-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($plainBody)) . "\r\n"
            . "--{$boundary}\r\n"
            . "Content-Type: text/html; charset=UTF-8\r\n"
            . "Content-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($htmlBody)) . "\r\n"
            . "--{$boundary}--\r\n";

        $sent = $cmd($headers . "\r\n" . $body . "\r\n.");
        if (strpos($sent, '250') !== 0) throw new Exception("Message rejected: {$sent}");

        $cmd('QUIT');
        fclose($sock);
        return ['status' => 'sent', 'provider' => 'smtp', 'to' => $toEmail, 'detail' => $sent];
    } catch (Throwable $e) {
        @fclose($sock);
        return ['status' => 'failed', 'provider' => 'smtp', 'to' => $toEmail, 'error' => $e->getMessage()];
    }
}

/**
 * Send Email notification via (1) Authenticated SMTP, (2) Resend HTTPS API, or (3) PHP mail().
 */
function spr_send_email_notification(array $payload): array {
    $cfg = spr_load_config();
    $toEmail = $cfg['notify_email'] ?: 'sprsiridhanya6@gmail.com';
    $content = spr_build_email_content($payload);

    // 1. Primary: Authenticated SMTP (Gmail App Password or Hostinger SMTP)
    if ($cfg['smtp_host'] !== '' && $cfg['smtp_user'] !== '' && $cfg['smtp_pass'] !== '') {
        return spr_smtp_send($cfg, $toEmail, $content['subject'], $content['html'], $content['plain']);
    }

    // 2. Secondary: Resend HTTPS Email API (if configured)
    if ($cfg['resend_api_key'] !== '') {
        $from = $cfg['smtp_from'] ?: 'S.P.R. SIRI DHANYA <orders@spr-siridhanya.com>';
        $ch = curl_init('https://api.resend.com/emails');
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_TIMEOUT => 15,
            CURLOPT_HTTPHEADER => [
                'Authorization: Bearer ' . $cfg['resend_api_key'],
                'Content-Type: application/json',
            ],
            CURLOPT_POSTFIELDS => json_encode([
                'from' => $from,
                'to' => [$toEmail],
                'subject' => $content['subject'],
                'html' => $content['html'],
                'text' => $content['plain'],
            ]),
        ]);
        $res = curl_exec($ch);
        $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $err = curl_error($ch);
        curl_close($ch);
        if ($code >= 200 && $code < 300) {
            return ['status' => 'sent', 'provider' => 'resend', 'to' => $toEmail, 'detail' => $res];
        }
        return ['status' => 'failed', 'provider' => 'resend', 'to' => $toEmail, 'error' => "HTTP {$code}: " . ($err ?: $res)];
    }

    // 3. Fallback: Hostinger PHP mail() (works out-of-the-box if Hostinger mail server is enabled)
    $fromEmail = $cfg['smtp_from'] ?: 'noreply@spr-siridhanya.com';
    $headers = "From: S.P.R. SIRI DHANYA <{$fromEmail}>\r\n"
        . "Reply-To: {$toEmail}\r\n"
        . "MIME-Version: 1.0\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\n";

    $ok = @mail($toEmail, '=?UTF-8?B?' . base64_encode($content['subject']) . '?=', $content['html'], $headers);
    if ($ok) {
        return [
            'status' => 'sent',
            'provider' => 'php_mail',
            'to' => $toEmail,
            'detail' => 'Accepted by server mail() — configure SMTP_HOST/SMTP_USER/SMTP_PASS for guaranteed Gmail inbox delivery.',
        ];
    }
    return [
        'status' => 'failed',
        'provider' => 'php_mail',
        'to' => $toEmail,
        'error' => 'Email not configured: set SMTP_HOST, SMTP_USER, SMTP_PASS in GitHub Secrets (Gmail App Password or Hostinger SMTP).',
    ];
}

/**
 * Send WhatsApp notification via Official Meta WhatsApp Business Cloud API (Graph API v21.0).
 * Supports approved message templates (recommended for business-initiated alerts) and text messages.
 */
function spr_send_whatsapp_notification(array $payload): array {
    $cfg = spr_load_config();
    $toNumber = $cfg['notify_whatsapp'] ?: '918121158817';
    $token = $cfg['whatsapp_token'];
    $phoneId = $cfg['whatsapp_phone_number_id'];

    if ($token === '' || $phoneId === '') {
        return [
            'status' => 'failed',
            'provider' => 'whatsapp_cloud_api',
            'to' => '+' . $toNumber,
            'error' => 'WhatsApp Cloud API not configured: set WHATSAPP_TOKEN and WHATSAPP_PHONE_NUMBER_ID in GitHub Secrets.',
        ];
    }

    $meta = spr_event_meta($payload['event_type']);
    $amountStr = 'Rs. ' . number_format($payload['amount'], 2);
    $itemSummary = !empty($payload['items'])
        ? implode(', ', array_map(function ($it) { return $it['name'] . ' x' . $it['qty']; }, $payload['items']))
        : 'Millet Order';

    $endpoint = "https://graph.facebook.com/{$cfg['whatsapp_api_version']}/" . rawurlencode($phoneId) . '/messages';

    // Use approved Meta Message Template if WHATSAPP_TEMPLATE_NAME is configured; else send formatted text message
    if ($cfg['whatsapp_template_name'] !== '') {
        $body = [
            'messaging_product' => 'whatsapp',
            'to' => $toNumber,
            'type' => 'template',
            'template' => [
                'name' => $cfg['whatsapp_template_name'],
                'language' => ['code' => $cfg['whatsapp_template_lang'] ?: 'en'],
                'components' => [
                    [
                        'type' => 'body',
                        'parameters' => [
                            ['type' => 'text', 'text' => ($payload['is_test'] ? '[TEST] ' : '') . $meta['badge']],
                            ['type' => 'text', 'text' => substr($payload['order_id'], 0, 60)],
                            ['type' => 'text', 'text' => substr($payload['customer_name'] . ' (' . $payload['customer_phone'] . ')', 0, 80)],
                            ['type' => 'text', 'text' => substr($itemSummary, 0, 180)],
                            ['type' => 'text', 'text' => $amountStr],
                            ['type' => 'text', 'text' => substr($payload['payment_status'] !== 'Not provided' ? $payload['payment_status'] : $meta['status_label'], 0, 80)],
                        ],
                    ],
                ],
            ],
        ];
    } else {
        $body = [
            'messaging_product' => 'whatsapp',
            'recipient_type' => 'individual',
            'to' => $toNumber,
            'type' => 'text',
            'text' => [
                'preview_url' => false,
                'body' => spr_build_whatsapp_text($payload),
            ],
        ];
    }

    $ch = curl_init($endpoint);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . $token,
            'Content-Type: application/json',
        ],
        CURLOPT_POSTFIELDS => json_encode($body),
    ]);
    $res = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr = curl_error($ch);
    curl_close($ch);

    $decoded = json_decode($res ?: '{}', true);
    if ($code >= 200 && $code < 300 && !empty($decoded['messages'][0]['id'])) {
        return [
            'status' => 'sent',
            'provider' => 'whatsapp_cloud_api',
            'to' => '+' . $toNumber,
            'message_id' => $decoded['messages'][0]['id'],
        ];
    }

    $apiErr = $decoded['error']['message'] ?? ($curlErr ?: ($res ?: "HTTP {$code}"));
    return [
        'status' => 'failed',
        'provider' => 'whatsapp_cloud_api',
        'to' => '+' . $toNumber,
        'error' => "HTTP {$code}: {$apiErr}",
    ];
}

/**
 * Main idempotent notification dispatcher:
 *  - Checks unique $eventKey (webhook event ID or payment+event composite key) to block duplicates.
 *  - Dispatches Email & Official WhatsApp Cloud API.
 *  - Records full delivery audit trail in notification-log.json for Admin Dashboard & safe Retry.
 */
function spr_dispatch_notification(string $eventKey, array $rawPayload, string $channels = 'both', bool $skipDedupe = false): array {
    $payload = spr_normalize_payload($rawPayload);

    // 1. Strict deduplication check BEFORE sending any notification
    if (!$skipDedupe && $eventKey !== '') {
        $logs = spr_json_store_read('notification-log.json', []);
        foreach ($logs as $entry) {
            if (($entry['event_key'] ?? '') === $eventKey) {
                return [
                    'duplicate' => true,
                    'log_id' => $entry['log_id'],
                    'event_key' => $eventKey,
                    'message' => 'Duplicate event ignored cleanly.',
                ];
            }
            // Prevent double-notifying when both frontend (/verify or payment_failed) and Razorpay webhook fire for the same payment_id & stage
            $pid = $payload['razorpay_payment_id'];
            if ($pid !== 'Not assigned yet' && $pid !== 'Failed before capture' && $pid !== 'Pending payment' && $pid !== 'Pay on Delivery') {
                $samePaid = in_array($payload['event_type'], ['payment_captured', 'payment_success'], true)
                    && in_array($entry['event_type'] ?? '', ['payment_captured', 'payment_success'], true);
                $sameStage = in_array($payload['event_type'], ['payment_failed', 'payment_authorized'], true)
                    && (($entry['event_type'] ?? '') === $payload['event_type']);
                if (($samePaid || $sameStage) && (($entry['payload']['razorpay_payment_id'] ?? '') === $pid)) {
                    return [
                        'duplicate' => true,
                        'log_id' => $entry['log_id'],
                        'event_key' => $eventKey,
                        'message' => 'Notification already sent for this payment ID and event stage.',
                    ];
                }
            }
        }
    }

    // 2. Dispatch requested channels
    $emailRes = ($channels === 'both' || $channels === 'email')
        ? spr_send_email_notification($payload)
        : ['status' => 'skipped', 'provider' => 'none'];

    $waRes = ($channels === 'both' || $channels === 'whatsapp')
        ? spr_send_whatsapp_notification($payload)
        : ['status' => 'skipped', 'provider' => 'none'];

    $meta = spr_event_meta($payload['event_type']);
    $logEntry = [
        'log_id' => 'NTF-' . date('YmdHis') . '-' . substr(bin2hex(random_bytes(3)), 0, 6),
        'event_key' => $eventKey,
        'event_type' => $payload['event_type'],
        'bucket' => $meta['bucket'],
        'timestamp_ist' => $payload['timestamp_ist'],
        'created_ts' => time(),
        'retry_count' => 0,
        'email' => $emailRes,
        'whatsapp' => $waRes,
        'payload' => $payload,
    ];

    spr_json_store_update('notification-log.json', function (array $logs) use ($logEntry) {
        array_unshift($logs, $logEntry);
        if (count($logs) > 500) {
            $logs = array_slice($logs, 0, 500);
        }
        return ['data' => $logs, 'return' => true];
    }, []);

    return ['duplicate' => false, 'entry' => $logEntry];
}

/**
 * Safely retry a failed notification entry WITHOUT creating any duplicate orders or payments.
 */
function spr_retry_notification(string $logId, string $channel = 'both'): array {
    $logs = spr_json_store_read('notification-log.json', []);
    $found = null;
    foreach ($logs as $entry) {
        if (($entry['log_id'] ?? '') === $logId) {
            $found = $entry;
            break;
        }
    }
    if (!$found) {
        return ['ok' => false, 'error' => 'Notification log entry not found'];
    }

    $payload = $found['payload'] ?? [];
    $doEmail = ($channel === 'both' || $channel === 'email');
    $doWa = ($channel === 'both' || $channel === 'whatsapp');

    $newEmail = $doEmail ? spr_send_email_notification($payload) : ($found['email'] ?? ['status' => 'skipped']);
    $newWa = $doWa ? spr_send_whatsapp_notification($payload) : ($found['whatsapp'] ?? ['status' => 'skipped']);

    $updatedEntry = spr_json_store_update('notification-log.json', function (array $all) use ($logId, $newEmail, $newWa) {
        $target = null;
        foreach ($all as &$item) {
            if (($item['log_id'] ?? '') === $logId) {
                $item['email'] = $newEmail;
                $item['whatsapp'] = $newWa;
                $item['retry_count'] = ((int)($item['retry_count'] ?? 0)) + 1;
                $item['last_retry_ist'] = spr_format_ist();
                $target = $item;
                break;
            }
        }
        unset($item);
        return ['data' => $all, 'return' => $target];
    }, []);

    return ['ok' => true, 'entry' => $updatedEntry];
}

/**
 * Compute Admin Dashboard KPI summary without exposing secrets.
 */
function spr_get_notification_summary(): array {
    $cfg = spr_load_config();
    $logs = spr_json_store_read('notification-log.json', []);
    $orders = spr_json_store_read('orders-store.json', []);

    $stats = [
        'total_successful' => 0,
        'pending_payments' => 0,
        'failed_payments' => 0,
        'refund_events' => 0,
        'total_orders' => count($orders),
        'email_sent' => 0,
        'email_failed' => 0,
        'whatsapp_sent' => 0,
        'whatsapp_failed' => 0,
        'total_notifications' => count($logs),
    ];

    foreach ($logs as $l) {
        $b = $l['bucket'] ?? '';
        if ($b === 'successful') $stats['total_successful']++;
        elseif ($b === 'pending') $stats['pending_payments']++;
        elseif ($b === 'failed') $stats['failed_payments']++;
        elseif ($b === 'refund') $stats['refund_events']++;

        $es = $l['email']['status'] ?? '';
        if ($es === 'sent') $stats['email_sent']++;
        elseif ($es === 'failed') $stats['email_failed']++;

        $ws = $l['whatsapp']['status'] ?? '';
        if ($ws === 'sent') $stats['whatsapp_sent']++;
        elseif ($ws === 'failed') $stats['whatsapp_failed']++;
    }

    return [
        'stats' => $stats,
        'config_status' => [
            'notify_email' => $cfg['notify_email'],
            'notify_whatsapp' => '+' . $cfg['notify_whatsapp'],
            'razorpay_configured' => ($cfg['key_id'] !== '' && $cfg['key_secret'] !== ''),
            'webhook_configured' => ($cfg['webhook_secret'] !== ''),
            'email_smtp_configured' => ($cfg['smtp_host'] !== '' && $cfg['smtp_user'] !== '' && $cfg['smtp_pass'] !== ''),
            'email_resend_configured' => ($cfg['resend_api_key'] !== ''),
            'whatsapp_configured' => ($cfg['whatsapp_token'] !== '' && $cfg['whatsapp_phone_number_id'] !== ''),
            'whatsapp_template' => $cfg['whatsapp_template_name'] !== '' ? $cfg['whatsapp_template_name'] : '(session text mode)',
        ],
        'logs' => array_slice($logs, 0, 100),
    ];
}

/**
 * Authoritative S.P.R. SIRI DHANYA catalog prices (INR) for server-side verification.
 * Prevents tampered checkout amounts or unauthorized legacy browser coupons.
 */
function spr_catalog_prices(): array {
    return [
        1 => ['name' => 'S.P.R. Instant Ragi Dosa Mix (500 g)', 'price' => 119, 'image' => 'assets/ragi_dosa.png'],
        2 => ['name' => 'S.P.R. Instant Jowar Dosa Mix (500 g)', 'price' => 119, 'image' => 'assets/jonna_dosa.png'],
        3 => ['name' => 'S.P.R. Instant Pesara Dosa Mix (500 g)', 'price' => 129, 'image' => 'assets/pesara_dosa.png'],
        4 => ['name' => 'S.P.R. Instant Korra Dosa Mix (500 g)', 'price' => 129, 'image' => 'assets/korra_dosa.png'],
        5 => ['name' => 'S.P.R. Multi Grain Atta (1 kg)', 'price' => 150, 'image' => 'assets/multi_grain_atta.png'],
        6 => ['name' => 'S.P.R. Complete Health Pack (5-in-1 Combo)', 'price' => 629, 'image' => 'assets/spr_combo_pack.png'],
        7 => ['name' => 'S.P.R. Supermarket Wholesale Carton (24 Packs)', 'price' => 2490, 'image' => 'assets/spr_combo_pack.png'],
    ];
}

/**
 * Helper to match a product image from catalog by id or name.
 */
function spr_guess_product_image($id, string $name): string {
    $cat = spr_catalog_prices();
    $intId = (int)$id;
    if ($intId > 0 && isset($cat[$intId])) {
        return $cat[$intId]['image'];
    }
    $lower = strtolower($name);
    if (strpos($lower, 'ragi') !== false) return 'assets/ragi_dosa.png';
    if (strpos($lower, 'jowar') !== false || strpos($lower, 'jonna') !== false) return 'assets/jonna_dosa.png';
    if (strpos($lower, 'pesara') !== false) return 'assets/pesara_dosa.png';
    if (strpos($lower, 'korra') !== false) return 'assets/korra_dosa.png';
    if (strpos($lower, 'atta') !== false) return 'assets/multi_grain_atta.png';
    if (strpos($lower, 'combo') !== false || strpos($lower, 'health pack') !== false || strpos($lower, 'carton') !== false) return 'assets/spr_combo_pack.png';
    return 'assets/brand_round_logo.png';
}

/**
 * Return all real customer orders persisted on the server (orders-store.json)
 * formatted cleanly for the Admin Portal Orders table, KPIs, and View Order modal.
 */
function spr_get_all_server_orders(): array {
    $store = spr_json_store_read('orders-store.json', []);
    $orders = [];

    foreach ($store as $key => $rec) {
        if (!is_array($rec)) continue;
        $oid = trim((string)($rec['order_id'] ?? $rec['receipt'] ?? $key));
        // Skip synthetic test records from admin/automated test suite
        if (
            strpos($oid, 'TEST-') === 0 ||
            strpos($oid, 'test_') === 0 ||
            !empty($rec['is_test'])
        ) {
            continue;
        }

        $rawItems = is_array($rec['items'] ?? null) ? $rec['items'] : [];
        $items = [];
        $calcSubtotal = 0;
        foreach ($rawItems as $it) {
            if (!is_array($it)) continue;
            $qty = max(1, (int)($it['qty'] ?? $it['quantity'] ?? 1));
            $price = (float)($it['price'] ?? 0);
            $name = trim((string)($it['name'] ?? 'S.P.R. Millet Product'));
            $calcSubtotal += ($price * $qty);
            $items[] = [
                'id' => $it['id'] ?? 0,
                'name' => $name,
                'price' => $price,
                'qty' => $qty,
                'image' => !empty($it['image']) ? (string)$it['image'] : spr_guess_product_image($it['id'] ?? 0, $name),
            ];
        }

        $payStatusRaw = trim((string)($rec['payment_status'] ?? 'Order Created / Payment Pending'));
        $payStatusLower = strtolower($payStatusRaw);
        $isPaid = (strpos($payStatusLower, 'paid') !== false || strpos($payStatusLower, 'captured') !== false);
        $isFailed = (strpos($payStatusLower, 'failed') !== false);
        $isCod = (strpos($payStatusLower, 'cash on delivery') !== false || strpos(strtolower((string)($rec['payment_method'] ?? '')), 'cod') !== false);

        // Determine order lifecycle status (preserve any manual admin status override!)
        $orderStatus = trim((string)($rec['order_status'] ?? ''));
        if ($orderStatus === '') {
            if ($isPaid) $orderStatus = 'Confirmed';
            elseif ($isFailed) $orderStatus = 'Cancelled';
            elseif ($isCod) $orderStatus = 'Order Placed';
            else $orderStatus = 'Pending Payment';
        }

        $delObj = is_array($rec['delivery'] ?? null) ? $rec['delivery'] : [];
        $addrStr = trim((string)($rec['delivery_address'] ?? ''));
        if (empty($delObj) && $addrStr !== '') {
            $parts = array_map('trim', explode(',', $addrStr));
            $pinMatch = '';
            if (preg_match('/\b(\d{6})\b/', $addrStr, $m)) {
                $pinMatch = $m[1];
            }
            $delObj = [
                'houseNo' => $parts[0] ?? $addrStr,
                'street' => $parts[1] ?? '',
                'locality' => $parts[2] ?? ($parts[1] ?? ''),
                'village' => $parts[2] ?? ($parts[1] ?? ''),
                'mandal' => '',
                'district' => $parts[3] ?? ($parts[2] ?? ''),
                'city' => $parts[3] ?? ($parts[2] ?? ''),
                'state' => 'Andhra Pradesh',
                'pincode' => $pinMatch ?: '-',
                'fullAddress' => $addrStr,
            ];
        }

        $payId = trim((string)($rec['razorpay_payment_id'] ?? ''));
        $rzpOrderId = trim((string)($rec['razorpay_order_id'] ?? ''));
        $amountPaid = round((float)($rec['amount'] ?? $calcSubtotal), 2);
        $subtotal = round((float)($rec['subtotal'] ?? ($calcSubtotal > 0 ? $calcSubtotal : $amountPaid)), 2);
        $discount = isset($rec['discount']) ? round((float)$rec['discount'], 2) : max(0, round($subtotal - $amountPaid, 2));

        $createdAtRaw = trim((string)($rec['created_at_iso'] ?? $rec['created_at'] ?? $rec['updated_at'] ?? spr_format_ist()));
        $createdTs = (int)($rec['created_ts'] ?? (strtotime(str_replace(' IST', '', $createdAtRaw)) ?: time()));

        $shipping = is_array($rec['shipping'] ?? null) ? $rec['shipping'] : [
            'courier' => 'India Post Speed Post',
            'trackingId' => 'AWB-' . substr(preg_replace('/[^A-Za-z0-9]/', '', $oid), -8),
            'trackingUrl' => 'https://www.indiapost.gov.in/',
            'dispatchDate' => date('Y-m-d', $createdTs),
        ];

        $methodLabel = strtoupper(trim((string)($rec['payment_method'] ?? 'ONLINE')));
        if ($isPaid && strpos($methodLabel, 'RAZORPAY') === false && !$isCod) {
            $methodLabel = 'Razorpay ' . $methodLabel;
        }

        $orders[] = [
            'orderId' => $oid,
            'razorpayOrderId' => $rzpOrderId,
            'paymentId' => $payId !== '' ? $payId : ($rzpOrderId !== '' ? $rzpOrderId : $oid),
            'txnId' => $payId !== '' ? $payId : ($rzpOrderId !== '' ? $rzpOrderId : $oid),
            'createdAt' => $createdAtRaw,
            'createdTs' => $createdTs,
            'status' => $orderStatus,
            'paymentMethod' => $methodLabel,
            'paymentStatus' => $isPaid && $payId !== '' ? "Paid Online via Razorpay ({$payId})" : $payStatusRaw,
            'amountPaid' => $amountPaid,
            'subtotal' => $subtotal,
            'discount' => $discount,
            'couponUsed' => $rec['coupon_code'] ?? ($discount > 0 ? 'DISCOUNT' : null),
            'deliveryFee' => 0,
            'estimatedDelivery' => 'Expected in 2-3 Business Days',
            'customer' => [
                'fullName' => trim((string)($rec['customer_name'] ?? 'Customer')) ?: 'Customer',
                'phone' => trim((string)($rec['customer_phone'] ?? '-')) ?: '-',
                'email' => trim((string)($rec['customer_email'] ?? '-')) ?: '-',
            ],
            'delivery' => [
                'houseNo' => $delObj['houseNo'] ?? $addrStr ?: '-',
                'street' => $delObj['street'] ?? '-',
                'locality' => $delObj['locality'] ?? '-',
                'village' => $delObj['village'] ?? ($delObj['locality'] ?? '-'),
                'mandal' => $delObj['mandal'] ?? '-',
                'district' => $delObj['district'] ?? ($delObj['city'] ?? '-'),
                'city' => $delObj['city'] ?? ($delObj['district'] ?? '-'),
                'state' => $delObj['state'] ?? 'Andhra Pradesh',
                'pincode' => $delObj['pincode'] ?? '-',
                'fullAddress' => $addrStr,
            ],
            'items' => !empty($items) ? $items : [[
                'id' => 0,
                'name' => 'S.P.R. Millet Order',
                'price' => $amountPaid,
                'qty' => 1,
                'image' => 'assets/brand_round_logo.png',
            ]],
            'shipping' => $shipping,
            'source' => 'hostinger_server',
        ];
    }

    usort($orders, function ($a, $b) {
        return ($b['createdTs'] ?? 0) <=> ($a['createdTs'] ?? 0);
    });

    return $orders;
}

/**
 * Update an order's lifecycle status or shipping info in orders-store.json.
 */
function spr_update_server_order(string $orderId, array $updates): array {
    $found = false;
    $updated = null;
    spr_json_store_update('orders-store.json', function (array $store) use ($orderId, $updates, &$found, &$updated) {
        foreach ($store as $k => &$rec) {
            $recOid = (string)($rec['order_id'] ?? $rec['receipt'] ?? $k);
            $recRzp = (string)($rec['razorpay_order_id'] ?? '');
            if ($recOid === $orderId || $recRzp === $orderId || $k === $orderId) {
                if (isset($updates['status']) && trim((string)$updates['status']) !== '') {
                    $rec['order_status'] = trim((string)$updates['status']);
                }
                if (isset($updates['paymentStatus']) && trim((string)$updates['paymentStatus']) !== '') {
                    $rec['payment_status'] = trim((string)$updates['paymentStatus']);
                }
                if (isset($updates['shipping']) && is_array($updates['shipping'])) {
                    $rec['shipping'] = $updates['shipping'];
                }
                $rec['updated_at'] = spr_format_ist();
                $found = true;
                $updated = $rec;
                break;
            }
        }
        unset($rec);
        return ['data' => $store, 'return' => $updated];
    }, []);
    return ['ok' => $found, 'order' => $updated];
}

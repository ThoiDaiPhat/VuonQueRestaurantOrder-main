<?php
/**
 * Main Entry Point
 * Routes all API requests
 */

// Error reporting
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);

// Set default timezone
date_default_timezone_set('Asia/Ho_Chi_Minh');

// Include Response helper
require_once __DIR__ . '/../utils/Response.php';

// Route to appropriate handler based on URL
$requestUri = $_SERVER['REQUEST_URI'];

// Customer routes
if (strpos($requestUri, '/api/customer') !== false) {
    require_once __DIR__ . '/../routes/customer.php';
}
// Staff routes (future)
elseif (strpos($requestUri, '/api/staff') !== false) {
    Response::error("Staff API chưa được triển khai", 501);
}
// Admin routes (future)
elseif (strpos($requestUri, '/api/admin') !== false) {
    Response::error("Admin API chưa được triển khai", 501);
}
// API root
elseif (strpos($requestUri, '/api') !== false) {
    Response::success([
        'name' => 'Vườn Quê Restaurant API',
        'version' => '1.0.0',
        'endpoints' => [
            'customer' => '/api/customer/*',
            'staff' => '/api/staff/* (coming soon)',
            'admin' => '/api/admin/* (coming soon)'
        ]
    ], "API đang hoạt động");
}
// Not found
else {
    Response::notFound("Endpoint không tồn tại");
}
?>

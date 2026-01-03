<?php
/**
 * Customer Routes
 * Route definitions for customer API endpoints
 */

require_once __DIR__ . '/../controllers/CustomerController.php';

// Enable CORS for frontend
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Create controller instance
$controller = new CustomerController();

// Get request method and path
$requestMethod = $_SERVER['REQUEST_METHOD'];

// Use PATH_INFO which Apache provides automatically
$path = isset($_SERVER['PATH_INFO']) ? $_SERVER['PATH_INFO'] : '/';

// Debug - remove this line after testing
error_log("DEBUG - Path from PATH_INFO: " . $path);


// Route handling
if ($requestMethod === 'GET') {
    if ($path === '/api/customer/categories') {
        $controller->getCategories();
    } 
    elseif ($path === '/api/customer/menu') {
        $controller->getMenu();
    } 
    elseif (preg_match('/^\/api\/customer\/menu\/(\d+)$/', $path, $matches)) {
        $controller->getMenuItem($matches[1]);
    } 
    elseif ($path === '/api/customer/orders') {
        $controller->getOrders();
    } 
    elseif (preg_match('/^\/api\/customer\/orders\/(\d+)$/', $path, $matches)) {
        $controller->getOrderDetails($matches[1]);
    } 
    else {
        Response::notFound("Endpoint không tồn tại");
    }
} 
elseif ($requestMethod === 'POST') {
    if ($path === '/api/customer/orders') {
        $controller->createOrder();
    } 
    else {
        Response::notFound("Endpoint không tồn tại");
    }
} 
else {
    Response::error("Phương thức không được hỗ trợ", 405);
}
?>

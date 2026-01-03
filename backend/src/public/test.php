<?php
// Simple test file to debug API
header('Content-Type: application/json');

echo json_encode([
    'success' => true,
    'message' => 'Test file works!',
    'request_uri' => $_SERVER['REQUEST_URI'],
    'php_self' => $_SERVER['PHP_SELF'],
    'script_name' => $_SERVER['SCRIPT_NAME'],
    'path_info' => isset($_SERVER['PATH_INFO']) ? $_SERVER['PATH_INFO'] : 'not set'
]);
?>

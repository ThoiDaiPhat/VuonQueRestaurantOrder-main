<?php
/**
 * Customer Controller
 * Handles customer-facing API endpoints
 */

require_once __DIR__ . '/../services/MenuService.php';
require_once __DIR__ . '/../services/OrderService.php';
require_once __DIR__ . '/../utils/Response.php';

class CustomerController {
    private $menuService;
    private $orderService;
    
    public function __construct() {
        $this->menuService = new MenuService();
        $this->orderService = new OrderService();
    }
    
    /**
     * GET /api/customer/categories
     * Get all categories
     */
    public function getCategories() {
        try {
            $categories = $this->menuService->getCategories();
            Response::success($categories, "Lấy danh mục thành công");
        } catch (Exception $e) {
            error_log("CustomerController::getCategories() - " . $e->getMessage());
            Response::serverError("Không thể lấy danh mục");
        }
    }
    
    /**
     * GET /api/customer/menu
     * Get menu items (optional: ?category_id=X)
     */
    public function getMenu() {
        try {
            $categoryId = isset($_GET['category_id']) ? intval($_GET['category_id']) : null;
            $menuItems = $this->menuService->getMenuItems($categoryId);
            
            Response::success($menuItems, "Lấy menu thành công");
        } catch (Exception $e) {
            error_log("CustomerController::getMenu() - " . $e->getMessage());
            Response::serverError("Không thể lấy menu");
        }
    }
    
    /**
     * GET /api/customer/menu/{id}
     * Get single menu item
     */
    public function getMenuItem($id) {
        try {
            $menuItem = $this->menuService->getMenuItem($id);
            
            if (!$menuItem) {
                Response::notFound("Không tìm thấy món ăn");
            }
            
            Response::success($menuItem, "Lấy thông tin món ăn thành công");
        } catch (Exception $e) {
            error_log("CustomerController::getMenuItem() - " . $e->getMessage());
            Response::serverError("Không thể lấy thông tin món ăn");
        }
    }
    
    /**
     * POST /api/customer/orders
     * Create new order
     */
    public function createOrder() {
        try {
            // Get POST data
            $postData = json_decode(file_get_contents('php://input'), true);
            
            if (!$postData) {
                Response::error("Dữ liệu không hợp lệ", 400);
            }
            
            $customerName = isset($postData['customer_name']) ? $postData['customer_name'] : null;
            $tableNumber = isset($postData['table_number']) ? $postData['table_number'] : null;
            $items = isset($postData['items']) ? $postData['items'] : [];
            $note = isset($postData['note']) ? $postData['note'] : null;
            
            // Create order through service
            $result = $this->orderService->createOrder($customerName, $tableNumber, $items, $note);
            
            if (!$result['success']) {
                Response::validationError($result['errors'], "Không thể tạo đơn hàng");
            }
            
            Response::success($result['order'], "Đặt món thành công", 201);
        } catch (Exception $e) {
            error_log("CustomerController::createOrder() - " . $e->getMessage());
            Response::serverError("Không thể tạo đơn hàng");
        }
    }
    
    /**
     * GET /api/customer/orders?table={number}
     * Get orders by table number
     */
    public function getOrders() {
        try {
            if (!isset($_GET['table'])) {
                Response::error("Thiếu thông tin số bàn", 400);
            }
            
            $tableNumber = intval($_GET['table']);
            $status = isset($_GET['status']) ? $_GET['status'] : null;
            
            $orders = $this->orderService->getOrdersByTable($tableNumber, $status);
            
            Response::success($orders, "Lấy đơn hàng thành công");
        } catch (Exception $e) {
            error_log("CustomerController::getOrders() - " . $e->getMessage());
            Response::serverError("Không thể lấy đơn hàng");
        }
    }
    
    /**
     * GET /api/customer/orders/{id}
     * Get order details
     */
    public function getOrderDetails($id) {
        try {
            $order = $this->orderService->getOrderDetails($id);
            
            if (!$order) {
                Response::notFound("Không tìm thấy đơn hàng");
            }
            
            Response::success($order, "Lấy chi tiết đơn hàng thành công");
        } catch (Exception $e) {
            error_log("CustomerController::getOrderDetails() - " . $e->getMessage());
            Response::serverError("Không thể lấy chi tiết đơn hàng");
        }
    }
}
?>

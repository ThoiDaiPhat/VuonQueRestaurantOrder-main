<?php
/**
 * Order Service
 * Business logic for order operations
 */

require_once __DIR__ . '/../models/Order.php';
require_once __DIR__ . '/../models/OrderItem.php';
require_once __DIR__ . '/../models/MenuItem.php';
require_once __DIR__ . '/../utils/Validator.php';

class OrderService {
    private$orderModel;
    private $orderItemModel;
    private $menuItemModel;
    
    public function __construct() {
        $this->orderModel = new Order();
        $this->orderItemModel = new OrderItem();
        $this->menuItemModel = new MenuItem();
    }
    
    /**
     * Create new order with items
     */
    public function createOrder($customerName, $tableNumber, $items, $note = null) {
        // Validate inputs
        $errors = [];
        
        $nameError = Validator::required($customerName, 'Tên khách hàng');
        if ($nameError) $errors[] = $nameError;
        
        $tableError = Validator::validateTableNumber($tableNumber);
        if ($tableError) $errors[] = $tableError;
        
        $itemsError = Validator::validateOrderItems($items);
        if ($itemsError) $errors[] = $itemsError;
        
        if (!empty($errors)) {
            return ['success' => false, 'errors' => $errors];
        }
        
        // Sanitize inputs
        $customerName = Validator::sanitizeString($customerName);
        $note = $note ? Validator::sanitizeString($note) : null;
        
        // Verify all menu items are available
        foreach ($items as $item) {
            if (!$this->menuItemModel->isAvailable($item['menu_item_id'])) {
                return [
                    'success' => false,
                    'errors' => ['Món "' . $item['menu_item_id'] . '" hiện không có sẵn']
                ];
            }
        }
        
        // Create order
        $orderId = $this->orderModel->create($customerName, $tableNumber, null, $note);
        
        if (!$orderId) {
            return ['success' => false, 'errors' => ['Không thể tạo đơn hàng']];
        }
        
        // Create order items
        $itemsCreated = $this->orderItemModel->createBatch($orderId, $items);
        
        if (!$itemsCreated) {
            return ['success' => false, 'errors' => ['Không thể thêm món vào đơn hàng']];
        }
        
        // Get created order with items
        $order = $this->getOrderDetails($orderId);
        
        return ['success' => true, 'order' => $order];
    }
    
    /**
     * Get orders by table number
     */
    public function getOrdersByTable($tableNumber, $status = null) {
        $orders = $this->orderModel->getByTable($tableNumber, $status);
        
        // Get items for each order
        foreach ($orders as &$order) {
            $order['items'] = $this->orderItemModel->getByOrder($order['id']);
        }
        
        return $orders;
    }
    
    /**
     * Get order details with items
     */
    public function getOrderDetails($orderId) {
        $order = $this->orderModel->getById($orderId);
        
        if ($order) {
            $order['items'] = $this->orderItemModel->getByOrder($orderId);
        }
        
        return $order;
    }
    
    /**
     * Calculate order total
     */
    public function calculateOrderTotal($items) {
        $total = 0;
        
        foreach ($items as $item) {
            $total += floatval($item['price']) * intval($item['quantity']);
        }
        
        return $total;
    }
}
?>

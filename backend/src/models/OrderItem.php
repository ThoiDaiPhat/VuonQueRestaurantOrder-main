<?php
/**
 * OrderItem Model
 * Handles order item database operations
 */

require_once __DIR__ . '/../config/database.php';

class OrderItem {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }
    
    /**
     * Create order items in batch
     */
    public function createBatch($orderId, $items) {
        try {
            $this->db->beginTransaction();
            
            $query = "INSERT INTO order_item (order_id, menu_item_id, quantity, price, status, created_at) 
                      VALUES (:order_id, :menu_item_id, :quantity, :price, 'WAITING', NOW())";
            
            $stmt = $this->db->prepare($query);
            
            foreach ($items as $item) {
                $stmt->bindParam(':order_id', $orderId, PDO::PARAM_INT);
                $stmt->bindParam(':menu_item_id', $item['menu_item_id'], PDO::PARAM_INT);
                $stmt->bindParam(':quantity', $item['quantity'], PDO::PARAM_INT);
                $stmt->bindParam(':price', $item['price']);
                $stmt->execute();
            }
            
            $this->db->commit();
            return true;
        } catch (PDOException $e) {
            $this->db->rollBack();
            error_log("OrderItem::createBatch() - " . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Get order items by order ID with menu item details
     */
    public function getByOrder($orderId) {
        try {
            $query = "SELECT oi.*, mi.name as menu_item_name, mi.image_url 
                      FROM order_item oi
                      LEFT JOIN menu_item mi ON oi.menu_item_id = mi.id
                      WHERE oi.order_id = :order_id
                      ORDER BY oi.created_at ASC";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':order_id', $orderId, PDO::PARAM_INT);
            $stmt->execute();
            
            return $stmt->fetchAll();
        } catch (PDOException $e) {
            error_log("OrderItem::getByOrder() - " . $e->getMessage());
            return [];
        }
    }
    
    /**
     * Update order item status
     */
    public function updateStatus($id, $status) {
        try {
            $query = "UPDATE order_item SET status = :status WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':status', $status);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            
            return $stmt->execute();
        } catch (PDOException $e) {
            error_log("OrderItem::updateStatus() - " . $e->getMessage());
            return false;
        }
    }
}
?>

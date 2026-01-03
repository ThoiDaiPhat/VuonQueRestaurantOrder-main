<?php
/**
 * Order Model
 * Handles order database operations
 */

require_once __DIR__ . '/../config/database.php';

class Order {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }
    
    /**
     * Create new order
     */
    public function create($customerName, $tableNumber, $staffId = null, $note = null) {
        try {
            $query = "INSERT INTO orders (customer_name, table_number, staff_id, status, note, created_at) 
                      VALUES (:customer_name, :table_number, :staff_id, 'CREATED', :note, NOW())";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':customer_name', $customerName);
            $stmt->bindParam(':table_number', $tableNumber, PDO::PARAM_INT);
            $stmt->bindParam(':staff_id', $staffId, PDO::PARAM_INT);
            $stmt->bindParam(':note', $note);
            
            $stmt->execute();
            
            return $this->db->lastInsertId();
        } catch (PDOException $e) {
            error_log("Order::create() - " . $e->getMessage());
            return null;
        }
    }
    
    /**
     * Get orders by table number
     */
    public function getByTable($tableNumber, $status = null) {
        try {
            $query = "SELECT * FROM orders WHERE table_number = :table_number";
            
            if ($status) {
                $query .= " AND status = :status";
            }
            
            $query .= " ORDER BY created_at DESC";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':table_number', $tableNumber, PDO::PARAM_INT);
            
            if ($status) {
                $stmt->bindParam(':status', $status);
            }
            
            $stmt->execute();
            
            return $stmt->fetchAll();
        } catch (PDOException $e) {
            error_log("Order::getByTable() - " . $e->getMessage());
            return [];
        }
    }
    
    /**
     * Get order by ID
     */
    public function getById($id) {
        try {
            $query = "SELECT * FROM orders WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            
            return $stmt->fetch();
        } catch (PDOException $e) {
            error_log("Order::getById() - " . $e->getMessage());
            return null;
        }
    }
    
    /**
     * Update order status
     */
    public function updateStatus($id, $status) {
        try {
            $query = "UPDATE orders SET status = :status WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':status', $status);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            
            return $stmt->execute();
        } catch (PDOException $e) {
            error_log("Order::updateStatus() - " . $e->getMessage());
            return false;
        }
    }
}
?>

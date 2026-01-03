<?php
/**
 * MenuItem Model
 * Handles menu item database operations
 */

require_once __DIR__ . '/../config/database.php';

class MenuItem {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }
    
    /**
     * Get all available menu items with category info
     */
    public function getAll() {
        try {
            $query = "SELECT mi.*, c.name as category_name 
                      FROM menu_item mi
                      LEFT JOIN category c ON mi.category_id = c.id
                      WHERE mi.is_available = 1
                      ORDER BY c.name ASC, mi.name ASC";
            
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            
            return $stmt->fetchAll();
        } catch (PDOException $e) {
            error_log("MenuItem::getAll() - " . $e->getMessage());
            return [];
        }
    }
    
    /**
     * Get menu items by category ID
     */
    public function getByCategory($categoryId) {
        try {
            $query = "SELECT mi.*, c.name as category_name 
                      FROM menu_item mi
                      LEFT JOIN category c ON mi.category_id = c.id
                      WHERE mi.category_id = :category_id AND mi.is_available = 1
                      ORDER BY mi.name ASC";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':category_id', $categoryId, PDO::PARAM_INT);
            $stmt->execute();
            
            return $stmt->fetchAll();
        } catch (PDOException $e) {
            error_log("MenuItem::getByCategory() - " . $e->getMessage());
            return [];
        }
    }
    
    /**
     * Get menu item by ID
     */
    public function getById($id) {
        try {
            $query = "SELECT mi.*, c.name as category_name 
                      FROM menu_item mi
                      LEFT JOIN category c ON mi.category_id = c.id
                      WHERE mi.id = :id";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            
            return $stmt->fetch();
        } catch (PDOException $e) {
            error_log("MenuItem::getById() - " . $e->getMessage());
            return null;
        }
    }
    
    /**
     * Check if menu item is available
     */
    public function isAvailable($id) {
        try {
            $query = "SELECT is_available FROM menu_item WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            
            $result = $stmt->fetch();
            return $result ? (bool)$result['is_available'] : false;
        } catch (PDOException $e) {
            error_log("MenuItem::isAvailable() - " . $e->getMessage());
            return false;
        }
    }
}
?>

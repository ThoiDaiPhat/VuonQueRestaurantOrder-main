<?php
/**
 * Category Model
 * Handles category database operations
 */

require_once __DIR__ . '/../config/database.php';

class Category {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }
    
    /**
     * Get all active categories
     */
    public function getAll() {
        try {
            $query = "SELECT * FROM category WHERE is_active = 1 ORDER BY name ASC";
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            
            return $stmt->fetchAll();
        } catch (PDOException $e) {
            error_log("Category::getAll() - " . $e->getMessage());
            return [];
        }
    }
    
    /**
     * Get category by ID
     */
    public function getById($id) {
        try {
            $query = "SELECT * FROM category WHERE id = :id AND is_active = 1";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            
            return $stmt->fetch();
        } catch (PDOException $e) {
            error_log("Category::getById() - " . $e->getMessage());
            return null;
        }
    }
}
?>

<?php
/**
 * Menu Service
 * Business logic for menu operations
 */

require_once __DIR__ . '/../models/Category.php';
require_once __DIR__ . '/../models/MenuItem.php';

class MenuService {
    private $categoryModel;
    private $menuItemModel;
    
    public function __construct() {
        $this->categoryModel = new Category();
        $this->menuItemModel = new MenuItem();
    }
    
    /**
     * Get full menu with categories and items
     */
    public function getMenuWithCategories() {
        $categories = $this->categoryModel->getAll();
        $menuItems = $this->menuItemModel->getAll();
        
        $result = [
            'categories' => $categories,
            'items' => $menuItems
        ];
        
        return $result;
    }
    
    /**
     * Get all categories
     */
    public function getCategories() {
        return $this->categoryModel->getAll();
    }
    
    /**
     * Get menu items (optionally filtered by category)
     */
    public function getMenuItems($categoryId = null) {
        if ($categoryId) {
            return $this->menuItemModel->getByCategory($categoryId);
        }
        
        return $this->menuItemModel->getAll();
    }
    
    /**
     * Get menu item by ID
     */
    public function getMenuItem($id) {
        return $this->menuItemModel->getById($id);
    }
    
    /**
     * Check if menu item is available
     */
    public function isMenuItemAvailable($id) {
        return $this->menuItemModel->isAvailable($id);
    }
}
?>

<?php
/**
 * Validator Helper
 * Input validation and sanitization
 */

class Validator {
    /**
     * Validate required field
     */
    public static function required($value, $fieldName) {
        if (empty($value) && $value !== '0' && $value !== 0) {
            return "$fieldName là bắt buộc";
        }
        return null;
    }
    
    /**
     * Validate table number
     */
    public static function validateTableNumber($tableNumber) {
        if (!is_numeric($tableNumber) || $tableNumber <= 0) {
            return "Số bàn không hợp lệ";
        }
        return null;
    }
    
    /**
     * Validate order items array
     */
    public static function validateOrderItems($items) {
        if (!is_array($items) || empty($items)) {
            return "Đơn hàng phải có ít nhất 1 món";
        }
        
        foreach ($items as $item) {
            if (!isset($item['menu_item_id']) || !isset($item['quantity']) || !isset($item['price'])) {
                return "Thông tin món ăn không hợp lệ";
            }
            
            if (!is_numeric($item['menu_item_id']) || $item['menu_item_id'] <= 0) {
                return "ID món ăn không hợp lệ";
            }
            
            if (!is_numeric($item['quantity']) || $item['quantity'] <= 0) {
                return "Số lượng món ăn không hợp lệ";
            }
            
            if (!is_numeric($item['price']) || $item['price'] < 0) {
                return "Giá món ăn không hợp lệ";
            }
        }
        
        return null;
    }
    
    /**
     * Sanitize string input
     */
    public static function sanitizeString($input) {
        return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
    }
    
    /**
     * Sanitize integer input
     */
    public static function sanitizeInt($input) {
        return filter_var($input, FILTER_SANITIZE_NUMBER_INT);
    }
}
?>

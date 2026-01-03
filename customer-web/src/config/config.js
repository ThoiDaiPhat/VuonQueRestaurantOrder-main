/**
 * Frontend Configuration
 * Centralized config for API endpoints and app constants
 */

const CONFIG = {
    // API Configuration
    API: {
        BASE_URL: '/VuonQueRestaurantOrder-main/backend/src/public/index.php',
        ENDPOINTS: {
            // Menu endpoints
            CATEGORIES: '/api/customer/categories',
            MENU: '/api/customer/menu',
            MENU_ITEM: '/api/customer/menu/:id',
            
            // Order endpoints
            ORDERS: '/api/customer/orders',
            ORDER_DETAIL: '/api/customer/orders/:id',
        }
    },

    // App Constants
    APP: {
        NAME: 'Vườn Quê Restaurant',
        VERSION: '1.0.0',
        
        // LocalStorage keys
        STORAGE_KEYS: {
            CART: 'vuonque_cart',
            TABLE_NUMBER: 'vuonque_table',
            CUSTOMER_NAME: 'vuonque_customer'
        },
        
        // Order status
        ORDER_STATUS: {
            CREATED: { text: 'Đã tạo', color: '#6B7280' },
            CONFIRMED: { text: 'Đã xác nhận', color: '#3B82F6' },
            COOKING: { text: 'Đang nấu', color: '#F59E0B' },
            DONE: { text: 'Hoàn thành', color: '#10B981' },
            CANCELLED: { text: 'Đã hủy', color: '#EF4444' }
        },
        
        // Order item status
        ITEM_STATUS: {
            WAITING: { text: 'Chờ làm', color: '#6B7280' },
            COOKING: { text: 'Đang nấu', color: '#F59E0B' },
            DONE: { text: 'Hoàn thành', color: '#10B981' }
        },
        
        // Refresh interval for order status (milliseconds)
        ORDER_REFRESH_INTERVAL: 10000, // 10 seconds
        
        // Currency format
        CURRENCY: {
            SYMBOL: '₫',
            DECIMAL_PLACES: 0,
            THOUSAND_SEPARATOR: '.',
            DECIMAL_SEPARATOR: ','
        }
    }
};

// Make config read-only
Object.freeze(CONFIG);

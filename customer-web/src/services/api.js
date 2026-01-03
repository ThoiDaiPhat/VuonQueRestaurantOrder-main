/**
 * API Service Layer
 * Handles all API communications with the backend
 */

class API {
    constructor() {
        this.baseURL = CONFIG.API.BASE_URL;
    }

    /**
     * Make HTTP request
     * @param {string} endpoint - API endpoint
     * @param {Object} options - Fetch options
     * @returns {Promise<Object>} Response data
     */
    async request(endpoint, options = {}) {
        const url = this.baseURL + endpoint;
        
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const config = { ...defaultOptions, ...options };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Có lỗi xảy ra');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    /**
     * GET request
     * @param {string} endpoint - API endpoint
     * @returns {Promise<Object>} Response data
     */
    async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    /**
     * POST request
     * @param {string} endpoint - API endpoint
     * @param {Object} data - Request body
     * @returns {Promise<Object>} Response data
     */
    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    /**
     * PUT request
     * @param {string} endpoint - API endpoint
     * @param {Object} data - Request body
     * @returns {Promise<Object>} Response data
     */
    async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    /**
     * DELETE request
     * @param {string} endpoint - API endpoint
     * @returns {Promise<Object>} Response data
     */
    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    // ==================== Menu APIs ====================

    /**
     * Get all categories
     * @returns {Promise<Array>} List of categories
     */
    async getCategories() {
        try {
            const response = await this.get(CONFIG.API.ENDPOINTS.CATEGORIES);
            return response.data || [];
        } catch (error) {
            showToast('Không thể tải danh mục', 'error');
            return [];
        }
    }

    /**
     * Get menu items
     * @param {number|null} categoryId - Filter by category ID
     * @returns {Promise<Array>} List of menu items
     */
    async getMenuItems(categoryId = null) {
        try {
            let endpoint = CONFIG.API.ENDPOINTS.MENU;
            if (categoryId) {
                endpoint += `?category_id=${categoryId}`;
            }
            
            const response = await this.get(endpoint);
            return response.data || [];
        } catch (error) {
            showToast('Không thể tải menu', 'error');
            return [];
        }
    }

    /**
     * Get single menu item
     * @param {number} id - Menu item ID
     * @returns {Promise<Object|null>} Menu item or null
     */
    async getMenuItem(id) {
        try {
            const endpoint = CONFIG.API.ENDPOINTS.MENU_ITEM.replace(':id', id);
            const response = await this.get(endpoint);
            return response.data || null;
        } catch (error) {
            showToast('Không thể tải thông tin món ăn', 'error');
            return null;
        }
    }

    // ==================== Order APIs ====================

    /**
     * Create new order
     * @param {Object} orderData - Order data
     * @param {string} orderData.customer_name - Customer name
     * @param {number} orderData.table_number - Table number
     * @param {Array} orderData.items - Order items
     * @param {string} orderData.note - Order note
     * @returns {Promise<Object|null>} Created order or null
     */
    async createOrder(orderData) {
        try {
            const response = await this.post(CONFIG.API.ENDPOINTS.ORDERS, orderData);
            return response.data || null;
        } catch (error) {
            showToast(error.message || 'Không thể tạo đơn hàng', 'error');
            throw error;
        }
    }

    /**
     * Get orders by table number
     * @param {number} tableNumber - Table number
     * @param {string|null} status - Filter by status
     * @returns {Promise<Array>} List of orders
     */
    async getOrdersByTable(tableNumber, status = null) {
        try {
            let endpoint = `${CONFIG.API.ENDPOINTS.ORDERS}?table=${tableNumber}`;
            if (status) {
                endpoint += `&status=${status}`;
            }
            
            const response = await this.get(endpoint);
            return response.data || [];
        } catch (error) {
            showToast('Không thể tải đơn hàng', 'error');
            return [];
        }
    }

    /**
     * Get order details
     * @param {number} orderId - Order ID
     * @returns {Promise<Object|null>} Order details or null
     */
    async getOrderDetails(orderId) {
        try {
            const endpoint = CONFIG.API.ENDPOINTS.ORDER_DETAIL.replace(':id', orderId);
            const response = await this.get(endpoint);
            return response.data || null;
        } catch (error) {
            showToast('Không thể tải chi tiết đơn hàng', 'error');
            return null;
        }
    }
}

// Create global API instance
const api = new API();

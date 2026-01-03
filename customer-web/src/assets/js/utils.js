/**
 * Utility Functions
 * Common helper functions used across the application
 */

/**
 * Get table number from URL parameter
 * @returns {number|null} Table number or null if not found
 */
function getTableNumber() {
    const urlParams = new URLSearchParams(window.location.search);
    const tableParam = urlParams.get('ban');
    
    if (tableParam) {
        const tableNumber = parseInt(tableParam, 10);
        if (!isNaN(tableNumber) && tableNumber > 0) {
            // Save to localStorage for later use
            localStorage.setItem(CONFIG.APP.STORAGE_KEYS.TABLE_NUMBER, tableNumber);
            return tableNumber;
        }
    }
    
    // Try to get from localStorage if not in URL
    const savedTable = localStorage.getItem(CONFIG.APP.STORAGE_KEYS.TABLE_NUMBER);
    return savedTable ? parseInt(savedTable, 10) : null;
}

/**
 * Format currency in Vietnamese Dong
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount) {
    const { THOUSAND_SEPARATOR, SYMBOL } = CONFIG.APP.CURRENCY;
    
    // Convert to number if string
    const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    
    // Format with thousand separator
    const formatted = Math.round(numAmount)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, THOUSAND_SEPARATOR);
    
    return `${formatted}${SYMBOL}`;
}

/**
 * Format date time
 * @param {string|Date} dateTime - Date to format
 * @param {boolean} includeTime - Include time in format
 * @returns {string} Formatted date string
 */
function formatDateTime(dateTime, includeTime = true) {
    const date = typeof dateTime === 'string' ? new Date(dateTime) : dateTime;
    
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    if (!includeTime) {
        return `${day}/${month}/${year}`;
    }
    
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Type: 'success', 'error', 'warning', 'info'
 * @param {number} duration - Duration in milliseconds (default 3000)
 */
function showToast(message, type = 'info', duration = 3000) {
    // Create toast container if doesn't exist
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div style="flex: 1;">
            <div style="font-weight: 500;">${message}</div>
        </div>
    `;
    
    // Add to container
    container.appendChild(toast);
    
    // Remove after duration
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            container.removeChild(toast);
            // Remove container if empty
            if (container.children.length === 0) {
                document.body.removeChild(container);
            }
        }, 300);
    }, duration);
}

/**
 * Show loading overlay
 * @param {string} message - Loading message
 */
function showLoading(message = 'Đang tải...') {
    // Remove existing loading if any
    hideLoading();
    
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.id = 'global-loading';
    loadingOverlay.innerHTML = `
        <div class="loading"></div>
        <div style="color: var(--color-text-secondary); font-weight: 500;">${message}</div>
    `;
    
    document.body.appendChild(loadingOverlay);
    document.body.style.overflow = 'hidden';
}

/**
 * Hide loading overlay
 */
function hideLoading() {
    const loadingOverlay = document.getElementById('global-loading');
    if (loadingOverlay) {
        loadingOverlay.remove();
        document.body.style.overflow = '';
    }
}

/**
 * Show modal dialog
 * @param {Object} options - Modal options
 * @param {string} options.title - Modal title
 * @param {string} options.content - Modal content (HTML)
 * @param {Array} options.buttons - Array of button configs
 * @returns {Promise} Promise that resolves with button value
 */
function showModal({ title, content, buttons = [] }) {
    return new Promise((resolve) => {
        // Create backdrop
        const backdrop = document.createElement('div');
        backdrop.className = 'modal-backdrop';
        backdrop.id = 'global-modal';
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'modal';
        
        // Modal header
        const header = document.createElement('div');
        header.className = 'modal-header';
        header.innerHTML = `<h3 class="modal-title">${title}</h3>`;
        
        // Modal body
        const body = document.createElement('div');
        body.className = 'modal-body';
        body.innerHTML = content;
        
        // Modal footer
        const footer = document.createElement('div');
        footer.className = 'modal-footer';
        
        // Create buttons
        buttons.forEach(btn => {
            const button = document.createElement('button');
            button.className = `btn ${btn.className || 'btn-secondary'}`;
            button.textContent = btn.text;
            button.onclick = () => {
                closeModal();
                resolve(btn.value);
            };
            footer.appendChild(button);
        });
        
        // Assemble modal
        modal.appendChild(header);
        modal.appendChild(body);
        if (buttons.length > 0) {
            modal.appendChild(footer);
        }
        backdrop.appendChild(modal);
        
        // Add to document
        document.body.appendChild(backdrop);
        
        // Close on backdrop click
        backdrop.onclick = (e) => {
            if (e.target === backdrop) {
                closeModal();
                resolve(null);
            }
        };
        
        function closeModal() {
            backdrop.remove();
        }
    });
}

/**
 * Confirm dialog
 * @param {string} message - Confirmation message
 * @param {string} title - Dialog title
 * @returns {Promise<boolean>} True if confirmed, false otherwise
 */
async function confirm(message, title = 'Xác nhận') {
    const result = await showModal({
        title,
        content: `<p>${message}</p>`,
        buttons: [
            { text: 'Hủy', className: 'btn-secondary', value: false },
            { text: 'Xác nhận', className: 'btn-primary', value: true }
        ]
    });
    return result === true;
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number (Vietnamese format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid
 */
function isValidPhone(phone) {
    const phoneRegex = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
function truncateText(text, maxLength) {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Safe JSON parse
 * @param {string} jsonString - JSON string to parse
 * @param {*} defaultValue - Default value if parse fails
 * @returns {*} Parsed object or default value
 */
function safeJSONParse(jsonString, defaultValue = null) {
    try {
        return JSON.parse(jsonString);
    } catch (e) {
        return defaultValue;
    }
}

/**
 * Get status badge info
 * @param {string} status - Status key
 * @param {string} type - Type: 'order' or 'item'
 * @returns {Object} Badge info with text and color
 */
function getStatusBadge(status, type = 'order') {
    const statusMap = type === 'order' 
        ? CONFIG.APP.ORDER_STATUS 
        : CONFIG.APP.ITEM_STATUS;
    
    return statusMap[status] || { text: status, color: '#6B7280' };
}

/**
 * Scroll to element smoothly
 * @param {string|Element} element - Element or selector
 * @param {number} offset - Offset from top
 */
function scrollToElement(element, offset = 0) {
    const el = typeof element === 'string' 
        ? document.querySelector(element) 
        : element;
    
    if (el) {
        const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
}

/**
 * Check if element is in viewport
 * @param {Element} element - Element to check
 * @returns {boolean} True if in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

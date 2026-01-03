/**
 * Order Status Page JavaScript
 * Handles order display and auto-refresh
 */

// State
let autoRefreshInterval = null;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initOrderStatusPage();
});

// Clean up on page unload
window.addEventListener('beforeunload', () => {
    if (autoRefreshInterval) {
        stopOrderStatusRefresh(autoRefreshInterval);
    }
});

/**
 * Initialize order status page
 */
async function initOrderStatusPage() {
    // Check table number
    const tableNumber = getTableNumber();
    if (tableNumber) {
        document.getElementById('tableInfo').textContent = `Bàn số ${tableNumber}`;
    } else {
        document.getElementById('tableInfo').textContent = 'Chưa có thông tin bàn';
    }

    // Preserve table number in navigation
    if (tableNumber) {
        updateNavigationLinks(tableNumber);
    }

    // Start auto-refresh
    autoRefreshInterval = startOrderStatusRefresh(loadOrders);
}

/**
 * Update navigation links with table number
 */
function updateNavigationLinks(tableNumber) {
    const navLinks = document.querySelectorAll('.bottom-nav a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.includes('?')) {
            link.setAttribute('href', `${href}?ban=${tableNumber}`);
        }
    });
}

/**
 * Load orders
 */
async function loadOrders() {
    const tableNumber = getTableNumber();
    if (!tableNumber) {
        showEmptyState('Không tìm thấy thông tin bàn', 'activeOrders');
        showEmptyState('Không tìm thấy thông tin bàn', 'orderHistory');
        return;
    }

    try {
        // Get all orders for this table
        const allOrders = await getTableOrders();

        if (allOrders.length === 0) {
            showEmptyState('Bạn chưa có đơn hàng nào', 'activeOrders');
            document.getElementById('orderHistory').innerHTML = '';
            return;
        }

        // Separate active and completed orders
        const activeOrders = [];
        const historyOrders = [];
        const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

        allOrders.forEach(order => {
            const orderDate = new Date(order.created_at);
            
            if (order.status === 'CANCELLED') {
                // Don't show cancelled orders
                return;
            }
            
            if (order.status === 'DONE') {
                // Show done orders only if within 30 minutes
                if (orderDate > thirtyMinutesAgo) {
                    historyOrders.push(order);
                }
            } else {
                // Show all non-done, non-cancelled orders as active
                activeOrders.push(order);
            }
        });

        // Render active orders
        if (activeOrders.length === 0) {
            showEmptyState('Không có đơn hàng đang hoạt động', 'activeOrders');
        } else {
            renderOrders(activeOrders, 'activeOrders');
        }

        // Render order history
        if (historyOrders.length === 0) {
            document.getElementById('orderHistory').innerHTML = `
                <p class="text-center text-secondary">Chưa có đơn hàng hoàn thành</p>
            `;
        } else {
            renderOrders(historyOrders, 'orderHistory');
        }

    } catch (error) {
        console.error('Load orders error:', error);
        showEmptyState('Không thể tải đơn hàng', 'activeOrders');
    }
}

/**
 * Render orders
 */
function renderOrders(orders, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    orders.forEach(order => {
        const orderCard = createOrderCard(order);
        container.appendChild(orderCard);
    });
}

/**
 * Create order card element
 */
function createOrderCard(order) {
    const div = document.createElement('div');
    div.className = 'order-card';

    const statusBadge = getStatusBadge(order.status, 'order');
    const formattedOrder = formatOrderForDisplay(order);

    // Calculate total
    const total = order.items ? order.items.reduce((sum, item) => 
        sum + (parseFloat(item.price) * parseInt(item.quantity)), 0
    ) : 0;

    // Render order items
    const itemsHtml = order.items ? order.items.map(item => {
        const itemStatusBadge = getStatusBadge(item.status, 'item');
        return `
            <div class="order-item">
                <div class="order-item-info">
                    <div class="order-item-name">${item.name || item.menu_item_name || 'Món ăn'}</div>
                    <div class="order-item-quantity">Số lượng: ${item.quantity} x ${formatCurrency(item.price)}</div>
                </div>
                <div class="order-item-status">
                    <span class="item-status-badge" style="background-color: ${itemStatusBadge.color}">
                        ${itemStatusBadge.text}
                    </span>
                </div>
            </div>
        `;
    }).join('') : '';

    div.innerHTML = `
        <div class="order-header">
            <div class="order-info">
                <div class="order-id">Đơn hàng #${order.id}</div>
                <div class="order-time">${formattedOrder.formatted_date}</div>
            </div>
            <span class="order-status-badge" style="background-color: ${statusBadge.color}">
                ${statusBadge.text}
            </span>
        </div>
        <div class="order-body">
            <div class="order-items-list">
                ${itemsHtml}
            </div>
        </div>
        <div class="order-footer">
            ${order.note ? `<div class="order-note">📝 Ghi chú: ${order.note}</div>` : ''}
            <div class="order-total">
                <span class="order-total-label">Tổng cộng:</span>
                <span class="order-total-amount">${formatCurrency(total)}</span>
            </div>
        </div>
    `;

    return div;
}

/**
 * Show empty state
 */
function showEmptyState(message, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = `
        <div class="empty-orders">
            <div class="empty-orders-icon">📋</div>
            <h3 class="empty-orders-title">${message}</h3>
            <p class="empty-orders-description">Đơn hàng của bạn sẽ hiển thị ở đây</p>
            <a href="menu.html${getTableNumber() ? '?ban=' + getTableNumber() : ''}" class="btn btn-primary">
                Xem Menu
            </a>
        </div>
    `;
}

/**
 * Manual refresh orders
 */
async function refreshOrders() {
    // Show loading briefly
    const btn = event.target.closest('button');
    if (btn) {
        btn.style.animation = 'spin 0.5s linear';
        setTimeout(() => {
            btn.style.animation = '';
        }, 500);
    }
    
    await loadOrders();
    showToast('Đã làm mới đơn hàng', 'success', 2000);
}

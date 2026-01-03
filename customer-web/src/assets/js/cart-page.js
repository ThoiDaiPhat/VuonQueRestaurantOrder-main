/**
 * Cart Page JavaScript
 * Handles cart display and checkout
 */

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initCartPage();
    
    // Listen for cart changes
    window.addEventListener('cartChanged', () => {
        renderCart();
    });
});

/**
 * Initialize cart page
 */
function initCartPage() {
    // Preserve table number in navigation
    const tableNumber = getTableNumber();
    if (tableNumber) {
        updateNavigationLinks(tableNumber);
    }

    // Render cart
    renderCart();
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
 * Render cart items and summary
 */
function renderCart() {
    const cartItems = cartManager.getCart();
    const cartItemsContainer = document.getElementById('cartItems');
    const orderSummary = document.getElementById('orderSummary');

    if (cartItems.length === 0) {
        // Show empty state
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h2 class="empty-cart-title">Giỏ hàng trống</h2>
                <p class="empty-cart-description">Bạn chưa chọn món ăn nào. Hãy xem menu và thêm món vào giỏ hàng nhé!</p>
                <a href="menu.html${getTableNumber() ? '?ban=' + getTableNumber() : ''}" class="btn btn-primary">
                    Xem Menu
                </a>
            </div>
        `;
        orderSummary.classList.add('hidden');
        return;
    }

    // Render cart items
    cartItemsContainer.innerHTML = '';
    cartItems.forEach(item => {
        const cartItem = createCartItemElement(item);
        cartItemsContainer.appendChild(cartItem);
    });

    // Show and update summary
    orderSummary.classList.remove('hidden');
    updateSummary();
}

/**
 * Create cart item element
 */
function createCartItemElement(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';

    const imageUrl = item.image_url || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Crect fill="%23f3f4f6" width="80" height="80"/%3E%3Ctext fill="%239ca3af" font-family="sans-serif" font-size="12" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3E🍽️%3C/text%3E%3C/svg%3E';

    const totalPrice = item.price * item.quantity;

    div.innerHTML = `
        <img src="${imageUrl}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-info">
            <h3 class="cart-item-name">${item.name}</h3>
            <p class="cart-item-price">${formatCurrency(item.price)} x ${item.quantity}</p>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateItemQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <span class="cart-item-total">${formatCurrency(totalPrice)}</span>
            </div>
            <button class="remove-btn" onclick="removeItem(${item.id})">🗑️ Xóa</button>
        </div>
    `;

    return div;
}

/**
 * Update item quantity
 */
function updateItemQuantity(itemId, newQuantity) {
    if (newQuantity <= 0) {
        removeItem(itemId);
    } else {
        cartManager.updateQuantity(itemId, newQuantity);
    }
}

/**
 * Remove item from cart
 */
async function removeItem(itemId) {
    const confirmed = await confirm('Bạn có chắc muốn xóa món này khỏi giỏ hàng?', 'Xác nhận xóa');
    if (confirmed) {
        cartManager.removeFromCart(itemId);
    }
}

/**
 * Update order summary
 */
function updateSummary() {
    const totals = cartManager.calculateTotal();

    document.getElementById('subtotalAmount').textContent = formatCurrency(totals.subtotal);
    document.getElementById('totalAmount').textContent = formatCurrency(totals.total);
}

/**
 * Handle checkout
 */
async function handleCheckout() {
    // Get order note
    const orderNote = document.getElementById('orderNote').value.trim();

    // Confirm order
    const itemCount = cartManager.getItemCount();
    const total = cartManager.calculateTotal().total;
    const confirmMessage = `Xác nhận đặt ${itemCount} món với tổng tiền ${formatCurrency(total)}?`;

    const confirmed = await confirm(confirmMessage, 'Xác nhận đặt món');
    if (!confirmed) {
        return;
    }

    // Place order (no customer name needed)
    const order = await placeOrder('', orderNote);

    if (order) {
        // Redirect to order status page
        const tableNumber = getTableNumber();
        const redirectUrl = tableNumber 
            ? `order-status.html?ban=${tableNumber}` 
            : 'order-status.html';
        
        window.location.href = redirectUrl;
    }
}

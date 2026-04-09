function addToCart(productName, productPrice) {
    const cartItems = document.getElementById('cart-items');
    const cartItem = document.createElement('li');
    cartItem.textContent = `${productName} - R$${productPrice.toFixed(2)}`;
    cartItems.appendChild(cartItem);
    updateTotal(productPrice);
}

function updateTotal(price) {
    const totalElement = document.getElementById('total');
    let currentTotal = parseFloat(totalElement.textContent.replace('Total: R$', '')) || 0;
    currentTotal += price;
    totalElement.textContent = `Total: R$${currentTotal.toFixed(2)}`;
}

function clearCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    const totalElement = document.getElementById('total');
    totalElement.textContent = 'Total: R$0.00';
}
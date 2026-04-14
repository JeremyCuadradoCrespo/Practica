export const renderProducts = (products, onAddToCartCallback) => {
    const productsList = document.getElementById('products-list');
    productsList.innerHTML = '';

    products.forEach(product => {
        const productEl = document.createElement('div');
        productEl.className = 'product-card';
        
        productEl.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
        `;

        const btn = document.createElement('button');
        btn.textContent = 'Añadir al carrito';
        btn.addEventListener('click', () => onAddToCartCallback(product));
        
        productEl.appendChild(btn);
        productsList.appendChild(productEl);
    });
};

export const renderCart = (cartItems, total, count, onRemoveCallback) => {
    const cartContainer = document.getElementById('cart-items');
    document.getElementById('cart-count').textContent = count;
    document.getElementById('total-price').textContent = total.toFixed(2);

    cartContainer.innerHTML = '';

    if (cartItems.length === 0) {
        cartContainer.innerHTML = '<p>El carrito está vacío.</p>';
        return;
    }

    cartItems.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        
        itemEl.innerHTML = `
            <div>
                <strong>${item.name}</strong> <br>
                <small>$${item.price.toFixed(2)} x ${item.quantity}</small>
            </div>
        `;

        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        removeBtn.textContent = 'X';
        removeBtn.addEventListener('click', () => onRemoveCallback(item.id));

        itemEl.appendChild(removeBtn);
        cartContainer.appendChild(itemEl);
    });
};

// ... código anterior de ui.js ...

// --- Nuevas funciones para la Pasarela de Pago ---

export const toggleModal = (show) => {
    const modal = document.getElementById('payment-modal');
    if (show) modal.classList.remove('hidden');
    else modal.classList.add('hidden');
};

export const updateModalTotal = (total) => {
    document.getElementById('modal-total').textContent = total.toFixed(2);
};

export const setPaymentState = (state) => {
    const formContainer = document.getElementById('payment-form-container');
    const processing = document.getElementById('payment-processing');
    const success = document.getElementById('payment-success');

    // Ocultar todos primero
    formContainer.classList.add('hidden');
    processing.classList.add('hidden');
    success.classList.add('hidden');

    // Mostrar el estado solicitado
    if (state === 'form') formContainer.classList.remove('hidden');
    else if (state === 'processing') processing.classList.remove('hidden');
    else if (state === 'success') success.classList.remove('hidden');
};

export const resetPaymentForm = () => {
    document.getElementById('payment-form').reset();
    setPaymentState('form'); // Volver al estado inicial
};
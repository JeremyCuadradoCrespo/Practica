import { getProducts } from './products.js';
import { addProductToCart, removeProductFromCart, getCartItems, getCartTotal, getCartCount, clearCart } from './cart.js';
import { renderProducts, renderCart, toggleModal, updateModalTotal, setPaymentState, resetPaymentForm } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    const products = getProducts();
    renderProducts(products, handleAddToCart);
    
    // Botón para abrir la pasarela
    document.getElementById('checkout-btn').addEventListener('click', handleOpenCheckout);
    
    // Eventos del Modal
    document.getElementById('close-modal').addEventListener('click', () => toggleModal(false));
    document.getElementById('close-success-btn').addEventListener('click', handleCloseSuccess);
    
    // Interceptar el envío del formulario de pago
    document.getElementById('payment-form').addEventListener('submit', handlePaymentSubmit);
});

const handleAddToCart = (product) => {
    addProductToCart(product);
    updateUI();
};

const handleRemoveFromCart = (productId) => {
    removeProductFromCart(productId);
    updateUI();
};

// --- Lógica de la Pasarela de Pago ---

const handleOpenCheckout = () => {
    if (getCartItems().length === 0) {
        alert("Tu carrito está vacío. ¡Añade algunos productos primero!");
        return;
    }
    resetPaymentForm();
    updateModalTotal(getCartTotal());
    toggleModal(true);
};

const handlePaymentSubmit = (e) => {
    // Evita que la página se recargue (comportamiento por defecto de HTML)
    e.preventDefault(); 

    // 1. Cambiar UI a estado de "Procesando"
    setPaymentState('processing');

    // 2. Simular una llamada a una API real (ej. Stripe) que tarda 2 segundos
    setTimeout(() => {
        // 3. Pago aprobado: Cambiar UI a "Éxito", vaciar carrito y actualizar tienda
        setPaymentState('success');
        clearCart();
        updateUI();
    }, 2000); // 2000 milisegundos = 2 segundos
};

const handleCloseSuccess = () => {
    toggleModal(false);
};

const updateUI = () => {
    renderCart(getCartItems(), getCartTotal(), getCartCount(), handleRemoveFromCart);
};
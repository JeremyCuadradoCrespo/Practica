let cartItems = [];

export const getCartItems = () => cartItems;

export const addProductToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({ ...product, quantity: 1 });
    }
};

export const removeProductFromCart = (productId) => {
    cartItems = cartItems.filter(item => item.id !== productId);
};

export const clearCart = () => {
    cartItems = [];
};

export const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
};
// resources/js/utils/cartUtils.js

export const getCartItems = () => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
};

export const addToCart = (item) => {
    const cart = getCartItems();

    // Check if item already exists with same product_id and size
    const existingItemIndex = cart.findIndex(
        cartItem => cartItem.product_id === item.product_id && cartItem.size === item.size
    );

    if (existingItemIndex > -1) {
        // Update quantity if item exists
        cart[existingItemIndex].quantity += item.quantity;
    } else {
        // Add new item if it doesn't exist
        cart.push(item);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
};

export const removeFromCart = (product_id, size) => {
    const cart = getCartItems();
    const updatedCart = cart.filter(
        item => !(item.product_id === product_id && item.size === size)
    );
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    return updatedCart;
};

export const updateCartItemQuantity = (product_id, size, quantity) => {
    const cart = getCartItems();
    const updatedCart = cart.map(item => {
        if (item.product_id === product_id && item.size === size) {
            return { ...item, quantity };
        }
        return item;
    });
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    return updatedCart;
};

export const clearCart = () => {
    localStorage.removeItem('cart');
    return [];
};

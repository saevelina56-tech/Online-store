import React, { createContext, useState, useContext, useEffect, Children } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
};

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([])

    const addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            setCart(cart.map(item =>
            item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ))
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    }

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.id !== productId));
    };

    const increaseQuantity = (productId) => {
    setCart(cart.map(item =>
        item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
    };

    const decreaseQuantity = (productId) => {
        const item = cart.find(item => item.id === productId);
        if (item.quantity === 1) {
        removeFromCart(productId);
        } else {
        setCart(cart.map(item =>
            item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ));
        }
    };

    const clearCart = () => {
        setCart([]);
    };

    const getTotal = () => {
        return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    };

    const getTotalItems = () => {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    };

    const value = {
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        getTotal,
        getTotalItems
    };

    return (
        <CartContext.Provider value={value}>
        {children}
        </CartContext.Provider>
    );

}
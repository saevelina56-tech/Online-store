import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navigation from './components/Navigation';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import { CartProvider } from './components/CartContext';

function App() {
  return (
    <CartProvider>
    <h1>Магазин электроники</h1>
      <div>
        <Navigation />
        <div>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </div>
    </CartProvider>
  );
}
export default App

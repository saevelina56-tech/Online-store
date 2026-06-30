import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';

const Cart = () => {
  const { 
    cart, 
    removeFromCart, 
    increaseQuantity, 
    decreaseQuantity, 
    clearCart, 
    getTotal,
    getTotalItems
  } = useCart();

  if (cart.length === 0) {
    return ( 
        <section>
            <h2>Корзина пуста</h2>
            <Link to="/" className="back-to-shop">
                Перейти к покупкам
            </Link>
        </section>
    )
  } else {
    return (
        <section>
            <h2>Корзина</h2>
            <span>Всего товаров: {getTotalItems()}</span>
            <div>
                <div className='cart-items'>
                    {cart.map(item => (
                        <div key={item.id} className='cart-item'>
                            <span>{item.name}</span>
                            <span>{item.manufacturer}</span>
                            <div className='cart-item-controls'>
                                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => increaseQuantity(item.id)}>+</button>
                            </div>
                            <span>{(item.price * item.quantity)} руб.</span>
                            <button className='remove-btn' onClick={() => removeFromCart(item.id)}>Удалить</button>
                        </div>
                        
                    ))}
                </div>
                <div>
                    <span><strong>Итого: </strong>{getTotal()} руб.</span>
                    <button className='clear-btn' onClick={clearCart}>Очистить</button>
                </div>
            </div>
        </section>
    )
  }
}

export default Cart;
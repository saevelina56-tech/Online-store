import React, { useState } from 'react';
import { useCart } from './CartContext';

const PRODUCTS = [
  { 
    id: 1, 
    name: 'iPhone 15 Pro', 
    price: 99900, 
    manufacturer: 'Apple',
    image: 'https://picsum.photos/seed/iphone/300/300',
    description: 'Новейший смартфон с титановым корпусом'
  },
  { 
    id: 2, 
    name: 'Samsung Galaxy S24', 
    price: 89900, 
    manufacturer: 'Samsung',
    image: 'https://picsum.photos/seed/samsung/300/300',
    description: 'Мощный флагман с искусственным интеллектом'
  },
  { 
    id: 3, 
    name: 'Sony WH-1000XM5', 
    price: 29900, 
    manufacturer: 'Sony',
    image: 'https://picsum.photos/seed/sony/300/300',
    description: 'Лучшие наушники с шумоподавлением'
  },
  { 
    id: 4, 
    name: 'MacBook Pro 14', 
    price: 199900, 
    manufacturer: 'Apple',
    image: 'https://picsum.photos/seed/macbook/300/300',
    description: 'Профессиональный ноутбук с чипом M3'
  },
  { 
    id: 5, 
    name: 'Dell XPS 13', 
    price: 129900, 
    manufacturer: 'Dell',
    image: 'https://picsum.photos/seed/dell/300/300',
    description: 'Ультрабук с безрамочным дисплеем'
  },
  { 
    id: 6, 
    name: 'iPad Air', 
    price: 59900, 
    manufacturer: 'Apple',
    image: 'https://picsum.photos/seed/ipad/300/300',
    description: 'Мощный планшет для творчества и работы'
  },
  { 
    id: 7, 
    name: 'Xiaomi Mi Band 8', 
    price: 4990, 
    manufacturer: 'Xiaomi',
    image: 'https://picsum.photos/seed/xiaomi/300/300',
    description: 'Умные часы с мониторингом здоровья'
  },
  { 
    id: 8, 
    name: 'PlayStation 5', 
    price: 54900, 
    manufacturer: 'Sony',
    image: 'https://picsum.photos/seed/playstation/300/300',
    description: 'Игровая консоль нового поколения'
  },
  { 
    id: 9, 
    name: 'Canon EOS R5', 
    price: 159900, 
    manufacturer: 'Canon',
    image: 'https://picsum.photos/seed/canon/300/300',
    description: 'Профессиональная беззеркальная камера'
  },
  { 
    id: 10, 
    name: 'LG OLED TV 55"', 
    price: 89900, 
    manufacturer: 'LG',
    image: 'https://picsum.photos/seed/lg/300/300',
    description: 'Телевизор с OLED-экраном 4K'
  }
];

const ProductList = () => {
  const { addToCart } = useCart();
  const [addedProductId, setAddedProductId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedProductId(product.id);
  };

  const filteredProducts = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.manufacturer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <section className="products-section">
      <div className="section-header">
        <h2>Наши товары</h2>
        <div className="filters">
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="name">По названию</option>
            <option value="price">По цене (возр.)</option>
            <option value="price-desc">По цене (убыв.)</option>
          </select>
        </div>
      </div>

      {sortedProducts.length === 0 ? (
        <div>
          <p>Товары не найдены</p>
        </div>
      ) : (
        <div>
          {sortedProducts.map(product => (
            <div key={product.id} className="product-card">
              <h3>{product.name}</h3>
              <img 
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <p className="manufacturer">Производитель: {product.manufacturer}</p>
              <p className="description">{product.description}</p>
              <p className="price">{product.price.toLocaleString()} ₽</p>
              <button
                onClick={() => handleAddToCart(product)}
                className={addedProductId === product.id ? 'btn-added' : ''}
              >
                {addedProductId === product.id ? 'Добавлено' : 'В корзину'}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductList;
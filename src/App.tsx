import React, { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import CartItem from './components/CartItem';
import PaymentModal from './components/PaymentModal';
import { Product, CartItem as CartItemType, Sale } from './types';
import { products } from './data/products';
import './App.css';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [sales, setSales] = useState<Sale[]>([]);
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentSale, setCurrentSale] = useState<Sale | null>(null);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.barcode?.includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  const addToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.product.price }
            : item
        );
      } else {
        return [...prevItems, {
          product,
          quantity: 1,
          subtotal: product.price
        }];
      }
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.product.id === productId
          ? { ...item, quantity, subtotal: quantity * item.product.price }
          : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const handleCompleteSale = (sale: Sale) => {
    setSales(prevSales => [sale, ...prevSales]);
    setCurrentSale(sale);
    setShowReceipt(true);
    clearCart();
  };

  const printReceipt = () => {
    if (currentSale) {
      const receiptContent = `
        === RECEIPT ===
        Date: ${currentSale.timestamp.toLocaleString()}
        Sale ID: ${currentSale.id}
        
        Items:
        ${currentSale.items.map(item => 
          `${item.product.name} x${item.quantity} - ₹${item.subtotal}`
        ).join('\n')}
        
        Subtotal: ₹${currentSale.total}
        Tax: ₹${currentSale.tax}
        Discount: ₹${currentSale.discount}
        Total: ₹${currentSale.finalTotal}
        
        Payment: ${currentSale.paymentMethod.toUpperCase()}
        ${currentSale.customerName ? `Customer: ${currentSale.customerName}` : ''}
        ${currentSale.customerPhone ? `Phone: ${currentSale.customerPhone}` : ''}
        
        Thank you for your purchase!
      `;
      
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head><title>Receipt</title></head>
            <body style="font-family: monospace; white-space: pre;">${receiptContent}</body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛒 POS System</h1>
        <div className="header-controls">
          <button className="receipt-btn" onClick={() => setShowReceipt(true)}>
            📋 Receipts
          </button>
        </div>
      </header>

      <div className="main-container">
        {/* Left Panel - Products */}
        <div className="products-panel">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search products or scan barcode..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="category-filter">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>

        {/* Right Panel - Cart */}
        <div className="cart-panel">
          <div className="cart-header">
            <h2>🛒 Cart</h2>
            <button className="clear-cart-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>

          <div className="cart-items">
            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <p>Cart is empty</p>
                <p>Add products to get started</p>
              </div>
            ) : (
              cartItems.map(item => (
                <CartItem
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemoveItem={removeItem}
                />
              ))
            )}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (5%):</span>
              <span>₹{(total * 0.05).toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>₹{(total * 1.05).toFixed(2)}</span>
            </div>
          </div>

          <button
            className="checkout-btn"
            onClick={() => setIsPaymentModalOpen(true)}
            disabled={cartItems.length === 0}
          >
            💳 Checkout
          </button>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onComplete={handleCompleteSale}
        total={total}
        items={cartItems}
      />

      {/* Receipt Modal */}
      {showReceipt && (
        <div className="modal-overlay">
          <div className="receipt-modal">
            <div className="modal-header">
              <h2>Receipt</h2>
              <button className="close-btn" onClick={() => setShowReceipt(false)}>×</button>
            </div>
            <div className="modal-content">
              {currentSale && (
                <div className="receipt-content">
                  <h3>Sale #{currentSale.id}</h3>
                  <p>Date: {currentSale.timestamp.toLocaleString()}</p>
                  <p>Payment: {currentSale.paymentMethod.toUpperCase()}</p>
                  {currentSale.customerName && <p>Customer: {currentSale.customerName}</p>}
                  {currentSale.customerPhone && <p>Phone: {currentSale.customerPhone}</p>}
                  
                  <div className="receipt-items">
                    {currentSale.items.map(item => (
                      <div key={item.product.id} className="receipt-item">
                        <span>{item.product.name} x{item.quantity}</span>
                        <span>₹{item.subtotal}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="receipt-total">
                    <div>Subtotal: ₹{currentSale.total}</div>
                    <div>Tax: ₹{currentSale.tax}</div>
                    <div>Discount: ₹{currentSale.discount}</div>
                    <div><strong>Total: ₹{currentSale.finalTotal}</strong></div>
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="print-btn" onClick={printReceipt}>
                🖨️ Print Receipt
              </button>
              <button className="close-btn" onClick={() => setShowReceipt(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
<div>
  <h1>  npm start</h1>
</div>
export default App;


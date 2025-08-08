import React, { useState } from 'react';
import { Sale } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (sale: Sale) => void;
  total: number;
  items: any[];
}

const PaymentModal: React.FC<PaymentModalProps> = ({ 
  isOpen, 
  onClose, 
  onComplete, 
  total, 
  items 
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'upi'>('cash');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [discount, setDiscount] = useState(0);
  const [cashReceived, setCashReceived] = useState(0);

  const tax = total * 0.05; // 5% tax
  const finalTotal = total + tax - discount;
  const change = cashReceived - finalTotal;

  const handleComplete = () => {
    const sale: Sale = {
      id: Date.now().toString(),
      items: items,
      total: total,
      tax: tax,
      discount: discount,
      finalTotal: finalTotal,
      paymentMethod: paymentMethod,
      customerName: customerName || undefined,
      customerPhone: customerPhone || undefined,
      timestamp: new Date()
    };
    
    onComplete(sale);
    onClose();
    // Reset form
    setPaymentMethod('cash');
    setCustomerName('');
    setCustomerPhone('');
    setDiscount(0);
    setCashReceived(0);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="payment-modal">
        <div className="modal-header">
          <h2>Payment</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-content">
          <div className="payment-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (5%):</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Discount:</span>
              <input 
                type="number" 
                value={discount} 
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="discount-input"
                min="0"
                max={total}
              />
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>₹{finalTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="payment-methods">
            <h3>Payment Method</h3>
            <div className="method-buttons">
              <button 
                className={`method-btn ${paymentMethod === 'cash' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('cash')}
              >
                💰 Cash
              </button>
              <button 
                className={`method-btn ${paymentMethod === 'card' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('card')}
              >
                💳 Card
              </button>
              <button 
                className={`method-btn ${paymentMethod === 'upi' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('upi')}
              >
                📱 UPI
              </button>
            </div>
          </div>

          {paymentMethod === 'cash' && (
            <div className="cash-payment">
              <div className="input-group">
                <label>Cash Received:</label>
                <input 
                  type="number" 
                  value={cashReceived} 
                  onChange={(e) => setCashReceived(Number(e.target.value))}
                  min={finalTotal}
                />
              </div>
              {cashReceived > 0 && (
                <div className="change-display">
                  Change: ₹{change.toFixed(2)}
                </div>
              )}
            </div>
          )}

          <div className="customer-info">
            <h3>Customer Information (Optional)</h3>
            <div className="input-group">
              <label>Name:</label>
              <input 
                type="text" 
                value={customerName} 
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Customer name"
              />
            </div>
            <div className="input-group">
              <label>Phone:</label>
              <input 
                type="tel" 
                value={customerPhone} 
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Phone number"
              />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button 
            className="complete-btn"
            onClick={handleComplete}
            disabled={paymentMethod === 'cash' && cashReceived < finalTotal}
          >
            Complete Sale
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;


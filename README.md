# 🛒 Modern POS System

A complete Point of Sale (POS) system built with React and TypeScript, featuring a modern UI and comprehensive functionality.

## ✨ Features

### 🛍️ **Product Management**
- Product catalog with categories
- Search products by name or barcode
- Real-time stock tracking
- Product images and details

### 🛒 **Shopping Cart**
- Add/remove items
- Quantity controls
- Real-time price calculation
- Cart summary with tax

### 💳 **Payment Processing**
- Multiple payment methods (Cash, Card, UPI)
- Discount application
- Tax calculation (5%)
- Change calculation for cash payments
- Customer information collection

### 📋 **Receipt System**
- Digital receipts
- Print functionality
- Sale history tracking
- Detailed transaction records

### 📱 **Responsive Design**
- Works on desktop, tablet, and mobile
- Touch-friendly interface
- Modern UI with smooth animations

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd pos-system-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
pos-system-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ProductCard.tsx
│   │   ├── CartItem.tsx
│   │   └── PaymentModal.tsx
│   ├── data/
│   │   └── products.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.tsx
│   └── index.css
├── package.json
├── tsconfig.json
└── README.md
```

## 🎯 How to Use

### 1. **Adding Products to Cart**
- Browse products by category
- Search for specific products
- Click "Add to Cart" on any product
- Products automatically appear in the cart

### 2. **Managing Cart**
- Adjust quantities using +/- buttons
- Remove items with the trash icon
- View real-time totals
- Clear entire cart if needed

### 3. **Checkout Process**
- Click "Checkout" when ready
- Choose payment method (Cash/Card/UPI)
- Apply discounts if needed
- Enter customer information (optional)
- Complete the sale

### 4. **Receipts**
- View digital receipts
- Print receipts for customers
- Access sale history
- Track all transactions

## 🛠️ Customization

### Adding New Products
Edit `src/data/products.ts`:
```typescript
{
  id: 'unique-id',
  name: 'Product Name',
  price: 100,
  category: 'Category',
  stock: 50,
  barcode: '1234567890'
}
```

### Modifying Categories
Categories are automatically generated from product data in `src/data/products.ts`.

### Changing Tax Rate
Modify the tax calculation in `src/components/PaymentModal.tsx`:
```typescript
const tax = total * 0.05; // Change 0.05 to your desired rate
```

## 🎨 Styling

The system uses modern CSS with:
- Flexbox and Grid layouts
- Smooth transitions and animations
- Responsive design
- Custom color scheme
- Hover effects

## 📱 Responsive Features

- **Desktop**: Full two-panel layout
- **Tablet**: Optimized touch interface
- **Mobile**: Single-column layout with touch-friendly buttons

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Push to GitHub
2. Connect to Netlify
3. Deploy automatically

### Deploy to Vercel
1. Install Vercel CLI
2. Run `vercel`
3. Follow prompts

## 📊 Sample Data

The system comes with 10 sample products across different categories:
- Beverages (Coca Cola)
- Snacks (Lays)
- Chocolates (Cadbury)
- Bakery (Bread)
- Dairy (Milk, Eggs)
- Grains (Rice)
- Vegetables (Tomato)
- Fruits (Apple)
- Meat (Chicken)

## 🔮 Future Enhancements

- [ ] Barcode scanner integration
- [ ] Inventory management
- [ ] Sales reports and analytics
- [ ] User authentication
- [ ] Multi-store support
- [ ] Offline functionality
- [ ] Receipt customization
- [ ] Payment gateway integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React + TypeScript**

"# pos-system-react" 

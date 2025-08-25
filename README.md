# 🌱 Houseplants Store

A modern React web application for browsing and purchasing beautiful houseplants. Built with Redux for state management and responsive design.

## Features

### 🏠 Landing Page
- Beautiful background image with company branding
- Company information and description
- "Get Started" button linking to product catalog

### 🌿 Product Listing Page
- 6 unique houseplants with high-quality images
- Plants organized into 3 categories: Tropical, Succulent, and Flowering
- Individual product cards with names and prices
- "Add to Cart" functionality with button state management

### 🛒 Shopping Cart
- Real-time cart total and item count
- Individual item management (increase/decrease quantity)
- Remove items functionality
- Total cost calculation
- "Continue Shopping" and "Checkout" (Coming Soon) buttons

### 🧭 Navigation
- Persistent header with navigation links
- Shopping cart icon with item count badge
- Responsive design for all screen sizes

## Tech Stack

- **React 18** - UI framework
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with responsive design
- **Unsplash API** - High-quality plant images

## Getting Started

### Prerequisites
- Node.js (14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header with cart icon
│   └── Header.css          # Header component styles
├── pages/
│   ├── LandingPage.jsx     # Home page component
│   ├── LandingPage.css     # Landing page styles
│   ├── ProductListing.jsx  # Product catalog component
│   ├── ProductListing.css  # Product listing styles
│   ├── ShoppingCart.jsx    # Shopping cart component
│   └── ShoppingCart.css    # Shopping cart styles
├── store/
│   ├── index.js            # Redux store configuration
│   ├── cartSlice.js        # Cart state management
│   └── productsSlice.js    # Products state management
├── App.jsx                 # Main app component with routing
├── App.css                 # Global app styles
├── index.css               # Global styles and resets
└── main.jsx                # App entry point
```

## Redux State Management

### Cart Slice
- `addToCart` - Add product to cart
- `increaseQuantity` - Increase item quantity
- `decreaseQuantity` - Decrease item quantity
- `removeFromCart` - Remove item from cart

### Products Slice
- `markAsAddedToCart` - Mark product as added to disable button

## Features in Detail

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Flexible grid layouts
- Touch-friendly interface

### User Experience
- Smooth transitions and hover effects
- Visual feedback for user actions
- Accessible button states
- Loading state handling with image fallbacks

### State Persistence
- Cart items persist during session
- Product states maintain across navigation
- Real-time UI updates

## Future Enhancements

- User authentication
- Payment processing
- Product reviews and ratings
- Wishlist functionality
- Search and filtering
- Admin panel for product management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
# houseplants-stores

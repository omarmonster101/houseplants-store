import { createSlice } from '@reduxjs/toolkit';

const initialProducts = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    price: 29.99,
    category: 'Tropical',
    image: 'https://images.unsplash.com/photo-1509423350716-97f2360af2e4?w=300&h=300&fit=crop&crop=center',
    addedToCart: false,
  },
  {
    id: 2,
    name: 'Snake Plant',
    price: 19.99,
    category: 'Succulent',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=300&h=300&fit=crop&crop=center',
    addedToCart: false,
  },
  {
    id: 3,
    name: 'Fiddle Leaf Fig',
    price: 39.99,
    category: 'Tropical',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop&crop=center',
    addedToCart: false,
  },
  {
    id: 4,
    name: 'Peace Lily',
    price: 24.99,
    category: 'Flowering',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=300&h=300&fit=crop&crop=center',
    addedToCart: false,
  },
  {
    id: 5,
    name: 'Aloe Vera',
    price: 14.99,
    category: 'Succulent',
    image: 'https://images.unsplash.com/photo-1509423350716-97f2360af2e4?w=300&h=300&fit=crop&crop=center',
    addedToCart: false,
  },
  {
    id: 6,
    name: 'African Violet',
    price: 16.99,
    category: 'Flowering',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop&crop=center',
    addedToCart: false,
  },
];

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    products: initialProducts,
    categories: ['Tropical', 'Succulent', 'Flowering'],
  },
  reducers: {
    markAsAddedToCart: (state, action) => {
      const product = state.products.find(product => product.id === action.payload);
      if (product) {
        product.addedToCart = true;
      }
    },
  },
});

export const { markAsAddedToCart } = productsSlice.actions;
export default productsSlice.reducer;

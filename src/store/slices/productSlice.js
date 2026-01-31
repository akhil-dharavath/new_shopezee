import { createSlice } from '@reduxjs/toolkit';
import { MOCK_PRODUCTS } from '../../data/mockData';

const productSlice = createSlice({
  name: 'products',
  // augment mock products with isBlocked
  initialState: {
    items: MOCK_PRODUCTS.map(p => ({...p, isBlocked: false}))
  },
  reducers: {
    addProduct: (state, action) => {
      // payload: { name, price, description, image, seller }
      const newProduct = {
        ...action.payload,
        id: Date.now(),
        isBlocked: false
      };
      state.items.push(newProduct);
    },
    removeProduct: (state, action) => {
      // payload: productId
      state.items = state.items.filter(p => p.id !== action.payload);
    },
    toggleBlockProduct: (state, action) => {
      // payload: productId
      const product = state.items.find(p => p.id === action.payload);
      if (product) product.isBlocked = !product.isBlocked;
    }
  }
});

export const { addProduct, removeProduct, toggleBlockProduct } = productSlice.actions;
export default productSlice.reducer;

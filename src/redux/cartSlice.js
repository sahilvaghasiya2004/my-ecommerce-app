import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalItems: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const newProduct = action.payload;
      const existingItem = state.items.find(item => item.id === newProduct.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...newProduct, quantity: 1 });
      }
      
      state.totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
    },
  },
});

export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
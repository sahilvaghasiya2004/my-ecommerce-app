import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (limit = 10, { rejectWithValue }) => { 
    try {
      const response = await axios.get(`https://dummyjson.com/products?limit=${limit}`);
      return response.data; 
    } catch (error) {
      console.error('Fetch products error:', error);
      return rejectWithValue('Failed to fetch products.');
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    categories: [], 
    loading: false,
    error: null,
    currentPage: 1, 
  },
  reducers: {
    setCategoryFilter: (state, action) => {
        state.selectedCategory = action.payload;
        state.currentPage = 1;
    },
    setCurrentPage: (state, action) => {
        state.currentPage = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload.products;
        const uniqueCategories = [...new Set(action.payload.products.map(p => p.category))];
        state.categories = ['All', ...uniqueCategories];
      });
  },
});

export const { setCategoryFilter, setCurrentPage } = productSlice.actions;
export default productSlice.reducer;
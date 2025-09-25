import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (keyword = '', { rejectWithValue }) => {
    try {
      // In a real API, we would pass the keyword to filter server-side
      // For now, we'll still fetch all products and filter client-side
      const { data } = await axios.get('/api/products');
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  'products/fetchProductDetails',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`/api/products/${id}`);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    product: {},
    filteredProducts: [],
    loading: false,
    error: null,
    searchKeyword: '',
  },
  reducers: {
    setSearchKeyword: (state, action) => {
      state.searchKeyword = action.payload;
      if (action.payload.trim() === '') {
        state.filteredProducts = state.products;
      } else {
        const keyword = action.payload.toLowerCase();
        state.filteredProducts = state.products.filter(
          product => 
            product.name.toLowerCase().includes(keyword) || 
            product.description.toLowerCase().includes(keyword) ||
            product.brand.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword)
        );
      }
    },
    clearSearch: (state) => {
      state.searchKeyword = '';
      state.filteredProducts = state.products;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        
        // Initialize filteredProducts with all products if no search is active
        if (!state.searchKeyword) {
          state.filteredProducts = action.payload;
        } else {
          // Apply existing search filter to new products
          const keyword = state.searchKeyword.toLowerCase();
          state.filteredProducts = action.payload.filter(
            product => 
              product.name.toLowerCase().includes(keyword) || 
              product.description.toLowerCase().includes(keyword) ||
              product.brand.toLowerCase().includes(keyword) ||
              product.category.toLowerCase().includes(keyword)
          );
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSearchKeyword, clearSearch } = productSlice.actions;

export default productSlice.reducer;

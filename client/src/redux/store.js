import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';

// Import slices (will create these next)
import productReducer from './slices/productSlice';
import cartReducer from './slices/cartSlice';
import userReducer from './slices/userSlice';
import orderReducer from './slices/orderSlice';
import adminReducer from './slices/adminSlice';

const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer,
  user: userReducer,
  order: orderReducer,
  admin: adminReducer
});

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

export default store;

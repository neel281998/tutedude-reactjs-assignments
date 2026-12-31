import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice.js';
import pizzaReducer from './slices/pizzaSlice.js';
import cartReducer from './slices/cartSlice.js';
import uiReducer from './slices/uiSlice.js';

export const store = configureStore({
  reducer: {
    user: userReducer,
    pizza: pizzaReducer,
    cart: cartReducer,
    ui: uiReducer,
  },
});

// Persist cart state cleanly in localStorage
store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem('rdx_pizza_cart', JSON.stringify(state.cart.items));
  } catch {}
});

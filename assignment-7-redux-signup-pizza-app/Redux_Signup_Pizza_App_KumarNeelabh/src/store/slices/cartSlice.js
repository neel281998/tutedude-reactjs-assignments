import { createSlice, createSelector, createAsyncThunk } from '@reduxjs/toolkit';

const loadSavedCart = () => {
  try {
    const raw = localStorage.getItem('rdx_pizza_cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const submitOrder = createAsyncThunk(
  'cart/submitOrder',
  async ({ address, paymentMethod, customerName }, { getState, rejectWithValue }) => {
    const { cart } = getState();
    if (cart.items.length === 0) return rejectWithValue('Cart is empty.');
    if (!address || address.trim().length < 6) {
      return rejectWithValue('Please enter a valid delivery address.');
    }
    await new Promise((r) => setTimeout(r, 500));
    const subtotal = cart.items.reduce((sum, i) => sum + i.unitPrice * i.quantity + i.sidesPrice, 0);
    const tax = Math.round(subtotal * 0.05);
    return {
      orderId: `RDX-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: customerName || 'Guest Customer',
      address: address.trim(),
      paymentMethod,
      items: cart.items,
      total: subtotal + tax,
      placedAt: new Date().toLocaleString(),
    };
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadSavedCart(),
    checkoutStatus: 'idle',
    checkoutError: '',
    lastOrder: null,
  },
  reducers: {
    addToCart(state, action) {
      state.items.push({
        ...action.payload,
        id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      });
    },
    updateQuantity(state, action) {
      const { id, delta } = action.payload;
      const item = state.items.find((x) => x.id === id);
      if (item) {
        item.quantity = Math.max(1, Math.min(15, item.quantity + delta));
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((x) => x.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    resetCheckout(state) {
      state.checkoutStatus = 'idle';
      state.checkoutError = '';
      state.lastOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitOrder.pending, (state) => {
        state.checkoutStatus = 'loading';
        state.checkoutError = '';
      })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.checkoutStatus = 'success';
        state.lastOrder = action.payload;
        state.items = [];
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.checkoutStatus = 'error';
        state.checkoutError = action.payload || 'Order failed.';
      });
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  resetCheckout,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartState = (state) => state.cart;

// Memoized selectors using createSelector
export const selectCartItemCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.unitPrice * item.quantity + item.sidesPrice, 0)
);

export const selectCartTax = createSelector([selectCartSubtotal], (subtotal) =>
  Math.round(subtotal * 0.05)
);

export const selectCartTotal = createSelector(
  [selectCartSubtotal, selectCartTax],
  (subtotal, tax) => subtotal + tax
);

export const selectCanCheckout = createSelector([selectCartItems], (items) => items.length > 0);

export default cartSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    activePage: 'signup',
    toasts: [],
    modal: null,
  },
  reducers: {
    setActivePage(state, action) {
      state.activePage = action.payload;
    },
    addToast(state, action) {
      state.toasts.push({
        id: `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        message: action.payload.message,
        type: action.payload.type || 'info',
      });
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    openModal(state, action) {
      state.modal = action.payload;
    },
    closeModal(state) {
      state.modal = null;
    },
  },
});

export const { setActivePage, addToast, removeToast, openModal, closeModal } = uiSlice.actions;
export const selectUI = (state) => state.ui;
export default uiSlice.reducer;

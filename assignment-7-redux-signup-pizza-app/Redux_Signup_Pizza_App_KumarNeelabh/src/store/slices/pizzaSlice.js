import { createSlice, createSelector } from '@reduxjs/toolkit';
import { SIZES, CRUSTS, TOPPINGS, SIDES } from '../../data/catalog.js';

const initialState = {
  size: 'medium',
  crust: 'classic',
  toppings: ['corn'],
  sides: [],
  quantity: 1,
};

const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    setSize(state, action) {
      state.size = action.payload;
      // Dynamic rule: premium toppings are only available on Large pizza
      if (action.payload !== 'large') {
        const premiumIds = TOPPINGS.filter((t) => t.premium).map((t) => t.id);
        state.toppings = state.toppings.filter((id) => !premiumIds.includes(id));
      }
    },
    setCrust(state, action) {
      state.crust = action.payload;
    },
    toggleTopping(state, action) {
      const toppingId = action.payload;
      const meta = TOPPINGS.find((t) => t.id === toppingId);
      if (meta?.premium && state.size !== 'large') return;
      if (state.toppings.includes(toppingId)) {
        state.toppings = state.toppings.filter((id) => id !== toppingId);
      } else {
        state.toppings.push(toppingId);
      }
    },
    toggleSide(state, action) {
      const sideId = action.payload;
      if (state.sides.includes(sideId)) {
        state.sides = state.sides.filter((id) => id !== sideId);
      } else {
        state.sides.push(sideId);
      }
    },
    setQuantity(state, action) {
      state.quantity = Math.max(1, Math.min(15, action.payload));
    },
    resetPizza(state) {
      state.size = initialState.size;
      state.crust = initialState.crust;
      state.toppings = ['corn'];
      state.sides = [];
      state.quantity = 1;
    },
  },
});

export const {
  setSize,
  setCrust,
  toggleTopping,
  toggleSide,
  setQuantity,
  resetPizza,
} = pizzaSlice.actions;

export const selectPizza = (state) => state.pizza;

export const selectPizzaPreviewPrice = createSelector([selectPizza], (pizza) => {
  const sizeObj = SIZES.find((s) => s.id === pizza.size) || SIZES[1];
  const crustObj = CRUSTS.find((c) => c.id === pizza.crust) || CRUSTS[0];
  const toppingsPrice = pizza.toppings.reduce((sum, id) => {
    const t = TOPPINGS.find((x) => x.id === id);
    return sum + (t ? t.price : 0);
  }, 0);
  const sidesPrice = pizza.sides.reduce((sum, id) => {
    const s = SIDES.find((x) => x.id === id);
    return sum + (s ? s.price : 0);
  }, 0);
  const unitPrice = sizeObj.price + crustObj.price + toppingsPrice;
  return {
    unitPrice,
    sidesPrice,
    total: unitPrice * pizza.quantity + sidesPrice,
    premiumUnlocked: pizza.size === 'large',
  };
});

export default pizzaSlice.reducer;

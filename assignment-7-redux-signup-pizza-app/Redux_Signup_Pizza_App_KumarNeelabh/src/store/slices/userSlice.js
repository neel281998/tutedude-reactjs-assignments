import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const loadSavedUser = () => {
  try {
    const raw = localStorage.getItem('rdx_pizza_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export function validateSignupForm(form) {
  const errors = {};
  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!/^\d{10}$/.test(form.phone.replace(/\s|-/g, ''))) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }
  if (form.password.length < 8 || !/[A-Z]/.test(form.password) || !/[0-9]/.test(form.password)) {
    errors.password = '8+ chars, 1 uppercase letter & 1 number required.';
  }
  if (form.confirmPassword !== form.password || !form.confirmPassword) {
    errors.confirmPassword = 'Passwords must match.';
  }
  if (!form.gender) {
    errors.gender = 'Please select a gender.';
  }
  if (!form.terms) {
    errors.terms = 'Accept terms to continue.';
  }
  return errors;
}

export const submitSignup = createAsyncThunk(
  'user/submitSignup',
  async (form, { rejectWithValue }) => {
    const errors = validateSignupForm(form);
    if (Object.keys(errors).length > 0) {
      return rejectWithValue(errors);
    }
    await new Promise((r) => setTimeout(r, 450));
    return {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      gender: form.gender,
      signedUpAt: new Date().toLocaleString(),
    };
  }
);

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  gender: '',
  terms: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState: {
    form: initialForm,
    errors: {},
    status: 'idle',
    successMessage: '',
    currentUser: loadSavedUser(),
  },
  reducers: {
    updateField(state, action) {
      const { name, value } = action.payload;
      state.form[name] = value;
      state.errors = validateSignupForm(state.form);
      if (state.status === 'error') state.status = 'idle';
    },
    validateAll(state) {
      state.errors = validateSignupForm(state.form);
    },
    resetForm(state) {
      state.form = initialForm;
      state.errors = {};
      state.status = 'idle';
      state.successMessage = '';
    },
    logout(state) {
      state.currentUser = null;
      state.successMessage = '';
      try {
        localStorage.removeItem('rdx_pizza_user');
      } catch {}
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitSignup.pending, (state) => {
        state.status = 'loading';
        state.successMessage = '';
      })
      .addCase(submitSignup.fulfilled, (state, action) => {
        state.status = 'success';
        state.currentUser = action.payload;
        state.errors = {};
        state.successMessage = `Welcome, ${action.payload.fullName}! Your account is active.`;
        state.form = initialForm;
        try {
          localStorage.setItem('rdx_pizza_user', JSON.stringify(action.payload));
        } catch {}
      })
      .addCase(submitSignup.rejected, (state, action) => {
        state.status = 'error';
        state.errors = action.payload || {};
      });
  },
});

export const { updateField, validateAll, resetForm, logout } = userSlice.actions;
export const selectUserState = (state) => state.user;
export default userSlice.reducer;

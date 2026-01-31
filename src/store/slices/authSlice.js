import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null, // { name, role, username }
  isAuthenticated: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      // action.payload should be the full user object from mockData
      state.user = action.payload;
      state.isAuthenticated = true;
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    setAuthError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const { login, logout, setAuthError } = authSlice.actions;
export default authSlice.reducer;

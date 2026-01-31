import { createSlice } from '@reduxjs/toolkit';
import { MOCK_USERS } from '../../data/mockData';

const userSlice = createSlice({
  name: 'users',
  initialState: {
    list: MOCK_USERS.map(u => ({ ...u, isBlocked: false })) // Add blocked status
  },
  reducers: {
    addUser: (state, action) => {
      // payload: { username, password, name, role }
      state.list.push({ ...action.payload, isBlocked: false });
    },
    removeUser: (state, action) => {
      // payload: username
      state.list = state.list.filter(u => u.username !== action.payload);
    },
    toggleBlockUser: (state, action) => {
      // payload: username
      const user = state.list.find(u => u.username === action.payload);
      if (user) user.isBlocked = !user.isBlocked;
    }
  }
});

export const { addUser, removeUser, toggleBlockUser } = userSlice.actions;
export default userSlice.reducer;

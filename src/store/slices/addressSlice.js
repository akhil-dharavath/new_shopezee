import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  savedAddresses: [
    { id: 1, label: 'Home', text: 'Flat 302, Green Valley Apts, Hyderabad', user: 'john' },
    { id: 2, label: 'Office', text: 'Tech Park, Hitech City, Hyderabad', user: 'john' }
  ],
  selectedAddressId: null
};

const addressSlice = createSlice({
  name: 'address',
  initialState,
  reducers: {
    addAddress: (state, action) => {
      // payload: { label, text, user }
      const newId = Date.now();
      state.savedAddresses.push({ ...action.payload, id: newId });
    },
    selectAddress: (state, action) => {
      state.selectedAddressId = action.payload;
    }
  }
});

export const { addAddress, selectAddress } = addressSlice.actions;
export default addressSlice.reducer;

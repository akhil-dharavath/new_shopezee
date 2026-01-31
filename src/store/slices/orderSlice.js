import { createSlice } from '@reduxjs/toolkit';

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    list: [] // Array of order objects
  },
  reducers: {
    createOrder: (state, action) => {
      // payload: { items, total, customerName, address }
      const orderId = `ORD-${Math.floor(Math.random() * 100000)}`;
      state.list.unshift({
        id: orderId,
        ...action.payload,
        status: 'Preparing',
        orderTime: new Date().toISOString(),
        riderLocation: [17.3850 + (Math.random() * 0.01), 78.4867 + (Math.random() * 0.01)],
        deliveryLocation: [17.3850, 78.4867] // Simplified for demo
      });
      // In a real app we would return the ID via thunk, but here the UI generates ID or we assume it just worked. 
      // To notify UI of the new ID, we might need a better pattern, but for Redux synchronous actions, 
      // we can't easily return value.
      // Strategy: UI generates ID and passes it in payload, or we rely on selecting the latest order.
    },
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;
      const order = state.list.find(o => o.id === orderId);
      if (order) order.status = status;
    },
    updateRiderLocation: (state, action) => {
      const { orderId, lat, lng } = action.payload;
      const order = state.list.find(o => o.id === orderId);
      if (order) order.riderLocation = [lat, lng];
    }
  }
});

export const { createOrder, updateOrderStatus, updateRiderLocation } = orderSlice.actions;
export default orderSlice.reducer;

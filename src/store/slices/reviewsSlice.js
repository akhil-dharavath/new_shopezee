import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Pre-populate with a few dummy reviews for demo
  list: [
    { id: 101, productId: 1, userId: 'john', userName: 'John Doe', rating: 5, comment: 'Amazing quality! Fits perfectly.', date: '2025-01-20', reply: 'Thanks John! Glad you liked it. - Nike' },
    { id: 102, productId: 1, userId: 'jane', userName: 'Jane Smith', rating: 4, comment: 'Good, but delivery took 3 hours.', date: '2025-01-22', reply: '' },
  ]
};

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    addReview: (state, action) => {
      // payload: { productId, userId, userName, rating, comment }
      state.list.unshift({
        id: Date.now(),
        ...action.payload,
        date: new Date().toISOString().split('T')[0],
        reply: ''
      });
    },
    addReply: (state, action) => {
      // payload: { reviewId, reply }
      const review = state.list.find(r => r.id === action.payload.reviewId);
      if (review) review.reply = action.payload.reply;
    }
  }
});

export const { addReview, addReply } = reviewsSlice.actions;
export default reviewsSlice.reducer;

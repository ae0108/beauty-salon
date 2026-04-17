import { createSlice } from '@reduxjs/toolkit';

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState: {
    list: [],
    loading: false,
  },
  reducers: {
    setReviews: (state, action) => {
      state.list = action.payload;
    },
    addReview: (state, action) => {
      state.list.push(action.payload);
    },
    updateReview: (state, action) => {
      const index = state.list.findIndex((r) => r.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },
    deleteReview: (state, action) => {
      state.list = state.list.filter((r) => r.id !== action.payload);
    },
  },
});

export const { setReviews, addReview, updateReview, deleteReview } =
  reviewsSlice.actions;

export default reviewsSlice.reducer;
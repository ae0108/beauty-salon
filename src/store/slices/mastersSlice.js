import { createSlice } from '@reduxjs/toolkit';

const mastersSlice = createSlice({
  name: 'masters',
  initialState: {
    list: [],
    loading: false,
  },
  reducers: {
    setMasters: (state, action) => {
      state.list = action.payload;
    },
    addMaster: (state, action) => {
      state.list.push(action.payload);
    },
    updateMaster: (state, action) => {
      const index = state.list.findIndex((m) => m.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },
    deleteMaster: (state, action) => {
      state.list = state.list.filter((m) => m.id !== action.payload);
    },
  },
});

export const { setMasters, addMaster, updateMaster, deleteMaster } =
  mastersSlice.actions;

export default mastersSlice.reducer;
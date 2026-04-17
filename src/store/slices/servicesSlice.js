import { createSlice } from '@reduxjs/toolkit';

const servicesSlice = createSlice({
  name: 'services',
  initialState: { list: [], loading: false },
  reducers: {
    setServices: (state, action) => {
      state.list = action.payload;
    },
    addService: (state, action) => {
      state.list.push(action.payload);
    },
    updateService: (state, action) => {
      const index = state.list.findIndex(s => s.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },
    deleteService: (state, action) => {
      state.list = state.list.filter(s => s.id !== action.payload);
    },
  },
});

export const { setServices, addService, updateService, deleteService } = servicesSlice.actions;
export default servicesSlice.reducer;
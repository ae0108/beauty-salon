import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("user");
const parsedUser = savedUser ? JSON.parse(savedUser) : null;

const initialState = {
  isAuthenticated: !!localStorage.getItem("token"),
  user: parsedUser,
  role: parsedUser?.role || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.role = action.payload.role;

      localStorage.setItem("token", "demo-token");
      localStorage.setItem("user", JSON.stringify(action.payload));
    },

    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.role = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },

    updateUser: (state, action) => {
      state.user = action.payload;
      state.role = action.payload.role;

      localStorage.setItem("user", JSON.stringify(action.payload));
    },
  },
});

export const { login, logout, updateUser } = authSlice.actions;

export default authSlice.reducer;
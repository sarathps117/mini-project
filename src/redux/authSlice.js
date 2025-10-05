import { createSlice } from "@reduxjs/toolkit";

const storedAuth = JSON.parse(localStorage.getItem("auth")) || null;

const authSlice = createSlice({
  name: "auth",
  initialState: { user: storedAuth },
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("auth", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("auth");
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
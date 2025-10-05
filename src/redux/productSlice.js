import { createSlice } from "@reduxjs/toolkit";

const storedProducts = JSON.parse(localStorage.getItem("products")) || [];

const productSlice = createSlice({
  name: "products",
  initialState: storedProducts,
  reducers: {
    addProduct: (state, action) => {
      state.push(action.payload);
      localStorage.setItem("products", JSON.stringify(state));
    }
  }
});

export const { addProduct } = productSlice.actions;
export default productSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

const cartSlice = createSlice({
  name: "cart",
  initialState: storedCart,
  reducers: {
    addToCart: (state, action) => {
      const item = state.find(i => i.name === action.payload.name);
      if (item) {
        if (item.quantity + 1 <= action.payload.stock) {
          item.quantity += 1;
        } else {
          alert("Not enough stock!");
        }
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },
    removeFromCart: (state, action) => {
      const newCart = state.filter(i => i.name !== action.payload);
      localStorage.setItem("cart", JSON.stringify(newCart));
      return newCart;
    },
    clearCart: () => {
      localStorage.removeItem("cart");
      return [];
    }
  }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
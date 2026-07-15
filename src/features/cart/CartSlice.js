import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

export const addToCartAsync = createAsyncThunk('cart/add', async (item, thunkAPI) => {
  try {
    const response = await fetch(`${API_URL}/api/users/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(item),
    });
    if (!response.ok) throw new Error('Failed to add to cart');
    return await response.json(); // Returns the updated cart array
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

export const removeFromCartAsync = createAsyncThunk('cart/remove', async (id, thunkAPI) => {
  try {
    const response = await fetch(`${API_URL}/api/users/cart/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (!response.ok) throw new Error('Failed to remove from cart');
    return await response.json(); // Returns the updated cart array
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart(state, action) {
      state.items = action.payload || [];
    },
    clearCart(state) {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(removeFromCartAsync.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const { setCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
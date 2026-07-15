import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

export const toggleFavoriteAsync = createAsyncThunk('favorites/toggle', async (item, thunkAPI) => {
  try {
    const response = await fetch(`${API_URL}/api/users/favorites`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(item),
    });
    if (!response.ok) throw new Error('Failed to toggle favorite');
    return await response.json(); // Returns the updated favorites array
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

const initialState = {
  items: [],
};

const favoriteSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    setFavorites(state, action) {
      state.items = action.payload || [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(toggleFavoriteAsync.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const { setFavorites } = favoriteSlice.actions;

export default favoriteSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

// Async thunk for Google OAuth
export const getMe = createAsyncThunk('auth/getMe', async (_, thunkAPI) => {
  try {
    const response = await fetch(`${API_URL}/api/auth/me`, {
      method: 'GET',
      credentials: 'include',
    });
    const data = await response.json();
    if (!response.ok) {
      return thunkAPI.rejectWithValue(data.message || 'Failed to fetch user');
    }
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});
export const googleLogin = createAsyncThunk('auth/googleLogin', async (credential, thunkAPI) => {
  try {
    const response = await fetch(`${API_URL}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ credential }),
    });
    const data = await response.json();
    if (!response.ok) {
      return thunkAPI.rejectWithValue(data.message || 'Google login failed');
    }
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

// Async thunk for login
export const loginUser = createAsyncThunk('auth/login', async (userData, thunkAPI) => {
  try {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    if (!response.ok) {
      return thunkAPI.rejectWithValue(data.message || 'Login failed');
    }
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

// Async thunk for signup
export const signupUser = createAsyncThunk('auth/signup', async (userData, thunkAPI) => {
  try {
    const response = await fetch(`${API_URL}/api/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    if (!response.ok) {
      return thunkAPI.rejectWithValue(data.message || 'Signup failed');
    }
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

// Async thunk for logout
export const logoutUser = createAsyncThunk('auth/logout', async (_, thunkAPI) => {
  try {
    const response = await fetch(`${API_URL}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    const data = await response.json();
    if (!response.ok) {
      return thunkAPI.rejectWithValue(data.message || 'Logout failed');
    }
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

const initialState = {
  user: null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = { _id: action.payload._id, name: action.payload.name, email: action.payload.email };
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Signup cases
      .addCase(signupUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = { _id: action.payload._id, name: action.payload.name, email: action.payload.email };
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Get current user (persisted session)
      .addCase(getMe.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getMe.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = { _id: action.payload._id, name: action.payload.name, email: action.payload.email };
      })
      .addCase(getMe.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
      })
      // Logout cases
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.error = null;
      })
      // Google Login cases
      .addCase(googleLogin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(googleLogin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = { _id: action.payload._id, name: action.payload.name, email: action.payload.email };
      })
      .addCase(googleLogin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;

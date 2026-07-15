import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/CartSlice";
import favoriteReducer from "../features/favorites/FavoriteSlice";
import authReducer from "../features/authSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorites: favoriteReducer,
    auth: authReducer,
  },
});

import { configureStore } from "@reduxjs/toolkit";
import { loadState, saveState } from "../utils/storage";
import cartReducer from "../features/cart/CartSlice";
import favoriteReducer from "../features/favorites/FavoriteSlice";

const preloadedState = loadState();
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorites: favoriteReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  saveState({
    cart: store.getState().cart,
    favorites: store.getState().favorites,
  });
});

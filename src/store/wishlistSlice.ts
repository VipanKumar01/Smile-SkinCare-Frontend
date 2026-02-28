import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WishlistState {
  items: number[];
}

const saved = localStorage.getItem('smile_wishlist');

const initialState: WishlistState = {
  items: saved ? JSON.parse(saved) : [],
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<number>) {
      const idx = state.items.indexOf(action.payload);
      if (idx >= 0) {
        state.items.splice(idx, 1);
      } else {
        state.items.push(action.payload);
      }
      localStorage.setItem('smile_wishlist', JSON.stringify(state.items));
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;

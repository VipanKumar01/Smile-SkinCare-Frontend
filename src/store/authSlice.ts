import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { users, User } from '@/data/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const savedUser = localStorage.getItem('smile_user');

const initialState: AuthState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  isAuthenticated: !!savedUser,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ email: string; password: string }>) {
      const found = users.find(
        (u) => u.email === action.payload.email && u.password === action.payload.password
      );
      if (found) {
        state.user = found;
        state.isAuthenticated = true;
        localStorage.setItem('smile_user', JSON.stringify(found));
      }
    },
    signup(state, action: PayloadAction<Omit<User, 'id'>>) {
      const newUser: User = { ...action.payload, id: 'u' + Date.now() };
      users.push(newUser);
      state.user = newUser;
      state.isAuthenticated = true;
      localStorage.setItem('smile_user', JSON.stringify(newUser));
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('smile_user');
    },
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem('smile_user', JSON.stringify(state.user));
      }
    },
  },
});

export const { login, signup, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;

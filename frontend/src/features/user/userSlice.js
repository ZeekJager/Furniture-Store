import { createSlice } from '@reduxjs/toolkit';

const USER_KEY = 'deluxe-user';

export const themes = {
  light: 'deluxe',
  dark: 'deluxe-dark',
};

const getUserFromLocalStorage = () => {
  return JSON.parse(localStorage.getItem(USER_KEY)) || null;
};

const getThemeFromLocalStorage = () => {
  // Older versions saved 'winter' or 'dracula'; map them onto the new themes
  const saved = localStorage.getItem('theme');
  const theme = saved === 'dracula' || saved === themes.dark ? themes.dark : themes.light;
  document.documentElement.setAttribute('data-theme', theme);
  return theme;
};

const initialState = {
  user: getUserFromLocalStorage(),
  theme: getThemeFromLocalStorage(),
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // payload: { id, username, roles } from /auth/signin. The JWT is an
    // HttpOnly cookie, so it is never stored in JavaScript-readable storage.
    loginUser: (state, action) => {
      const { id, username, roles } = action.payload;
      state.user = { id, username, roles };
      localStorage.setItem(USER_KEY, JSON.stringify(state.user));
    },
    logoutUser: (state) => {
      state.user = null;
      localStorage.removeItem(USER_KEY);
    },
    toggleTheme: (state) => {
      state.theme = state.theme === themes.dark ? themes.light : themes.dark;
      document.documentElement.setAttribute('data-theme', state.theme);
      localStorage.setItem('theme', state.theme);
    },
  },
});

export const { loginUser, logoutUser, toggleTheme } = userSlice.actions;

export default userSlice.reducer;

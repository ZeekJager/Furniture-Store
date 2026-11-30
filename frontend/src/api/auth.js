import { customFetch } from './client';

// Seeded by the backend so recruiters can try checkout without registering
export const DEMO_USER = { username: 'user1', password: 'password1' };

// Returns { id, username, roles }. The JWT itself stays in an HttpOnly cookie.
export const signIn = async ({ username, password }) => {
  const { data } = await customFetch.post('/auth/signin', { username, password });
  return data;
};

export const signUp = ({ username, email, password }) =>
  customFetch.post('/auth/signup', { username, email, password });

export const signOut = () => customFetch.post('/auth/signout');

import { createContext } from 'react';

export const UserContext = createContext({
  user: null,
  role: null,
  isAdmin: false,
  isJefe: false,
  setUser: () => {},
  setRole: () => {},
  logout: () => {},
});

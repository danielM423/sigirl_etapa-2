import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    const is_staff = localStorage.getItem("is_staff") === "true";

    if (token && username) {
      setUser({ username, is_staff });
      setIsAdmin(is_staff);
    }
  }, []);

  return (
    <UserContext.Provider value={{ user, isAdmin, setUser, setIsAdmin }}>
      {children}
    </UserContext.Provider>
  );
}

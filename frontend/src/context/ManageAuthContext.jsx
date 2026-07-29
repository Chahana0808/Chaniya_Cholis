import React, { createContext, useContext, useState } from "react";

const ManageAuthContext = createContext(null);

// Holds the manage-session token in memory + sessionStorage (cleared when
// the tab closes). Deliberately not localStorage, so a shared/public
// computer doesn't stay logged in indefinitely.
export function ManageAuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem("manageToken"));

  function login(newToken) {
    sessionStorage.setItem("manageToken", newToken);
    setToken(newToken);
  }

  function logout() {
    sessionStorage.removeItem("manageToken");
    setToken(null);
  }

  return (
    <ManageAuthContext.Provider value={{ token, isAuthenticated: !!token, login, logout }}>
      {children}
    </ManageAuthContext.Provider>
  );
}

export function useManageAuth() {
  return useContext(ManageAuthContext);
}

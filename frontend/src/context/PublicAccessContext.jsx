import React, { createContext, useContext, useState } from "react";
import { verifyPublicAccess as verifyPublicAccessRequest } from "../api/publicAccess.js";

const PublicAccessContext = createContext(null);

export function PublicAccessProvider({ children }) {
  const [accessEnabled, setAccessEnabled] = useState(false);
  const [accessCode, setAccessCode] = useState(() => sessionStorage.getItem("siteAccessCode") || "");
  const [isCodeVerified, setIsCodeVerified] = useState(true);
  const [loading, setLoading] = useState(false);

  async function unlockSite(password) {
    sessionStorage.setItem("siteAccessCode", password);
    setAccessCode(password);
    setAccessEnabled(false);
    setIsCodeVerified(true);
  }

  function lockSite() {
    sessionStorage.removeItem("siteAccessCode");
    setAccessCode("");
    setIsCodeVerified(false);
  }

  return (
    <PublicAccessContext.Provider
      value={{
        accessEnabled,
        accessCode,
        hasAccess: !accessEnabled || isCodeVerified,
        loading,
        unlockSite,
        lockSite,
      }}
    >
      {children}
    </PublicAccessContext.Provider>
  );
}

export function usePublicAccess() {
  return useContext(PublicAccessContext);
}
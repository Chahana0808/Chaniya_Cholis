import React, { createContext, useContext, useEffect, useState } from "react";
import { fetchPublicAccessStatus, verifyPublicAccess as verifyPublicAccessRequest } from "../api/publicAccess.js";

const PublicAccessContext = createContext(null);

export function PublicAccessProvider({ children }) {
  const [accessEnabled, setAccessEnabled] = useState(false);
  const [accessCode, setAccessCode] = useState(() => sessionStorage.getItem("siteAccessCode") || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPublicAccessStatus()
      .then((data) => {
        setAccessEnabled(Boolean(data.enabled));
      })
      .finally(() => setLoading(false));
  }, []);

  async function unlockSite(password) {
    await verifyPublicAccessRequest(password);
    sessionStorage.setItem("siteAccessCode", password);
    setAccessCode(password);
    setAccessEnabled(true);
  }

  function lockSite() {
    sessionStorage.removeItem("siteAccessCode");
    setAccessCode("");
  }

  return (
    <PublicAccessContext.Provider
      value={{
        accessEnabled,
        accessCode,
        hasAccess: !accessEnabled || Boolean(accessCode),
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
import React, { createContext, useContext, useEffect, useState } from "react";
import { fetchPublicAccessStatus, verifyPublicAccess as verifyPublicAccessRequest } from "../api/publicAccess.js";

const PublicAccessContext = createContext(null);

export function PublicAccessProvider({ children }) {
  const [accessEnabled, setAccessEnabled] = useState(false);
  const [accessCode, setAccessCode] = useState(() => sessionStorage.getItem("siteAccessCode") || "");
  const [isCodeVerified, setIsCodeVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function bootstrapAccess() {
      try {
        const data = await fetchPublicAccessStatus();
        const enabled = Boolean(data.enabled);
        setAccessEnabled(enabled);

        if (!enabled) {
          setIsCodeVerified(true);
          return;
        }

        if (!accessCode) {
          setIsCodeVerified(false);
          return;
        }

        try {
          await verifyPublicAccessRequest(accessCode);
          setIsCodeVerified(true);
        } catch {
          sessionStorage.removeItem("siteAccessCode");
          setAccessCode("");
          setIsCodeVerified(false);
        }
      } catch {
        // If status check fails (cold start/network), fail open so the app can render.
        setAccessEnabled(false);
        setIsCodeVerified(true);
      } finally {
        setLoading(false);
      }
    }

    bootstrapAccess();
  }, []);

  async function unlockSite(password) {
    await verifyPublicAccessRequest(password);
    sessionStorage.setItem("siteAccessCode", password);
    setAccessCode(password);
    setAccessEnabled(true);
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
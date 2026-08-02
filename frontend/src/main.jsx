import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import App from "./App.jsx";
import { BASE_URL } from "./api/baseUrl.js";
import { ManageAuthProvider } from "./context/ManageAuthContext.jsx";
import { PublicAccessProvider } from "./context/PublicAccessContext.jsx";
import "./index.css";

// Ping the backend immediately so a cold-start server begins waking up
// before the user interacts with any page.
fetch(`${BASE_URL}/products?limit=1`).catch(() => {});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <PublicAccessProvider>
        <ManageAuthProvider>
          <App />
          <Analytics />
          <SpeedInsights />
        </ManageAuthProvider>
      </PublicAccessProvider>
    </BrowserRouter>
  </React.StrictMode>
);

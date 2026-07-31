import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { inject } from "@vercel/analytics";
import App from "./App.jsx";

inject();
import { ManageAuthProvider } from "./context/ManageAuthContext.jsx";
import { PublicAccessProvider } from "./context/PublicAccessContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <PublicAccessProvider>
        <ManageAuthProvider>
          <App />
        </ManageAuthProvider>
      </PublicAccessProvider>
    </BrowserRouter>
  </React.StrictMode>
);

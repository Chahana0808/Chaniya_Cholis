import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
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

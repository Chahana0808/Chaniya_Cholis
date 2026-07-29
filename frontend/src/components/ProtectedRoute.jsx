import { Navigate } from "react-router-dom";
import { useManageAuth } from "../context/ManageAuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useManageAuth();
  if (!isAuthenticated) return <Navigate to="/manage" replace />;
  return children;
}

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { token, role } = useAuth();

  if (!token || role !== "admin") {
    return <Navigate to="/login" />;
  }

  return children;
}

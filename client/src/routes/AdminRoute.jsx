import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const role = localStorage.getItem("role"); // from login

  if (role !== "admin") {
    return <Navigate to="/" />; // redirect non-admin users
  }

  return children;
}

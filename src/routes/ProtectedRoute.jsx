import { Navigate, Outlet } from "react-router-dom";
import { getCurrentUser } from "../services/authService";

export default function ProtectedRoute({
  allowedRoles,
}) {
  const user = getCurrentUser();

  // Belum login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Sudah login tetapi role tidak memiliki izin
  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/" replace />;
  }

  // Sudah login dan memiliki izin
  return <Outlet />;
}
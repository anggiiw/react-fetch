import { useState } from "react";
import {
  Routes,
  Route,
  NavLink,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import About from "./pages/About";
import Login from "./pages/Login";
import Admin from "./pages/Admin";

import ProtectedRoute from "./routes/ProtectedRoute";

import {
  getCurrentUser,
  logoutUser,
} from "./services/authService";

export default function App() {
  const [user, setUser] = useState(() => {
    return getCurrentUser();
  });

  const navigate = useNavigate();

  const handleLogin = (userData) => {
    setUser(userData);
    navigate("/");
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    navigate("/login");
  };

  return (
    <>
      {user && (
        <nav className="navbar">
          <NavLink to="/">Dashboard</NavLink>

          <NavLink to="/history">
            History
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          {user.role === "admin" && (
            <NavLink to="/admin">
              Admin
            </NavLink>
          )}

          <div className="navbar-user">
          
            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </nav>
      )}

      <Routes>
        {/* LOGIN */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        {/* USER YANG SUDAH LOGIN */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/history"
            element={<History />}
          />

          <Route
            path="/about"
            element={<About />}
          />
        </Route>

        {/* KHUSUS ADMIN */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            />
          }
        >
          <Route
            path="/admin"
            element={<Admin />}
          />
        </Route>

        {/* ROUTE TIDAK DITEMUKAN */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}
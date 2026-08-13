import { useState } from "react";
import { loginUser } from "../services/authService";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Validasi email
    if (email.trim() === "") {
      setError("Email wajib diisi.");
      return;
    }

    // Validasi format email
    if (!email.includes("@")) {
      setError("Format email tidak valid.");
      return;
    }

    // Validasi password
    if (password.trim() === "") {
      setError("Password wajib diisi.");
      return;
    }

    // Validasi panjang password
    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    try {
      setLoading(true);

      const user = await loginUser(
        email.trim(),
        password
      );

      onLogin(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>DATA UANGCU</h1>

        <p>Silakan login terlebih dahulu</p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Masukkan Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            disabled={loading}
          />

          <input
            type="password"
            placeholder="Masukkan Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            disabled={loading}
          />

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Loading..." : "Login"}
          </button>

        </form>

      </div>
    </div>
  );
}
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="dashboard-container">

      <div className="summary-card">

        <h1 className="brand-title">
          404
        </h1>

        <br />

        <p>
          Halaman yang kamu cari tidak ditemukan.
        </p>

        <br />

        <Link
          to="/"
          className="back-home"
        >
          Kembali ke Dashboard
        </Link>

      </div>

    </div>
  );
}
// import { useEffect, useState } from "react";

// import { getTransactions } from "../services/transactionService";
import { getCurrentUser } from "../services/authService";

export default function Admin() {
  // const [transactions, setTransactions] =
  //   useState([]);

  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");

  const user = getCurrentUser();

  // const fetchTransactions = async () => {
  //   try {
  //     setLoading(true);
  //     setError("");

  //     const data = await getTransactions();

  //     setTransactions(data);
  //   } catch (err) {
  //     setError("Gagal mengambil data transaksi.");
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   // eslint-disable-next-line react-hooks/set-state-in-effect
  //   fetchTransactions();
  // }, []);

  // const incomeTotal = transactions
  //   .filter((item) => item.type === "income")
  //   .reduce(
  //     (total, item) =>
  //       total + Number(item.amount),
  //     0
  //   );

  // const expenseTotal = transactions
  //   .filter((item) => item.type === "expense")
  //   .reduce(
  //     (total, item) =>
  //       total + Number(item.amount),
  //     0
  //   );

  return (
    <div className="dashboard-container">
      <div className="history-header">
        <h1>Admin Panel</h1>

        <br />

      <div className="summary-card">
        <p>
          Selamat datang, {user?.name}
        </p>
        <br />

        <p>
          Halaman ini hanya boleh diakses oleh pengguna dengan peran "admin". Jika Anda bukan admin, silakan kembali ke halaman utama.
        </p>
        </div>
      </div>

      {/* <div className="balance-grid">
        <div className="summary-card">
          <span>Total Transaksi</span>

          <strong>
            {transactions.length}
          </strong>
        </div>

        <div className="summary-card">
          <span>Total Pemasukan</span>

          <strong>
            Rp{incomeTotal.toLocaleString("id-ID")}
          </strong>
        </div>

        <div className="summary-card">
          <span>Total Pengeluaran</span>

          <strong>
            Rp{expenseTotal.toLocaleString("id-ID")}
          </strong>
        </div>
      </div> */}

      {/* {loading && (
        <div className="empty-state">
          Memuat data admin...
        </div>
      )} */}

      {/* {error && !loading && (
        <div className="empty-state">
          {error}
        </div>
      )} */}

      {/* {!loading &&
        !error &&
        transactions.length === 0 && (
          <div className="empty-state">
            Belum ada transaksi.
          </div>
        )} */}
{/* 
      {!loading &&
        !error &&
        transactions.length > 0 && (
          <div className="transaction-list">
            {transactions.map((transaction) => (
              <div
                className="transaction-item"
                key={transaction.id}
              >
                <div className="transaction-info">
                  <span className="transaction-title">
                    {transaction.title}
                  </span>

                  <span className="transaction-date">
                    {transaction.date}
                  </span>
                </div>

                <span
                  className={`transaction-amount ${
                    transaction.type === "income"
                      ? "income"
                      : "expense"
                  }`}
                >
                  {transaction.type === "income"
                    ? "+"
                    : "-"}{" "}
                  Rp
                  {Number(
                    transaction.amount
                  ).toLocaleString("id-ID")}
                </span>
              </div> */}
            {/* ))}
          </div>
        )} */}
    </div> 
  );
}
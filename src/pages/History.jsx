import { useEffect, useState } from "react";

import TransactionItem from "../components/TransactionItem";
import { getTransactions } from "../services/transactionService";

export default function History() {
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    let ignore = false;

    getTransactions() 
      .then((data) => {
        if (!ignore) {
          setTransactions(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError("Gagal mengambil riwayat transaksi.");
          console.error(err);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);
  
  // const fetchTransactions = async () => {
  //   try {
  //     setLoading(true);
  //     setError("");

  //     const data = await getTransactions();

  //     setTransactions(data);
  //   } catch (err) {
  //     setError("Gagal mengambil riwayat transaksi.");
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchTransactions();
  // }, []);

  const handleTransactionDeleted = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <h1>Riwayat Transaksi</h1>

        <p>
          Daftar seluruh transaksi DATA UANGCU
        </p>
      </div>

      {loading && (
        <div className="empty-state">
          Memuat riwayat transaksi...
        </div>
      )}

      {error && !loading && (
        <div className="empty-state">
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        transactions.length === 0 && (
          <div className="empty-state">
            Belum ada riwayat transaksi.
          </div>
        )}

      {!loading &&
        !error &&
        transactions.length > 0 && (
          <div className="transaction-list">
            {transactions.map((transaction) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
                onTransactionDeleted={
                  handleTransactionDeleted
                }
                onEdit={() => {}}
              />
            ))}
          </div>
        )}
    </div>
  );
}
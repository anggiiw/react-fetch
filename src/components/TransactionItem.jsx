import { useState } from "react";
import { deleteTransaction } from "../services/transactionService";

export default function TransactionItem({
  transaction,
  onTransactionDeleted,
  onEdit,
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formattedAmount = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(transaction.amount));

  const isIncome = transaction.type === "income";

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Yakin ingin menghapus transaksi ini?"
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError("");

      await deleteTransaction(transaction.id);

      onTransactionDeleted(transaction.id);
    } catch (err) {
      setError("Gagal menghapus transaksi.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-item">
      <div className="transaction-left">
        <strong>{transaction.title}</strong>

        <span className="transaction-date">
          {new Date(transaction.date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
          })}
        </span>
      </div>

      <div className="transaction-right">
        <span
          className={`transaction-amount ${
            isIncome ? "income" : "expense"
          }`}
        >
          {isIncome ? "+" : "-"} {formattedAmount}
        </span>

        <div className="transaction-actions">
          <button
            type="button"
            className="edit-action"
            onClick={() => onEdit(transaction)}
            disabled={loading}
          >
            Edit
          </button>

          <button
            type="button"
            className="delete-action"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Menghapus..." : "Hapus"}
          </button>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
}
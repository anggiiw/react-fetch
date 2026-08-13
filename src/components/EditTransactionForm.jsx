import { useState } from "react";
import { updateTransaction } from "../services/transactionService";

export default function EditTransactionForm({
  transaction,
  onTransactionUpdated,
  onCancel,
}) {
  const [title, setTitle] = useState(transaction.title);
  const [amount, setAmount] = useState(transaction.amount);
  const [type, setType] = useState(transaction.type);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Deskripsi transaksi wajib diisi.");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setError("Jumlah transaksi harus lebih dari 0.");
      return;
    }

    try {
      setLoading(true);

      const updatedData = {
        title: title.trim(),
        amount: Number(amount),
        type,
        date: transaction.date,
      };

      const updatedTransaction = await updateTransaction(
        transaction.id,
        updatedData
      );

      onTransactionUpdated(updatedTransaction);
    } catch (err) {
      setError("Gagal mengubah transaksi.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-form-container">
      <form onSubmit={handleSubmit}>
        <div className="form-input-group">
          <input
            type="text"
            className="form-input"
            placeholder="Deskripsi transaksi..."
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
            disabled={loading}
          />

          <input
            type="number"
            className="form-input"
            placeholder="Jumlah"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError("");
            }}
            disabled={loading}
          />

          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
            disabled={loading}
          >
            <option value="expense">Pengeluaran</option>
            <option value="income">Pemasukan</option>
          </select>
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="form-actions">
          <button
            type="submit"
            className="form-button"
            disabled={loading}
          >
            {loading ? "Menyimpan..." : "Simpan Perubahan"}
          </button>

          <button
            type="button"
            className="form-cancel-button"
            onClick={onCancel}
            disabled={loading}
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}
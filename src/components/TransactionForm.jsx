import { useState } from "react";
import { createTransaction } from "../services/transactionService";

export default function TransactionForm({ onTransactionAdded }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Validasi judul
    if (!title.trim()) {
      setError("Deskripsi transaksi wajib diisi.");
      return;
    }

    // Validasi jumlah
    if (!amount || Number(amount) <= 0) {
      setError("Jumlah transaksi harus lebih dari 0.");
      return;
    }

    try {
      setLoading(true);

      const newTransaction = {
        title: title.trim(),
        amount: Number(amount),
        type,
        date: new Date().toISOString().split("T")[0], // Format tanggal: YYYY-MM-DD 
      };

      console.log("Data transaksi baru:", newTransaction); // Log data transaksi baru untuk debugging

      const createdTransaction =
        await createTransaction(newTransaction);

      onTransactionAdded(createdTransaction);

      // Reset form
      setTitle("");
      setAmount("");
      setType("expense");
    } catch (err) {
      setError(
        "Gagal menambahkan transaksi. Silakan coba lagi."
      );

      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit}>
        <div className="form-grid">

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
            <option value="expense">
              Pengeluaran
            </option>

            <option value="income">
              Pemasukan
            </option>
          </select>

        </div>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="form-button"
          disabled={loading}
        >
          {loading
            ? "Menyimpan..."
            : "Simpan Transaksi"}
        </button>
      </form>
    </div>
  );
}
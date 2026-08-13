import { useEffect, useState } from "react";

import Header from "../components/Header";
import SummaryCard from "../components/SummaryCard";
import TransactionForm from "../components/TransactionForm";
import TransactionItem from "../components/TransactionItem";
import EditTransactionForm from "../components/EditTransactionForm";

import { getTransactions } from "../services/transactionService";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingTransaction, setEditingTransaction] =
    useState(null);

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
        setError("Gagal mengambil data transaksi.");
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

  const handleTransactionAdded = (newTransaction) => {
    setTransactions((prev) => [
      newTransaction,
      ...prev,
    ]);
  };

  const handleTransactionDeleted = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const handleTransactionUpdated = (
    updatedTransaction
  ) => {
    setTransactions((prev) =>
      prev.map((item) =>
        item.id === updatedTransaction.id
          ? updatedTransaction
          : item
      )
    );

    setEditingTransaction(null);
  };

  const incomeTotal = transactions
    .filter((item) => item.type === "income")
    .reduce(
      (total, item) =>
        total + Number(item.amount),
      0
    );

  const expenseTotal = transactions
    .filter((item) => item.type === "expense")
    .reduce(
      (total, item) =>
        total + Number(item.amount),
      0
    );

  const balanceTotal =
    incomeTotal - expenseTotal;

  return (
    <div className="dashboard-container">
      <Header
        title="DATA UANGCU"
        subtitle="Kelola pemasukan dan pengeluaranmu"
      />

      <div className="balance-grid">
        <SummaryCard
          label="Saldo"
          amount={balanceTotal}
        />

        <SummaryCard
          label="Pemasukan"
          amount={incomeTotal}
          type="income"
        />

        <SummaryCard
          label="Pengeluaran"
          amount={expenseTotal}
          type="expense"
        />
      </div>

      <TransactionForm
        onTransactionAdded={handleTransactionAdded}
      />

      {editingTransaction && (
        <EditTransactionForm
          transaction={editingTransaction}
          onTransactionUpdated={
            handleTransactionUpdated
          }
          onCancel={() =>
            setEditingTransaction(null)
          }
        />
      )}

      {loading && (
        <div className="empty-state">
          Memuat data transaksi...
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
            Belum ada transaksi.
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
                onEdit={() =>
                  setEditingTransaction(transaction)
                }
              />
            ))}
          </div>
        )}
    </div>
  );
}
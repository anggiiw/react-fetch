import { useEffect, useState } from "react";
import TransactionItem from "../components/TransactionItem";
import { getTransactions } from "../services/transactionService";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";

export default function History() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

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

  const handleTransactionDeleted = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  const filteredData = transactions.filter((trx) => {
    const title = trx.title || "";
    const matchesSearch = title
      .toLowerCase()
      .includes((debouncedSearch || "").toLowerCase());
    const matchesCategory = filterCategory ? trx.type === filterCategory : true;
    return matchesSearch && matchesCategory;
  });

  const sortedData = [...filteredData].sort((a, b) => {
    let valA = a[sortBy] ?? "";
    let valB = b[sortBy] ?? "";

    if (sortBy === "amount") {
      valA = Number(valA) || 0;
      valB = Number(valB) || 0;
      return sortOrder === "asc" ? valA - valB : valB - valA;
    } else if (sortBy === "date") {
      valA = valA ? new Date(valA).getTime() : 0;
      valB = valB ? new Date(valB).getTime() : 0;
      return sortOrder === "asc" ? valA - valB : valB - valA;
    } else {
      return sortOrder === "asc"
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    }
  });

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedData.slice(indexOfFirstItem, indexOfLastItem);

  const handleResetFilter = () => {
    setSearch("");
    setFilterCategory("");
    setSortBy("date");
    setSortOrder("desc");
    setCurrentPage(1);
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <h1>Riwayat Transaksi</h1>
        <p>Daftar seluruh transaksi DATA UANGCU</p>
      </div>

      {!loading && !error && (
        <Filter
          search={search}
          setSearch={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
          filterCategory={filterCategory}
          setFilterCategory={(val) => {
            setFilterCategory(val);
            setCurrentPage(1);
          }}
          sortBy={sortBy}
          setSortBy={(val) => {
            setSortBy(val);
            setCurrentPage(1);
          }}
          sortOrder={sortOrder}
          setSortOrder={(val) => {
            setSortOrder(val);
            setCurrentPage(1);
          }}
          onReset={handleResetFilter}
        />
      )}

      {loading && <div className="empty-state">Memuat riwayat transaksi...</div>}

      {error && !loading && <div className="empty-state">{error}</div>}

      {!loading && !error && transactions.length === 0 && (
        <div className="empty-state">Belum ada riwayat transaksi.</div>
      )}

      {!loading && !error && currentItems.length > 0 && (
        <div className="transaction-list">
          {currentItems.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onTransactionDeleted={handleTransactionDeleted}
              onEdit={() => {}}
            />
          ))}
        </div>
      )}

      {!loading && !error && transactions.length > 0 && currentItems.length === 0 && (
        <div className="empty-state">Transaksi tidak ditemukan.</div>
      )}

      {!loading && !error && (
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
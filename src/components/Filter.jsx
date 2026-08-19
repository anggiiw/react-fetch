export default function Filter({
  search,
  setSearch,
  filterCategory,
  setFilterCategory,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  onReset
}) {
  return (
    <div className="filter-container" style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="Cari transaksi..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', flex: '1' }}
      />

      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      >
        <option value="">Semua Tipe</option>
        <option value="income">Pemasukan (Income)</option>
        <option value="expense">Pengeluaran (Expense)</option>
      </select>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      >
        <option value="date">Tanggal</option>
        <option value="amount">Nominal</option>
        <option value="title">Nama Transaksi</option>
      </select>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      >
        <option value="desc">Terbaru / Terbesar / Z-A</option>
        <option value="asc">Terlama / Terkecil / A-Z</option>
      </select>

      <button
        onClick={onReset}
        style={{ padding: '8px 16px', borderRadius: '4px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}
      >
        Reset
      </button>
    </div>
  );
}
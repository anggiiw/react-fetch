export default function SummaryCard({ label, amount, type }) {
  const formattedAmount = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

  let colorClass = "";

  if (type === "income") colorClass = "positive";
  if (type === "expense") colorClass = "negative";

  return (
    <div className="summary-card">
      <div className="summary-label">{label}</div>

      <div className={`summary-value ${colorClass}`}>
        {formattedAmount}
      </div>
    </div>
  );
}
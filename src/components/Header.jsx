export default function Header({ title, subtitle }) {
  return (
    <header className="brand-header">
      <h1 className="brand-title">{title}</h1>
      <p className="brand-subtitle">{subtitle}</p>
    </header>
  );
}
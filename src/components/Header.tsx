export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h1 className="header-title">Best Amazon Finds 🔥</h1>
          <span className="header-badge">Affiliate</span>
        </div>
        <p className="header-subtitle">Curated deals, tested & trusted</p>
      </div>
    </header>
  );
}

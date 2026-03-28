import '../css/Header.css';

function Header({ activeTab, setActiveTab }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1>FIFA</h1>
        <button
          className={activeTab === 'leagues' ? 'active' : ''}
          onClick={() => setActiveTab('leagues')}
        >
          Лиги
        </button>
        <button
          className={activeTab === 'teams' ? 'active' : ''}
          onClick={() => setActiveTab('teams')}
        >
          Команды
        </button>
      </div>
    </header>
  );
}

export default Header;
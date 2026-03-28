import './App.css';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import LeaguesList from './components/LeaguesList';
import TeamsList from './components/TeamsList';
import LeagueMatches from './components/LeagueMatches';
import TeamMatches from './components/TeamMatches';
import Breadcrumbs from './components/Breadcrumbs';

function App() {
  const [activeTab, setActiveTab] = useState('leagues');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLeague, setSelectedLeague] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [breadcrumbItems, setBreadcrumbItems] = useState([]);

  useEffect(() => {
    if (selectedLeague) {
      setBreadcrumbItems([
        { name: 'Лиги', onClick: () => {
          setSelectedLeague(null);
          setActiveTab('leagues');
        } },
        { name: selectedLeague.name },
      ]);
    } else if (selectedTeam) {
      setBreadcrumbItems([
        { name: 'Команды', onClick: () => {
          setSelectedTeam(null);
          setActiveTab('teams');
        } },
        { name: selectedTeam.name },
      ]);
    } else {
      setBreadcrumbItems([]);
    }
  }, [selectedLeague, selectedTeam]);


  const handleLeagueSelect = (league) => {
    setSelectedLeague(league);
    setSelectedTeam(null);
  };


  const handleTeamSelect = (team) => {
    setSelectedTeam(team);
    setSelectedLeague(null);
  };


  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedLeague(null);
    setSelectedTeam(null);
    
  };

  
  return (
    <div className="app">
      <Header activeTab={activeTab} setActiveTab={handleTabChange} />
      {(selectedLeague || selectedTeam) && <Breadcrumbs items={breadcrumbItems} />}
      {!selectedLeague && !selectedTeam ? (
        <>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          {activeTab === 'leagues' ? (
            <LeaguesList searchTerm={searchTerm} onLeagueSelect={handleLeagueSelect} />
          ) : (
            <TeamsList searchTerm={searchTerm} onTeamSelect={handleTeamSelect} />
          )}
        </>
      ) : selectedLeague ? (
        <LeagueMatches league={selectedLeague} />
      ) : (
        <TeamMatches team={selectedTeam} />
      )}
    </div>
  );
}

export default App;
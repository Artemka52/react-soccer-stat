import { useState, useEffect } from 'react';
import '../css/LeaguesList.css';
import Pagination from './Pagination';

const API_KEY = process.env.REACT_APP_FOOTBALL_API_KEY;

const TeamsList = ({ searchTerm, onTeamSelect }) => {
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16;


  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await fetch(
          'https://cors-anywhere.herokuapp.com/https://api.football-data.org/v4/teams',
          { headers: { 'X-Auth-Token': API_KEY } }
        );
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setTeams(data.teams || []);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchTeams();
  }, []);


  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);


  if (error) return <div className="errorMessage">Ошибка: {error}</div>;

  
  const filteredTeams = teams.filter((team) =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredTeams.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTeams = filteredTeams.slice(startIndex, endIndex);

  return (
    <div>
      <div className="grid">
        {currentTeams.map((team) => (
          <div key={team.id} className="card" onClick={() => onTeamSelect(team)}>
            <div className="cardImage">
                <img src={team.crest} alt="нет изображения" className="emblem" />
            </div>
            <div className="cardContent">
              <h3 className="cardTitle">{team.name}</h3>
              <p className="cardCountry">{team.area?.name}</p>
            </div>
          </div>
        ))}
      </div>
      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      )}
    </div>
  );
};

export default TeamsList;
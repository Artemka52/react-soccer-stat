import { useState, useEffect } from 'react';
import '../css/LeaguesList.css';
import Pagination from './Pagination';

const API_KEY = process.env.REACT_APP_FOOTBALL_API_KEY;

const LeaguesList = ({ searchTerm, onLeagueSelect }) => {
  const [leagues, setLeagues] = useState([]);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16;

  useEffect(() => {
    const fetchLeagues = async () => {
      try {
        const response = await fetch(
          'https://cors-anywhere.herokuapp.com/https://api.football-data.org/v2/competitions/',
          {
            headers: { 'X-Auth-Token': API_KEY },
          }
        );
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setLeagues(data.competitions || []);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchLeagues();
  }, []);


  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  
  if (error) return <div className="errorMessage">Ошибка: {error}</div>;

  const filteredLeagues = leagues.filter((league) =>
    league.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredLeagues.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLeagues = filteredLeagues.slice(startIndex, endIndex);

  return (
    <div>
      <div className="grid">
        {currentLeagues.map((league) => (
          <div
            key={league.id}
            className="card"
            onClick={() => onLeagueSelect(league)} // клик по карточке
          >
            <div className="cardImage">
                <img src={league.emblemUrl} alt="нет изображения" className="emblem" />   
            </div>
            <div className="cardContent">
              <h3 className="cardTitle">{league.name}</h3>
              <p className="cardCountry">{league.area?.name}</p>
            </div>
          </div>
        ))}
      </div>
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default LeaguesList;
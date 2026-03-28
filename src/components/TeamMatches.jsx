import { useState, useEffect } from 'react';
import Pagination from './Pagination';
import DateFilter from './DateFilter'; 
import '../css/LeagueMatches.css';

const API_KEY = process.env.REACT_APP_FOOTBALL_API_KEY;


const TeamMatches = ({ team }) => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16;

  // Состояния для фильтра по датам
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');


  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://cors-anywhere.herokuapp.com/https://api.football-data.org/v4/teams/${team.id}/matches`,
          { 
            headers: { 'X-Auth-Token': API_KEY }
          }
        );
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setMatches(data.matches || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, [team.id]);


  useEffect(() => {
    setCurrentPage(1);
    setStartDate('');
    setEndDate('');
  }, [team.id]);


  const filterMatchesByDate = (matchesList) => {
    if (!startDate && !endDate) return matchesList;
    return matchesList.filter(match => {
      const matchDate = new Date(match.utcDate);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      if (start && end) return matchDate >= start && matchDate <= end;
      if (start) return matchDate >= start;
      if (end) return matchDate <= end;
      return true;
    });
  };


  const resetFilters = () => {
    setStartDate('');
    setEndDate('');
    setCurrentPage(1);
  };


  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return { date: `${day}.${month}.${year}`, time: `${hours}:${minutes}` };
  };


  const getStatusText = (status) => {
    switch (status) {
      case 'SCHEDULED': return 'Запланирован';
      case 'LIVE':  return 'Идёт матч';
      case 'IN_PLAY': return 'В игре';
      case 'PAUSED': return 'Пауза';
      case 'FINISHED': return 'Завершён';
      case 'POSTPONED': return 'Отложен';
      case 'SUSPENDED': return 'Приостановлен';
      case 'CANCELED': return 'Отменён';
      case 'TIMED': return 'Запланирован';
      default: return status || '—';
    }
  };

  
  const formatScore = (match) => {
  const fullTime = match.score?.fullTime;
  const extraTime = match.score?.extraTime;
  const penalties = match.score?.penalties;

  // Проверяем существование объекта и наличие ненулевых значений
  const full = (fullTime && fullTime.home !== null && fullTime.away !== null) 
    ? `${fullTime.home}:${fullTime.away}` 
    : '';
  const extra = (extraTime && extraTime.home !== null && extraTime.away !== null) 
    ? `${extraTime.home}:${extraTime.away}` 
    : '';
  const penalty = (penalties && penalties.home !== null && penalties.away !== null) 
    ? `${penalties.home}:${penalties.away}` 
    : '';

  let result = full;
  if (extra) result += ` (${extra})`;
  if (penalty) result += ` (${penalty})`;
  return result || '';
  };

  if (loading) return <div className="loading">Загрузка матчей...</div>;
  if (error) return <div className="errorMessage">Ошибка: {error}</div>;

  const filteredMatches = filterMatchesByDate(matches);
  const totalPages = Math.ceil(filteredMatches.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentMatches = filteredMatches.slice(startIndex, endIndex);

  return (
    <div className="matches-container">
      
      <DateFilter
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onReset={resetFilters}
      />

      {filteredMatches.length === 0 ? (
        <p className="no-matches">Нет доступных матчей для этой команды за выбранный период.</p>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="matches-table">
              <thead>
                <tr>
                  <th>Дата</th>
                  <th>Время</th>
                  <th>Статус</th>
                  <th>Матч</th>
                  <th>Счёт (осн. вр. / доп. время / пенальти)</th>
                </tr>
              </thead>
              <tbody>
                {currentMatches.map((match) => {
                  const { date, time } = formatDateTime(match.utcDate);
                  const homeTeam = match.homeTeam?.name || 'Неизвестно';
                  const awayTeam = match.awayTeam?.name || 'Неизвестно';
                  return (
                    <tr key={match.id}>
                      <td>{date}</td>
                      <td>{time}</td>
                      <td>{getStatusText(match.status)}</td>
                      <td>{homeTeam} – {awayTeam}</td>
                      <td>{formatScore(match)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {totalPages > 1 && (
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          )}
        </>
      )}
    </div>
  );
};

export default TeamMatches;
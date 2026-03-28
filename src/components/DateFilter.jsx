
const DateFilter = ({ startDate, endDate, onStartDateChange, onEndDateChange, onReset }) => {
  return (
    <div className="date-filter">
      <div className="filter-controls">
        <div className="filter-group">
          <label>С</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>По</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
          />
        </div>
        <button onClick={onReset} className="reset-button">
          Сбросить
        </button>
      </div>
    </div>
  );
};

export default DateFilter;
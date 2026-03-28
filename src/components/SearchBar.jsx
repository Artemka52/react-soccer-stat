import '../css/SearchBar.css';
const SearchBar = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Поиск..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="search-bar"
    />
  );
};

export default SearchBar;
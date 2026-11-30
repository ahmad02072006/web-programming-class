import PropTypes from "prop-types";
function FilterBar({ options, selected, onSelect }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter by tag">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          aria-pressed={opt === selected}
          onClick={() => onSelect(opt)}
          className={opt === selected ? "active" : ""}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
FilterBar.propTypes = {
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};
export default FilterBar;
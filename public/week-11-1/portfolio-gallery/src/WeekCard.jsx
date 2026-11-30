import PropTypes from "prop-types";

function WeekCard({ week }) {
  return (
    <article className="card">
      <span className="badge">{week.tag}</span>
      <h3>{week.title}</h3>
      <p className="desc">{week.info}</p>
      <div className="links">
        {week.links.map((link, index) => (
          <a
            className={`btn${index === 0 ? " primary" : ""}`}
            href={link.url}
            key={link.url}
            target="_blank"
            rel="noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}

WeekCard.propTypes = {
  week: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    tag: PropTypes.string.isRequired,
    info: PropTypes.string.isRequired,
    links: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        url: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
};

export default WeekCard;

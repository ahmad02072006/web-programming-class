import PropTypes from "prop-types";
import Section from "./Section";
import WeekCard from "./WeekCard";

function WeekGallery({ weeks }) {
  return (
    <Section
      title="Course Weeks"
      subtitle="Open any week's tasks and explore the projects."
    >
      {weeks.length === 0 ? (
        <p className="empty">No weeks match</p>
      ) : (
        <div className="list">
          {weeks.map((week) => (
            <WeekCard week={week} key={week.id} />
          ))}
        </div>
      )}
    </Section>
  );
}

WeekGallery.propTypes = {
  weeks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      tag: PropTypes.string.isRequired,
      info: PropTypes.string.isRequired,
      links: PropTypes.array.isRequired,
    }),
  ).isRequired,
};

export default WeekGallery;

import PropTypes from "prop-types";

const Timeline = ({ startDay, endDay, dayWidth = 34 }) => {
  function getFormattedWeekRanges(start, end) {
    const results = [];
    let currentStart = new Date(start);

    const formatter = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
    });

    while (currentStart <= end) {
      let weekDays = [];
      let weekStartRef = new Date(currentStart);
      let weekEndRef = new Date(currentStart);

      for (let i = 0; i < 7; i++) {
        if (currentStart > end) break;
        const dayStr = currentStart.getDate().toString().padStart(2, "0");
        weekDays.push(dayStr);
        weekEndRef = new Date(currentStart);
        currentStart.setDate(currentStart.getDate() + 1);
      }

      const rangeLabel = `${formatter.format(weekStartRef)} - ${formatter.format(weekEndRef)}`;

      results.push({
        weekRange: rangeLabel,
        day: weekDays,
      });
    }
    return results;
  }

  const weekRanges = getFormattedWeekRanges(startDay, endDay);

  return (
    <div className="timeline-container">
      {weekRanges?.map((weekObj, weekIndex) => (
        <div key={`week-container-${weekIndex}`} className="week-container">
          <div className="week-range">
            <p>{weekObj.weekRange}</p>
          </div>
          <div className="day-container">
            {weekObj?.day?.map((day, dayIndex) => (
              <div
                className={`day ${dayIndex === 5 || dayIndex === 6 ? "weekend" : ""}`}
                key={`day-${weekIndex}-${dayIndex}`}
                style={{ width: dayWidth }}
              >
                <p className="day-text">{day}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
Timeline.propTypes = {
  startDay: PropTypes.string.isRequired,
  endDay: PropTypes.string.isRequired,
  dayWidth: PropTypes.number,
};
export default Timeline;

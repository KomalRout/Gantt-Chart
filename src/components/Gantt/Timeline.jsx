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
    <div className="flex min-h-screen flex-row">
      {weekRanges?.map((weekObj, weekIndex) => (
        <div key={`week-container-${weekIndex}`} className="flex flex-col">
          <div className="flex h-[34px] w-full items-center justify-center border-b border-r border-black/20 bg-indigo-50 text-xs font-medium text-slate-700">
            <p>{weekObj.weekRange}</p>
          </div>
          <div className="flex h-full flex-row items-center">
            {weekObj?.day?.map((day, dayIndex) => (
              <div
                className={`flex flex-col border-r border-black/10 ${
                  dayIndex === 5 || dayIndex === 6 ? "bg-indigo-50" : "bg-white"
                }`}
                key={`day-${weekIndex}-${dayIndex}`}
                style={{ width: dayWidth, height: "100%" }}
              >
                <p className="flex h-[34px] w-full items-center justify-center border-b border-black/10 text-center text-xs text-slate-600">
                  {day}
                </p>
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

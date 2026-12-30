import PropTypes from "prop-types";

const Timeline = ({ startDay, endDay, dayWidth = 34, onDropDate }) => {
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
  const timelineWidth =
    weekRanges.reduce((total, week) => total + week.day.length, 0) * dayWidth;

  return (
    <div
      className="flex min-h-screen flex-row"
      style={{ width: timelineWidth, minWidth: timelineWidth }}
      onDragOver={(event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
      }}
      onDrop={(event) => {
        event.preventDefault();
        const bounds = event.currentTarget.getBoundingClientRect();
        const dayOffset = Math.floor(
          (event.clientX - bounds.left) / dayWidth,
        );
        const droppedDate = new Date(startDay);
        droppedDate.setDate(droppedDate.getDate() + dayOffset);
        const date = [
          droppedDate.getFullYear(),
          String(droppedDate.getMonth() + 1).padStart(2, "0"),
          String(droppedDate.getDate()).padStart(2, "0"),
        ].join("-");
        onDropDate?.(date, event);
      }}
    >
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
  startDay: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.instanceOf(Date),
  ]).isRequired,
  endDay: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.instanceOf(Date),
  ]).isRequired,
  dayWidth: PropTypes.number,
  onDropDate: PropTypes.func,
};
export default Timeline;

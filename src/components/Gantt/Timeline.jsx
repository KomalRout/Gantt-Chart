const Timeline = () => {
  //   function daysToMilliseconds(days) {
  //     return days * 24 * 60 * 60 * 1000;
  //   }

  const timeRange = {
    fromSelectYear: "2025",
    fromSelectMonth: "11",
    fromSelectDay: "1",
    toSelectYear: new Date().getFullYear().toString(),
    toSelectMonth: new Date().getMonth().toString(),
    toSelectDay: new Date().getDate().toString(),
  };
  console.log(timeRange);
  const startMonth = new Date(
    parseInt(timeRange.fromSelectYear),
    timeRange.fromSelectMonth,
  );
  const endMonth = new Date(
    parseInt(timeRange.toSelectYear),
    timeRange.toSelectMonth,
  );

  const startDay = new Date(
    parseInt(timeRange.fromSelectYear),
    timeRange.fromSelectMonth,
    timeRange.fromSelectDay,
  );
  const endDay = new Date(
    parseInt(timeRange.toSelectYear),
    timeRange.toSelectMonth,
    timeRange.toSelectDay,
  );
  let month = new Date(startMonth);
  console.log("startDay: ", startDay);
  console.log("endDay: ", endDay);
  console.log("startMonth: ", startMonth);
  console.log("endMonth: ", endMonth);
  console.log("dayDiff: ", dayDiff(new Date(startDay), new Date(endDay)));

  function dayDiff(startDate, endDate) {
    const difference =
      new Date(endDate).getTime() - new Date(startDate).getTime();
    const days = Math.ceil(difference / (1000 * 3600 * 24)) + 1;
    return days;
  }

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

      // Loop for 7 days or until the global end date is reached
      for (let i = 0; i < 7; i++) {
        if (currentStart > end) break;

        // Extract only the day part ("01", "25", etc.)
        const dayStr = currentStart.getDate().toString().padStart(2, "0");
        weekDays.push(dayStr);

        // Record the last date of this specific week for the label
        var weekEndRef = new Date(currentStart);
        currentStart.setDate(currentStart.getDate() + 1);
      }

      // Format: "Dec 25 - Dec 31"
      const rangeLabel = `${formatter.format(weekStartRef)} - ${formatter.format(weekEndRef)}`;

      results.push({
        weekRange: rangeLabel,
        day: weekDays,
      });
    }
    return results;
  }

  //console.log("weekRange: ", getFormattedWeekRanges(startDay, endDay));
  const weekRanges = getFormattedWeekRanges(startDay, endDay);

  console.table("numMonths: ", month, weekRanges);
  return (
    <div className="timeline-container">
      {weekRanges?.map((weekObj, index) => (
        <div key={`week-container-${index}`} className="week-container">
          <div key={`week-range-${index}`} className="week-range">
            <p>{weekObj.weekRange}</p>
          </div>
          <div className="day-container">
            {weekObj?.day?.map((day, dayIndex) => (
              <div
                className={`day ${dayIndex === 5 || dayIndex === 6 ? "weekend" : ""}`}
                key={`day-${day}`}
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

export default Timeline;

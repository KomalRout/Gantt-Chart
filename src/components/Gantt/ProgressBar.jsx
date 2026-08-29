import PropTypes from "prop-types";

const LEFT_HEADER_HEIGHT = 84;
const TASK_ROW_HEIGHT = 40;
const SUBTASK_ROW_HEIGHT = 34;

const dayDiff = (a, b) =>
  Math.round((new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24));

const ProgressBar = ({ tasks, startDay, dayWidth = 34 }) => {
  let cumulativeTop = LEFT_HEADER_HEIGHT;
  const bars = [];

  tasks.forEach((task) => {
    if (!task.startDate || !task.endDate) {
      cumulativeTop += TASK_ROW_HEIGHT;
      return;
    }

    const offsetDays = dayDiff(startDay, task.startDate);
    const spanDays = dayDiff(task.startDate, task.endDate) + 1;

    bars.push(
      <div
        key={task.id || task.taskName}
        className="absolute pointer-events-auto"
        style={{
          top: cumulativeTop,
          left: offsetDays * dayWidth,
          width: Math.max(spanDays * dayWidth, dayWidth),
          height: TASK_ROW_HEIGHT,
        }}
      >
        <div
          className="relative flex h-6 items-center rounded-full shadow-sm"
          style={{ backgroundColor: `${task.color || "#6366F1"}33` }}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: `${task.progress || 0}%`,
              backgroundColor: task.color || "#6366F1",
            }}
          />
          <span className="relative z-10 whitespace-nowrap pl-2.5 text-[11px] font-medium text-white">
            {task.taskName}
          </span>
        </div>
      </div>,
    );

    cumulativeTop += TASK_ROW_HEIGHT;

    if (task.isOpen && task.subTask?.length) {
      task.subTask.forEach((sub, i) => {
        if (!sub.startDate || !sub.endDate) {
          cumulativeTop += SUBTASK_ROW_HEIGHT;
          return;
        }

        const subOffset = dayDiff(startDay, sub.startDate);
        const subSpan = dayDiff(sub.startDate, sub.endDate) + 1;

        bars.push(
          <div
            key={`${task.id || task.taskName}-sub-${i}`}
            className="absolute pointer-events-auto"
            style={{
              top: cumulativeTop,
              left: subOffset * dayWidth,
              width: Math.max(subSpan * dayWidth, dayWidth),
              height: SUBTASK_ROW_HEIGHT,
            }}
          >
            <div
              className="relative flex items-center rounded-full"
              style={{
                backgroundColor: `${sub.color || "#6366F1"}33`,
                height: 18,
              }}
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  width: `${sub.progress || 0}%`,
                  backgroundColor: sub.color || "#6366F1",
                }}
              />
            </div>
          </div>,
        );

        cumulativeTop += SUBTASK_ROW_HEIGHT;
      });
    }
  });

  return (
    <div className="absolute inset-y-0 left-0 h-full pointer-events-none">
      {bars}
    </div>
  );
};

ProgressBar.propTypes = {
  tasks: PropTypes.array.isRequired,
  startDay: PropTypes.string.isRequired,
  dayWidth: PropTypes.number,
};
export default ProgressBar;

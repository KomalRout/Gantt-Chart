import PropTypes from "prop-types";

const LEFT_HEADER_HEIGHT = 84; // .task-bar-title (34) + .task-bar-desc (50)
const TASK_ROW_HEIGHT = 40; // .task-title
const SUBTASK_ROW_HEIGHT = 34; // .task-subTask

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
        className="gantt-bar-row"
        style={{
          top: cumulativeTop,
          left: offsetDays * dayWidth,
          width: Math.max(spanDays * dayWidth, dayWidth),
          height: TASK_ROW_HEIGHT,
        }}
      >
        <div
          className="gantt-bar"
          style={{ backgroundColor: `${task.color || "#6366F1"}33` }}
        >
          <div
            className="gantt-bar-fill"
            style={{
              width: `${task.progress || 0}%`,
              backgroundColor: task.color || "#6366F1",
            }}
          />
          <span className="gantt-bar-label">{task.taskName}</span>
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
            className="gantt-bar-row"
            style={{
              top: cumulativeTop,
              left: subOffset * dayWidth,
              width: Math.max(subSpan * dayWidth, dayWidth),
              height: SUBTASK_ROW_HEIGHT,
            }}
          >
            <div
              className="gantt-bar"
              style={{
                backgroundColor: `${sub.color || "#6366F1"}33`, // 👈 sub.color, not task.color
                height: 18,
              }}
            >
              <div
                className="gantt-bar-fill"
                style={{
                  width: `${sub.progress || 0}%`,
                  backgroundColor: sub.color || "#6366F1", // 👈 sub.color, not task.color
                }}
              />
            </div>
          </div>,
        );

        cumulativeTop += SUBTASK_ROW_HEIGHT;
      });
    }
  });

  return <div className="gantt-bars-overlay">{bars}</div>;
};

ProgressBar.propTypes = {
  tasks: PropTypes.array.isRequired,
  startDay: PropTypes.string.isRequired,
  dayWidth: PropTypes.number,
};
export default ProgressBar;

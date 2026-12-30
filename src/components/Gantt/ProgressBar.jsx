import PropTypes from "prop-types";
import { useRef, useState } from "react";

const LEFT_HEADER_HEIGHT = 84;
const TASK_ROW_HEIGHT = 40;
const SUBTASK_ROW_HEIGHT = 34;

const dayDiff = (a, b) =>
  Math.round((new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24));

const ProgressBar = ({ tasks, startDay, dayWidth = 34, onProgressChange }) => {
  let cumulativeTop = LEFT_HEADER_HEIGHT;
  const bars = [];
  const [activeProgress, setActiveProgress] = useState({});
  const activeDrag = useRef(null);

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
        const subtaskKey = `${task.id || task.taskName}-sub-${i}`;
        const subtaskProgress =
          activeProgress[subtaskKey] ?? sub.progress ?? 0;

        bars.push(
          <div
            key={subtaskKey}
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
                  width: `${subtaskProgress}%`,
                  backgroundColor: sub.color || "#6366F1",
                }}
              />
              <button
                type="button"
                aria-label={`Adjust progress for ${sub.taskName || sub.subTaskName || "subtask"}`}
                title={`${subtaskProgress}% complete`}
                className="absolute top-1/2 h-4 w-4 -translate-y-1/2 -translate-x-1/2 cursor-ew-resize rounded-full border-2 border-white shadow"
                style={{
                  left: `${subtaskProgress}%`,
                  backgroundColor: sub.color || "#6366F1",
                }}
                onPointerDown={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  event.currentTarget.setPointerCapture(event.pointerId);
                  activeDrag.current = {
                    key: subtaskKey,
                    taskId: task.id,
                    subtaskIndex: i,
                    progress: subtaskProgress,
                  };
                  setActiveProgress((previous) => ({
                    ...previous,
                    [subtaskKey]: subtaskProgress,
                  }));
                }}
                onPointerMove={(event) => {
                  if (activeDrag.current?.key !== subtaskKey) return;
                  const track = event.currentTarget.parentElement;
                  if (!track) return;
                  const rect = track.getBoundingClientRect();
                  const rawProgress =
                    ((event.clientX - rect.left) / rect.width) * 100;
                  const progress = Math.max(
                    0,
                    Math.min(100, Math.round(rawProgress)),
                  );
                  activeDrag.current.progress = progress;
                  setActiveProgress((previous) => ({
                    ...previous,
                    [subtaskKey]: progress,
                  }));
                }}
                onPointerUp={(event) => {
                  if (activeDrag.current?.key !== subtaskKey) return;
                  const drag = activeDrag.current;
                  event.currentTarget.releasePointerCapture(event.pointerId);
                  activeDrag.current = null;
                  onProgressChange?.(
                    drag.taskId,
                    drag.subtaskIndex,
                    drag.progress,
                  );
                  setActiveProgress((previous) => {
                    const next = { ...previous };
                    delete next[subtaskKey];
                    return next;
                  });
                }}
                onPointerCancel={() => {
                  if (activeDrag.current?.key !== subtaskKey) return;
                  activeDrag.current = null;
                  setActiveProgress((previous) => {
                    const next = { ...previous };
                    delete next[subtaskKey];
                    return next;
                  });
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
  startDay: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.instanceOf(Date),
  ]).isRequired,
  dayWidth: PropTypes.number,
  onProgressChange: PropTypes.func,
};
export default ProgressBar;

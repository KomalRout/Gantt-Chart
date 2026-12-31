import { useMemo } from "react";
import PropTypes from "prop-types";
import TaskList from "./TaskList";
import Timeline from "./Timeline";
import ProgressBar from "./ProgressBar";
import { useToast } from "../ToastContainer/toast";
import { updateTaskInFireStore } from "../../services/taskService";

const DAY_WIDTH = 34;
const SUBTASK_DRAG_TYPE = "application/x-gantt-subtask";

const addDaysToDate = (date, days) => {
  const [year, month, day] = date.split("-").map(Number);
  const result = new Date(year, month - 1, day + days);
  return [
    result.getFullYear(),
    String(result.getMonth() + 1).padStart(2, "0"),
    String(result.getDate()).padStart(2, "0"),
  ].join("-");
};

const GanttChart = ({ tasks, setTasks }) => {
  const { showToast } = useToast();

  const { startDay, endDay } = useMemo(() => {
    const allDates = [];

    tasks.forEach((task) => {
      if (task.startDate) allDates.push(new Date(task.startDate));
      if (task.endDate) allDates.push(new Date(task.endDate));
      task.subTask?.forEach((sub) => {
        if (sub.startDate) allDates.push(new Date(sub.startDate));
        if (sub.endDate) allDates.push(new Date(sub.endDate));
      });
    });

    if (allDates.length === 0) {
      const today = new Date();
      return {
        startDay: new Date(today.getFullYear(), today.getMonth(), 1),
        endDay: new Date(today.getFullYear(), today.getMonth() + 1, 0),
      };
    }

    const minDate = new Date(Math.min(...allDates));
    const maxDate = new Date(Math.max(...allDates));

    const padded_start = new Date(minDate);
    padded_start.setDate(padded_start.getDate() - 3);
    const padded_end = new Date(maxDate);
    padded_end.setDate(padded_end.getDate() + 7);

    return { startDay: padded_start, endDay: padded_end };
  }, [tasks]);

  const handleSubtaskDrop = async (date, event) => {
    const draggedSubtask = event.dataTransfer.getData(SUBTASK_DRAG_TYPE);
    if (!draggedSubtask) return;

    let taskId;
    let subtaskIndex;
    try {
      ({ taskId, subtaskIndex } = JSON.parse(draggedSubtask));
    } catch (error) {
      console.error("Invalid subtask drag data:", error);
      showToast("Unable to schedule this subtask.", "error");
      return;
    }

    const parentTask = tasks.find((task) => task.id === taskId);
    const subtask = parentTask?.subTask?.[subtaskIndex];
    if (!parentTask || !subtask) {
      showToast("Unable to find this subtask.", "error");
      return;
    }

    const durationDays =
      subtask.startDate && subtask.endDate
        ? Math.max(
            1,
            Math.round(
              (new Date(subtask.endDate) - new Date(subtask.startDate)) /
                (24 * 60 * 60 * 1000),
            ) + 1,
          )
        : 1;
    const updatedSubtask = {
      ...subtask,
      startDate: date,
      endDate: addDaysToDate(date, durationDays - 1),
    };

    if (
      (parentTask.startDate && updatedSubtask.startDate < parentTask.startDate) ||
      (parentTask.endDate && updatedSubtask.endDate > parentTask.endDate)
    ) {
      showToast(
        "Subtask dates must stay within the parent task range.",
        "error",
      );
      return;
    }
    const updatedSubtasks = parentTask.subTask.map((item, index) =>
      index === subtaskIndex ? updatedSubtask : item,
    );

    try {
      if (parentTask.id) {
        await updateTaskInFireStore(parentTask.id, {
          subTask: updatedSubtasks,
        });
      }
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === parentTask.id
            ? { ...task, subTask: updatedSubtasks }
            : task,
        ),
      );
      showToast("Subtask scheduled successfully!", "success");
    } catch (error) {
      console.error("Failed to schedule subtask:", error);
      showToast("Failed to schedule subtask.", "error");
    }
  };

  const handleSubtaskProgressChange = async (
    taskId,
    subtaskIndex,
    progress,
  ) => {
    const parentTask = tasks.find((task) => task.id === taskId);
    if (!parentTask?.subTask?.[subtaskIndex]) return;

    const updatedSubtasks = parentTask.subTask.map((subtask, index) =>
      index === subtaskIndex ? { ...subtask, progress } : subtask,
    );

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, subTask: updatedSubtasks } : task,
      ),
    );

    try {
      await updateTaskInFireStore(taskId, { subTask: updatedSubtasks });
      showToast("Subtask progress updated!", "success");
    } catch (error) {
      console.error("Failed to update subtask progress:", error);
      showToast("Failed to update subtask progress.", "error");
    }
  };

  return (
    <div className="relative m-5 flex overflow-x-hidden border border-slate-300">
      <TaskList tasks={tasks} setTasks={setTasks} />
      <div className="relative w-[70%] overflow-x-auto">
        <Timeline
          startDay={startDay}
          endDay={endDay}
          dayWidth={DAY_WIDTH}
          onDropDate={handleSubtaskDrop}
        />
        <ProgressBar
          tasks={tasks}
          startDay={startDay}
          dayWidth={DAY_WIDTH}
          onProgressChange={handleSubtaskProgressChange}
        />
      </div>
    </div>
  );
};

GanttChart.propTypes = {
  tasks: PropTypes.array.isRequired,
  setTasks: PropTypes.func.isRequired,
};

export default GanttChart;

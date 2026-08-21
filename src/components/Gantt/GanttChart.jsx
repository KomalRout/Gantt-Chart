import TaskList from "./TaskList";
import Timeline from "./Timeline";
import "./gantt.css";
const GanttChart = () => {
  return (
    <div className="gantt-container">
      <TaskList />
      <Timeline />
    </div>
  );
};

export default GanttChart;

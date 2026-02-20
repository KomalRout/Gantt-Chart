import TaskBar from "./TaskBar";
import Timeline from "./Timeline";
import "./gantt.css";
const GanttChart = () => {
  return (
    <div className="gantt-container">
      <TaskBar />
      <Timeline />
    </div>
  );
};

export default GanttChart;

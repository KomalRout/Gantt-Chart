import TaskHeader from "../components/TaskHeader/TaskHeader";
import GanttChart from "../components/Gantt/GanttChart";
import "./dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <TaskHeader />
      <GanttChart />
    </div>
  );
};

export default Dashboard;

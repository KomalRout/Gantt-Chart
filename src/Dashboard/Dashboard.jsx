import TaskHeader from "../components/TaskHeader/TaskHeader";
import GanttChart from "../components/Gantt/GanttChart";

const Dashboard = () => {
  return (
    <div className="flex flex-col">
      <TaskHeader />
      <GanttChart />
    </div>
  );
};

export default Dashboard;

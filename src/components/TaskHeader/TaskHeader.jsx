import { useState } from "react";
import "./taskHeader.css";
import UserProfile from "../UserProfile/UserProfile";
import NewTaskModal from "../Tasks/NewTaskModal";
import { useHandleTasks } from "../../hooks/useHandleTasks";
import { useDispatch, useSelector } from "react-redux";
import { setAutoScheduleEnabled } from "../slice/useTasksSlice";

const TaskHeader = () => {
  const autoScheduleEnabled = useSelector(
    (state) => state.tasks.autoScheduleEnabled,
  );
  const [openNewTaskForm, setOpenNewTaskForm] = useState(false);
  const { handleSaveTask } = useHandleTasks();
  const dispatch = useDispatch();

  const saveTask = async (newTask) => {
    try {
      await handleSaveTask(newTask);
      setOpenNewTaskForm(false);
    } catch (error) {
      console.error("Failed to save task:", error);
    }
  };
  console.log("Auto Schedule Enabled:", autoScheduleEnabled);
  return (
    <div className="task-header-container">
      <div className="task-left-content">
        <button
          className="new-task-btn"
          onClick={() => setOpenNewTaskForm(true)}
        >
          + New Task
        </button>
        <div className="auto-sche-btn">
          <p>Auto Schedule Adjustment</p>
          <button
            className={`toggle-btn ${autoScheduleEnabled ? "toggled" : ""}`}
            onClick={() =>
              dispatch(setAutoScheduleEnabled(!autoScheduleEnabled))
            }
          >
            <div className="thumb"></div>
          </button>
        </div>
      </div>
      <UserProfile />
      {openNewTaskForm && (
        <NewTaskModal
          title="New Task"
          open={openNewTaskForm}
          cancel={() => setOpenNewTaskForm(false)}
          onSave={(newTask) => saveTask(newTask)}
        />
      )}
    </div>
  );
};

export default TaskHeader;

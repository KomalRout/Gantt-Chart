import { useState } from "react";
import "./taskHeader.css";
import UserProfile from "../UserProfile/UserProfile";
import NewTaskModal from "../Tasks/NewTaskModal";
import { useHandleTasks } from "../../hooks/useHandleTasks";

const TaskHeader = () => {
  const [toggle, setToggle] = useState(false);
  const [openNewTaskForm, setOpenNewTaskForm] = useState(false);
  const { handleSaveTask } = useHandleTasks();

  const saveTask = async (newTask) => {
    try {
      await handleSaveTask(newTask);
      setOpenNewTaskForm(false);
    } catch (error) {
      console.error("Failed to save task:", error);
    }
  };

  return (
    <div className="task-header-container">
      <div className="task-left-content">
        <button
          className="new-task-btn"
          onClick={() => setOpenNewTaskForm(true)}
        >
          + New Task
        </button>
        <button className="import-export-btn">Import/Export</button>
        <div className="auto-sche-btn">
          <p>Auto Schedule Adjustment</p>
          <button
            className={`toggle-btn ${toggle ? "toggled" : ""}`}
            onClick={() => setToggle(!toggle)}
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

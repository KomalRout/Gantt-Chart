import { useState } from "react";
import UserProfile from "../UserProfile/UserProfile";
import NewTaskModal from "../Tasks/NewTaskModal";
import { useHandleTasks } from "../../hooks/useHandleTasks";
import { useDispatch, useSelector } from "react-redux";
import { setAutoScheduleEnabled } from "../slice/useTasksSlice";
import { useToast } from "../ToastContainer/ToastContext";
import PropTypes from "prop-types";

const TaskHeader = ({ setTasks }) => {
  const autoScheduleEnabled = useSelector(
    (state) => state.tasks.autoScheduleEnabled,
  );
  const [openNewTaskForm, setOpenNewTaskForm] = useState(false);
  const { handleSaveTask } = useHandleTasks();
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const saveTask = async (newTask) => {
    try {
      const savedTask = await handleSaveTask(newTask);
      if (savedTask?.id) {
        setTasks((previousTasks) => [
          ...previousTasks,
          { ...savedTask, isOpen: false },
        ]);
      }
      setOpenNewTaskForm(false);
      showToast("Task saved successfully!", "success");
    } catch (error) {
      console.error("Failed to save task:", error);
      showToast("Failed to save task.", "error");
    }
  };

  return (
    <div className="relative flex items-center">
      <div className="relative left-0 flex h-[105px] w-full items-center gap-5 p-5">
        <button
          className="h-10 w-[128px] rounded-xl border border-indigo-600 bg-indigo-600 text-indigo-50 transition hover:bg-indigo-500"
          onClick={() => setOpenNewTaskForm(true)}
        >
          + New Task
        </button>
        <div className="flex h-10 w-[279px] items-center gap-2.5 rounded-xl border border-black/20 px-3">
          <p className="text-sm text-slate-700">Auto Schedule Adjustment</p>
          <button
            type="button"
            className={`relative h-5 w-12 cursor-pointer rounded-full border border-black/10 shadow-sm transition-colors duration-200 ${
              autoScheduleEnabled ? "bg-indigo-200" : "bg-indigo-50"
            }`}
            onClick={() =>
              dispatch(setAutoScheduleEnabled(!autoScheduleEnabled))
            }
            aria-label="Toggle auto schedule"
          >
            <div
              className={`absolute top-[9%] h-[15px] w-[15px] rounded-full bg-indigo-600 transition-all duration-150 ${
                autoScheduleEnabled ? "left-[30px]" : "left-[3px]"
              }`}
            />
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

TaskHeader.propTypes = {
  setTasks: PropTypes.func.isRequired,
};

export default TaskHeader;

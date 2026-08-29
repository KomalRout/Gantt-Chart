import { useState } from "react";
import NewTaskModal from "../Tasks/NewTaskModal";
import {
  deleteTaskFromFireStore,
  updateTaskInFireStore,
} from "../../services/taskService";
import { useHandleTasks } from "../../hooks/useHandleTasks";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import {
  cascadeToLaterTasks,
  getDeltaDays,
  shiftSubtasks,
} from "../../utils/helpers/scheduleAdjustment";

const TaskList = ({ tasks, setTasks }) => {
  const [openNewTaskForm, setOpenNewTaskForm] = useState(false);
  const [taskId, setTaskId] = useState(null);
  const [openEditTaskForm, setOpenEditTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const autoScheduleEnabled = useSelector(
    (state) => state.tasks.autoScheduleEnabled,
  );

  const { handleSaveSubtask } = useHandleTasks();

  const handleToggle = (index) => {
    setTasks((prev) =>
      prev?.map((item, i) =>
        i === index ? { ...item, isOpen: !item.isOpen } : item,
      ),
    );
  };

  const handleSaveTask = async (newSubtask) => {
    try {
      const savedTask = await handleSaveSubtask(taskId, newSubtask);
      console.log("Subtask saved:", savedTask);
      setOpenNewTaskForm(false);
    } catch (error) {
      console.error("Failed to save task:", error);
    }
  };

  const handleEditTask = async (updatedTask) => {
    try {
      const { id, ...fieldsToUpdate } = updatedTask;
      const originalTask = tasks.find((t) => t.id === id);
      const taskIndex = tasks.findIndex((t) => t.id === id);
      if (
        autoScheduleEnabled &&
        originalTask?.endDate !== updatedTask.endDate
      ) {
        const deltaDays = getDeltaDays(
          originalTask.endDate,
          updatedTask.endDate,
        );

        // 1. Shift this task's own subtasks so they stay aligned with the new dates
        fieldsToUpdate.subTask = shiftSubtasks(originalTask.subTask, deltaDays);

        // Write the edited task first
        await updateTaskInFireStore(id, fieldsToUpdate);

        // 2. Cascade the shift to every task that comes after it in the list
        const shiftedLaterTasks = cascadeToLaterTasks(
          tasks,
          taskIndex,
          deltaDays,
        );
        const updatePromises = shiftedLaterTasks
          .filter((t, i) => i > taskIndex)
          .map((t) =>
            updateTaskInFireStore(t.id, {
              startDate: t.startDate,
              endDate: t.endDate,
              subTask: t.subTask,
            }),
          );
        await Promise.all(updatePromises);
      } else {
        await updateTaskInFireStore(id, fieldsToUpdate);
      }
      setOpenEditTaskForm(false);
      setEditingTask(null);
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );
    if (!confirmed) return;
    try {
      await deleteTaskFromFireStore(taskId);
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };
  console.log(editingTask, "editingTask");
  return (
    <div className="task-bar-container">
      <div className="task-bar-title">Task Name</div>
      <div className="task-bar-desc">
        <p>Tasks</p>
      </div>
      {tasks?.map((task, index) => {
        let subTask = task?.subTask;
        return (
          <div key={`task-${index + 1}`}>
            <button className="task-title" onClick={() => handleToggle(index)}>
              <img
                src="/public/assets/chevron-down.svg"
                alt="dropdown"
                style={{
                  transform: task?.isOpen ? "rotate(0deg)" : "rotate(180deg)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
              />
              <p>{task.taskName}</p>
              <div className="action-btns">
                <button
                  onClick={(event) => {
                    event?.stopPropagation();
                    setTaskId(task?.id);
                    setOpenNewTaskForm(true);
                  }}
                >
                  <img src="/public/assets/plus.svg" alt="Add a task" />
                </button>
                <button
                  onClick={(event) => {
                    event?.stopPropagation();
                    setEditingTask(task);
                    setOpenEditTaskForm(true);
                  }}
                >
                  <img src="/public/assets/edit.svg" />
                </button>
                <button
                  onClick={(event) => {
                    event?.stopPropagation();
                    handleDeleteTask(task?.id);
                  }}
                >
                  <img src="/public/assets/trash.svg" />
                </button>
              </div>
            </button>
            {task?.isOpen &&
              subTask?.map((item, index) => (
                <div className="task-subTask" key={`subTask-${index}`}>
                  <p>{item?.taskName}</p>
                </div>
              ))}
          </div>
        );
      })}
      {openNewTaskForm && (
        <NewTaskModal
          title="New Subtask"
          open={openNewTaskForm}
          cancel={() => setOpenNewTaskForm(false)}
          onSave={(newTask) => handleSaveTask(newTask)}
          parentTaskRange={{
            startDate: tasks.find((t) => t.id === taskId)?.startDate,
            endDate: tasks.find((t) => t.id === taskId)?.endDate,
          }}
        />
      )}
      {openEditTaskForm && (
        <NewTaskModal
          title="Edit Task"
          open={openEditTaskForm}
          initialData={editingTask}
          cancel={() => {
            setOpenEditTaskForm(false);
            setEditingTask(null);
          }}
          parentTaskRange={{
            startDate: editingTask?.startDate,
            endDate: editingTask?.endDate,
          }}
          onSave={(updatedTask) => handleEditTask(updatedTask)}
        />
      )}
    </div>
  );
};
TaskList.propTypes = {
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      taskName: PropTypes.string.isRequired,
      startDate: PropTypes.string,
      endDate: PropTypes.string,
      description: PropTypes.string,
      assignees: PropTypes.string,
      progress: PropTypes.number,
      priority: PropTypes.string,
      color: PropTypes.string,
      isOpen: PropTypes.bool,
      subTask: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.string.isRequired,
          taskName: PropTypes.string.isRequired,
          startDate: PropTypes.string,
          endDate: PropTypes.string,
          description: PropTypes.string,
          assignees: PropTypes.string,
          progress: PropTypes.number,
          priority: PropTypes.string,
          color: PropTypes.string,
        }),
      ),
    }),
  ).isRequired,
  setTasks: PropTypes.func.isRequired,
};
export default TaskList;

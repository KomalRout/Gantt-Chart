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
import { useToast } from "../ToastContainer/toast";

const TaskList = ({ tasks, setTasks }) => {
  const [openNewTaskForm, setOpenNewTaskForm] = useState(false);
  const [taskId, setTaskId] = useState(null);
  const [openEditTaskForm, setOpenEditTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [openEditSubtaskForm, setOpenEditSubtaskForm] = useState(false);
  const [editingSubtask, setEditingSubtask] = useState(null);
  const autoScheduleEnabled = useSelector(
    (state) => state.tasks.autoScheduleEnabled,
  );

  const { handleSaveSubtask } = useHandleTasks();
  const { showToast } = useToast();

  const handleToggle = (index) => {
    setTasks((prev) =>
      prev?.map((item, i) =>
        i === index ? { ...item, isOpen: !item.isOpen } : item,
      ),
    );
  };

  const handleSaveTask = async (newSubtask) => {
    try {
      await handleSaveSubtask(taskId, newSubtask);
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === taskId
            ? { ...task, subTask: [...(task.subTask || []), newSubtask] }
            : task,
        ),
      );
      showToast("Subtask saved successfully!", "success");
      setOpenNewTaskForm(false);
    } catch (error) {
      console.error("Failed to save task:", error);
      showToast("Failed to save task.", "error");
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

        fieldsToUpdate.subTask = shiftSubtasks(originalTask.subTask, deltaDays);

        await updateTaskInFireStore(id, fieldsToUpdate);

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
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id ? { ...task, ...fieldsToUpdate } : task,
        ),
      );
      showToast("Task updated successfully!", "success");
      setOpenEditTaskForm(false);
      setEditingTask(null);
    } catch (error) {
      console.error("Failed to update task:", error);
      showToast("Failed to update task.", "error");
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );
    if (!confirmed) return;
    if (!taskId) {
      showToast("Cannot delete a task that is not saved.", "error");
      return;
    }
    try {
      await deleteTaskFromFireStore(taskId);
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== taskId),
      );
      showToast("Task deleted successfully!", "success");
    } catch (error) {
      console.error("Failed to delete task:", error);
      showToast("Failed to delete task.", "error");
    }
  };

  const handleEditSubtask = async (updatedSubtask) => {
    if (!editingSubtask) return;
    const { taskId, subtaskIndex } = editingSubtask;
    const parentTask = tasks.find((task) => task.id === taskId);
    if (!parentTask?.subTask) return;

    const updatedSubtasks = parentTask.subTask.map((subtask, index) =>
      index === subtaskIndex ? updatedSubtask : subtask,
    );

    try {
      await updateTaskInFireStore(taskId, { subTask: updatedSubtasks });
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === taskId ? { ...task, subTask: updatedSubtasks } : task,
        ),
      );
      showToast("Subtask updated successfully!", "success");
      setOpenEditSubtaskForm(false);
      setEditingSubtask(null);
    } catch (error) {
      console.error("Failed to update subtask:", error);
      showToast("Failed to update subtask.", "error");
      throw error;
    }
  };

  const handleDeleteSubtask = async (taskId, subtaskIndex) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this subtask?",
    );
    if (!confirmed) return;

    const parentTask = tasks.find((task) => task.id === taskId);
    if (!parentTask?.subTask) return;
    const updatedSubtasks = parentTask.subTask.filter(
      (_, index) => index !== subtaskIndex,
    );

    try {
      await updateTaskInFireStore(taskId, { subTask: updatedSubtasks });
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === taskId ? { ...task, subTask: updatedSubtasks } : task,
        ),
      );
      showToast("Subtask deleted successfully!", "success");
    } catch (error) {
      console.error("Failed to delete subtask:", error);
      showToast("Failed to delete subtask.", "error");
    }
  };

  return (
    <div className="h-screen w-[30%] border-r border-black/10 bg-white">
      <div className="h-[34px] w-full border-b border-black/10 bg-indigo-50 px-3 text-left text-sm font-medium text-slate-700">
        Task Name
      </div>
      <div className="flex h-[50px] w-full items-center border-b border-black/10 px-3 text-sm text-slate-700">
        <p>Tasks</p>
      </div>
      {tasks?.map((task, index) => {
        const subTask = task?.subTask;
        return (
          <div key={`task-${index + 1}`}>
            <button
              className="flex h-10 w-full items-center justify-between border-b border-black/10 bg-indigo-50 px-4 text-left"
              onClick={() => handleToggle(index)}
            >
              <img
                src="/assets/chevron-down.svg"
                alt="dropdown"
                className="h-4 w-4"
                style={{
                  transform: task?.isOpen ? "rotate(0deg)" : "rotate(180deg)",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
              />
              <p className="flex-1 px-2 text-sm font-medium text-slate-700">
                {task.taskName}
              </p>
              <div className="flex items-center gap-[15px]">
                <button
                  type="button"
                  onClick={(event) => {
                    event?.stopPropagation();
                    setTaskId(task?.id);
                    setOpenNewTaskForm(true);
                  }}
                  aria-label="Add subtask"
                >
                  <img
                    src="/assets/plus.svg"
                    alt="Add a task"
                    className="h-4 w-4"
                  />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event?.stopPropagation();
                    setEditingTask(task);
                    setOpenEditTaskForm(true);
                  }}
                  aria-label="Edit task"
                >
                  <img
                    src="/assets/edit.svg"
                    alt="Edit task"
                    className="h-4 w-4"
                  />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event?.stopPropagation();
                    handleDeleteTask(task?.id);
                  }}
                  aria-label="Delete task"
                >
                  <img
                    src="/assets/trash.svg"
                    alt="Delete task"
                    className="h-4 w-4"
                  />
                </button>
              </div>
            </button>
            {task?.isOpen &&
              subTask?.map((item, subIndex) => (
                <div
                  className="flex h-[34px] w-full cursor-grab items-center justify-between border-b border-black/10 px-4 active:cursor-grabbing"
                  key={`subTask-${subIndex}`}
                  draggable
                  title="Drag this subtask onto a timeline date to schedule it"
                  onDragStart={(event) => {
                    event.dataTransfer.setData(
                      "application/x-gantt-subtask",
                      JSON.stringify({
                        taskId: task.id,
                        subtaskIndex: subIndex,
                      }),
                    );
                    event.dataTransfer.effectAllowed = "move";
                  }}
                >
                  <p className="min-w-0 flex-1 truncate text-sm text-slate-700">
                    {item?.taskName || item?.subTaskName || "Untitled subtask"}
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Edit subtask"
                      onClick={(event) => {
                        event.stopPropagation();
                        setEditingSubtask({
                          taskId: task.id,
                          subtaskIndex: subIndex,
                        });
                        setOpenEditSubtaskForm(true);
                      }}
                    >
                      <img src="/assets/edit.svg" alt="" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Delete subtask"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleDeleteSubtask(task.id, subIndex);
                      }}
                    >
                      <img src="/assets/trash.svg" alt="" className="h-4 w-4" />
                    </button>
                  </div>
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
      {openEditSubtaskForm && editingSubtask && (
        <NewTaskModal
          title="Edit Subtask"
          open={openEditSubtaskForm}
          initialData={
            tasks
              .find((task) => task.id === editingSubtask.taskId)
              ?.subTask?.[editingSubtask.subtaskIndex] || null
          }
          cancel={() => {
            setOpenEditSubtaskForm(false);
            setEditingSubtask(null);
          }}
          parentTaskRange={{
            startDate: tasks.find(
              (task) => task.id === editingSubtask.taskId,
            )?.startDate,
            endDate: tasks.find(
              (task) => task.id === editingSubtask.taskId,
            )?.endDate,
          }}
          onSave={(updatedSubtask) => handleEditSubtask(updatedSubtask)}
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
          id: PropTypes.string,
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

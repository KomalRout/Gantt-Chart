import {
  addSubtaskToFireStore,
  addTaskToFireStore,
} from "../services/taskService";

export const useHandleTasks = () => {
  const handleSaveTask = (newTask) => {
    try {
      const savedTask = addTaskToFireStore(newTask);
      return savedTask;
    } catch (error) {
      console.error("Failed to save task:", error);
    }
  };

  const handleSaveSubtask = (taskId, newSubtask) => {
    try {
      const savedSubtask = addSubtaskToFireStore(taskId, newSubtask);
      console.log("Subtask saved:", savedSubtask);
      return savedSubtask;
    } catch (error) {
      console.error("Failed to save subtask:", error);
    }
  };
  return { handleSaveTask, handleSaveSubtask };
};

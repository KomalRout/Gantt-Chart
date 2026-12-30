import {
  addSubtaskToFireStore,
  addTaskToFireStore,
} from "../services/taskService";

export const useHandleTasks = () => {
  const handleSaveTask = async (newTask) => {
    try {
      const savedTask = await addTaskToFireStore(newTask);
      return savedTask;
    } catch (error) {
      console.error("Failed to save task:", error);
      throw error;
    }
  };

  const handleSaveSubtask = async (taskId, newSubtask) => {
    try {
      const savedSubtask = await addSubtaskToFireStore(taskId, newSubtask);
      console.log("Subtask saved:", savedSubtask);
      return savedSubtask;
    } catch (error) {
      console.error("Failed to save subtask:", error);
      throw error;
    }
  };
  return { handleSaveTask, handleSaveSubtask };
};

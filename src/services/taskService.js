import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export const addTaskToFireStore = async (task) => {
  const docRef = await addDoc(collection(db, "tasks"), task);
  return { id: docRef.id, ...task };
};

export const getTasksFromFireStore = async () => {
  const querySnapshot = await getDocs(collection(db, "tasks"));
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const addSubtaskToFireStore = async (taskId, subtask) => {
  const taskRef = doc(db, "tasks", taskId);
  await updateDoc(taskRef, {
    subTask: arrayUnion(subtask),
  });

  return subtask;
};

export const updateTaskInFireStore = async (taskId, updatedTask) => {
  const taskRef = doc(db, "tasks", taskId);
  await updateDoc(taskRef, updatedTask);
  return { id: taskId, ...updatedTask };
};

export const deleteTaskFromFireStore = async (taskId) => {
  try {
    if (!taskId) {
      throw new Error("A valid task ID is required for deletion.");
    }
    const taskRef = doc(db, "tasks", taskId);
    await deleteDoc(taskRef);
  } catch (error) {
    console.error("Failed to delete task:", error);
    throw error;
  }
};

import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { db } from "./firebase";

export const addTaskToFireStore = async (task) => {
  const user = getAuth().currentUser;
  if (!user) throw new Error("You must be signed in to create tasks.");

  const ownedTask = {
    ...task,
    ownerUid: user.uid,
    ownerEmail: user.email || "",
    createdBy: user.uid,
    createdAt: task.createdAt || new Date().toISOString(),
  };
  const docRef = await addDoc(collection(db, "tasks"), ownedTask);
  return { id: docRef.id, ...ownedTask };
};

export const getTasksFromFireStore = async () => {
  const user = getAuth().currentUser;
  if (!user) throw new Error("You must be signed in to view tasks.");

  const tasksQuery = query(
    collection(db, "tasks"),
    where("ownerUid", "==", user.uid),
  );
  const querySnapshot = await getDocs(tasksQuery);
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const addSubtaskToFireStore = async (taskId, subtask) => {
  const user = getAuth().currentUser;
  if (!user) throw new Error("You must be signed in to update tasks.");

  const taskRef = doc(db, "tasks", taskId);
  await updateDoc(taskRef, {
    subTask: arrayUnion(subtask),
    updatedBy: user.uid,
    updatedAt: new Date().toISOString(),
  });

  return subtask;
};

export const updateTaskInFireStore = async (taskId, updatedTask) => {
  const user = getAuth().currentUser;
  if (!user) throw new Error("You must be signed in to update tasks.");

  const taskRef = doc(db, "tasks", taskId);
  const safeUpdate = {
    ...updatedTask,
    updatedBy: user.uid,
    updatedAt: new Date().toISOString(),
  };
  await updateDoc(taskRef, safeUpdate);
  return { id: taskId, ...safeUpdate };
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

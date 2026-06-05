import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export const addTaskToFireStore = async (task) => {
  const docRef = await addDoc(collection(db, "tasks"), task);
  return { id: docRef.id, ...task };
};

export const getTasksFromFireStore = async () => {
  const querySnapshot = await getDocs(collection(db, "tasks"));
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

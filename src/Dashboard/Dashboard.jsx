import TaskHeader from "../components/TaskHeader/TaskHeader";
import GanttChart from "../components/Gantt/GanttChart";
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";
import { useToast } from "../components/ToastContainer/ToastContext";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const { showToast } = useToast();

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "tasks"),
      (snapshot) => {
        if (snapshot.metadata.hasPendingWrites) return;
        setTasks(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })),
        );
      },
      (error) => {
        console.error("Error fetching tasks:", error);
        showToast("Error fetching tasks.", "error");
      },
    );
    return () => unsubscribe();
  }, [showToast]);

  return (
    <div className="flex flex-col">
      <TaskHeader setTasks={setTasks} />
      <GanttChart tasks={tasks} setTasks={setTasks} />
    </div>
  );
};

export default Dashboard;

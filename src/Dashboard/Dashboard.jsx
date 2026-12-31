import TaskHeader from "../components/TaskHeader/TaskHeader";
import GanttChart from "../components/Gantt/GanttChart";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { db } from "../services/firebase";
import { useToast } from "../components/ToastContainer/toast";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const { showToast } = useToast();

  useEffect(() => {
    const user = getAuth().currentUser;
    if (!user) {
      setLoading(false);
      setLoadError("Sign in to view your tasks.");
      return undefined;
    }

    const tasksQuery = query(
      collection(db, "tasks"),
      where("ownerUid", "==", user.uid),
    );
    const unsubscribe = onSnapshot(
      tasksQuery,
      (snapshot) => {
        if (snapshot.metadata.hasPendingWrites) return;
        setTasks(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })),
        );
        setLoadError("");
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching tasks:", error);
        setLoadError("Unable to load your tasks. Please try again.");
        setLoading(false);
        showToast("Error fetching tasks.", "error");
      },
    );
    return () => unsubscribe();
  }, [showToast]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm font-medium text-slate-600" role="status">
          Loading tasks...
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">
        <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-700">
          {loadError}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <TaskHeader setTasks={setTasks} />
      <GanttChart tasks={tasks} setTasks={setTasks} />
    </div>
  );
};

export default Dashboard;

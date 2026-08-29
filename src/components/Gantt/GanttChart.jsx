import { useEffect, useState, useMemo } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../services/firebase";
import TaskList from "./TaskList";
import Timeline from "./Timeline";
import ProgressBar from "./ProgressBar";
import { useToast } from "../ToastContainer/ToastContext";

const initialTaskData = [
  {
    taskName: "Ux Design Task",
    startDate: "2025-12-1",
    endDate: "2025-12-18",
    isOpen: true,
    subTask: [
      { subTaskName: "Task1", startDate: "2025-12-01", endDate: "2025-12-07" },
      { subTaskName: "Task1", startDate: "2025-12-10", endDate: "2025-12-14" },
      { subTaskName: "Task1", startDate: "2025-12-17", endDate: "2025-12-18" },
    ],
  },
];

const DAY_WIDTH = 34;

const GanttChart = () => {
  const [tasks, setTasks] = useState(initialTaskData);
  const { showToast } = useToast();
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "tasks"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTasks(data.length ? data : initialTaskData);
        showToast("Tasks fetched successfully!", "success");
      },
      (error) => {
        console.error("Error fetching tasks:", error);
        showToast("Error fetching tasks.", "error");
      },
    );
    return () => unsubscribe();
  }, []);

  const { startDay, endDay } = useMemo(() => {
    const allDates = [];

    tasks.forEach((task) => {
      if (task.startDate) allDates.push(new Date(task.startDate));
      if (task.endDate) allDates.push(new Date(task.endDate));
      task.subTask?.forEach((sub) => {
        if (sub.startDate) allDates.push(new Date(sub.startDate));
        if (sub.endDate) allDates.push(new Date(sub.endDate));
      });
    });

    if (allDates.length === 0) {
      const today = new Date();
      return {
        startDay: new Date(today.getFullYear(), today.getMonth(), 1),
        endDay: new Date(today.getFullYear(), today.getMonth() + 1, 0),
      };
    }

    const minDate = new Date(Math.min(...allDates));
    const maxDate = new Date(Math.max(...allDates));

    const padded_start = new Date(minDate);
    padded_start.setDate(padded_start.getDate() - 3);
    const padded_end = new Date(maxDate);
    padded_end.setDate(padded_end.getDate() + 7);

    return { startDay: padded_start, endDay: padded_end };
  }, [tasks]);

  return (
    <div className="relative m-5 flex overflow-x-hidden border border-slate-300">
      <TaskList tasks={tasks} setTasks={setTasks} />
      <div className="relative w-[70%] overflow-x-auto">
        <Timeline startDay={startDay} endDay={endDay} dayWidth={DAY_WIDTH} />
        <ProgressBar tasks={tasks} startDay={startDay} dayWidth={DAY_WIDTH} />
      </div>
    </div>
  );
};

export default GanttChart;

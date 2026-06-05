import { useEffect, useState } from "react";
import NewTaskModal from "../Tasks/NewTaskModal";
import {
  addTaskToFireStore,
  getTasksFromFireStore,
} from "../../services/taskService";

const initialTaskData = [
  {
    taskName: "Ux Design Task",
    startDate: "2025-12-1",
    endDate: "2025-12-18",
    isOpen: true,
    subTask: [
      {
        subTaskName: "Task1",
        startDate: "2025-12-01",
        endDate: "2025-12-07",
      },
      {
        subTaskName: "Task1",
        startDate: "2025-12-10",
        endDate: "2025-12-14",
      },
      {
        subTaskName: "Task1",
        startDate: "2025-12-17",
        endDate: "2025-12-18",
      },
    ],
  },
];

const TaskBar = () => {
  const [taskData, setTaskData] = useState(initialTaskData);
  const [openNewTaskForm, setOpenNewTaskForm] = useState(false);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const tasks = await getTasksFromFireStore();
        setTaskData(tasks.length ? tasks : initialTaskData);
      } catch (error) {
        console.error("Failed to load tasks:", error);
      }
    };

    loadTasks();
  }, []);

  const handleToggle = (index) => {
    setTaskData((prev) =>
      prev?.map((item, i) =>
        i === index ? { ...item, isOpen: !item.isOpen } : item,
      ),
    );
  };

  const handleSaveTask = async (newTask) => {
    try {
      const savedTask = await addTaskToFireStore(newTask);
      setTaskData((prev) => [...prev, savedTask]);
      setOpenNewTaskForm(false);
    } catch (error) {
      console.error("Failed to save task:", error);
    }
  };

  return (
    <div className="task-bar-container">
      <div className="task-bar-title">Task Name</div>
      <div className="task-bar-desc">
        <p>Tasks</p>
      </div>
      {taskData?.map((task, index) => {
        let subTask = task?.subTask;
        return (
          <div key={`task-${index + 1}`}>
            <button className="task-title" onClick={() => handleToggle(index)}>
              <p>{task.taskName}</p>
              <div className="action-btns">
                <button
                  onClick={(event) => {
                    event?.stopPropagation();
                    setOpenNewTaskForm(true);
                  }}
                >
                  <img src="/public/assets/plus.svg" alt="Add a task" />
                </button>
                <button>
                  <img src="/public/assets/edit.svg" />
                </button>
                <button>
                  <img src="/public/assets/trash.svg" />
                </button>
              </div>
            </button>
            {task?.isOpen &&
              subTask?.map((item, index) => (
                <div className="task-subTask" key={`subTask-${index}`}>
                  <p>{item?.subTaskName}</p>
                </div>
              ))}
          </div>
        );
      })}
      {openNewTaskForm && (
        <NewTaskModal
          open={openNewTaskForm}
          cancel={() => setOpenNewTaskForm(false)}
          onSave={(newTask) => handleSaveTask(newTask)}
        />
      )}
    </div>
  );
};

export default TaskBar;

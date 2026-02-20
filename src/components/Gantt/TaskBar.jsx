import React, { useState } from "react";

const TaskBar = () => {
  let data = [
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
  const [taskData, setTaskData] = useState(data);

  const handleToggle = (index) => {
    setTaskData((prev) =>
      prev?.map((item, i) =>
        i === index ? { ...item, isOpen: !item.isOpen } : item,
      ),
    );
  };

  return (
    <div className="task-bar-container">
      <div className="task-bar-title">Task Name</div>
      <div className="task-bar-desc">
        <p>Projects</p>
      </div>
      {taskData?.map((task, index) => {
        let subTask = task?.subTask;
        return (
          <div key={`task-${index + 1}`}>
            <button className="task-title" onClick={() => handleToggle(index)}>
              <img />
              <p>{task.taskName}</p>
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
    </div>
  );
};

export default TaskBar;

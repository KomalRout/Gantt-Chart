import { useState } from "react";
import "./taskHeader.css";
const TaskHeader = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <div className="task-header-container">
      <button className="new-task-btn">+ New Task</button>
      <button className="import-export-btn">Import/Export</button>
      <div className="auto-sche-btn">
        <p>Auto Schedule Adjustment</p>
        <button
          className={`toggle-btn ${toggle ? "toggled" : ""}`}
          onClick={() => setToggle(!toggle)}
        >
          <div className="thumb"></div>
        </button>
      </div>
    </div>
  );
};

export default TaskHeader;

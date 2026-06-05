import { useState } from "react";
import "./taskHeader.css";
import UserProfile from "../UserProfile/UserProfile";
const TaskHeader = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <div className="task-header-container">
      <div className="task-left-content">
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
      <UserProfile />
    </div>
  );
};

export default TaskHeader;

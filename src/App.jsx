import "./App.css";
import GanttChart from "./Gantt/GanttChart";
import Login from "./Login/Login";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/project/dashboard" element={<GanttChart />} />
      </Routes>
    </Router>
  );
}

export default App;

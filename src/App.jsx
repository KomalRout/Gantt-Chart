import "./App.css";
import Dashboard from "../src/Dashboard/Dashboard";
import Login from "./Login/Login";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/project/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

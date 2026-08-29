import Dashboard from "../src/Dashboard/Dashboard";
import Login from "./Login/Login";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Outlet,
} from "react-router-dom";
import useProtectedRoute from "./useProtectedRoute";

const ProtectedLayout = () => {
  useProtectedRoute();
  return <Outlet />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/project/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import EditEmployee from "./components/EditEmployee";
import AssignWork from "./components/AssignWork";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/add-employee" element={<EmployeeForm />} />
        <Route path="/edit/:id" element={<EditEmployee />} />
        <Route path="/assign/:id" element={<AssignWork />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

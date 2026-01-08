import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const navigate = useNavigate();

  const saveEmployee = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8080/api/employees", {
      name,
      email,
      department
    })
    .then(() => {
      navigate("/employees");
    })
    .catch((error) => {
      console.error("Error saving employee:", error);
    });
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Add Employee</h2>

      <form onSubmit={saveEmployee}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        /><br /><br />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default EmployeeForm;

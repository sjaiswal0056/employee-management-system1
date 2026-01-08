import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    axios.get("http://localhost:8080/api/employees")
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));
  };

  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      axios.delete(`http://localhost:8080/api/employees/${id}`)
        .then(() => loadEmployees())
        .catch(err => console.error(err));
    }
  };

  return (
    <div style={{ width: "80%", margin: "50px auto", background: "#fff", padding: "20px", borderRadius: "8px" }}>
      <h2>Employee List</h2>

      {/* Add Employee Button */}
      <button
        style={{ marginBottom: "20px", padding: "10px 15px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}
        onClick={() => navigate("/add-employee")}
      >
        Add Employee
      </button>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#007bff", color: "#fff" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Department</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{emp.name}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{emp.email}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>{emp.department}</td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                <button 
                  style={{ marginRight: "5px", padding: "5px 10px", backgroundColor: "#ffc107", border: "none", borderRadius: "3px", cursor: "pointer" }} 
                  onClick={() => navigate(`/edit/${emp.id}`)}
                >
                  Edit
                </button>
                <button 
                  style={{ marginRight: "5px", padding: "5px 10px", backgroundColor: "#dc3545", color: "#fff", border: "none", borderRadius: "3px", cursor: "pointer" }} 
                  onClick={() => deleteEmployee(emp.id)}
                >
                  Delete
                </button>
                <button 
                  style={{ padding: "5px 10px", backgroundColor: "#28a745", color: "#fff", border: "none", borderRadius: "3px", cursor: "pointer" }} 
                  onClick={() => navigate(`/assign/${emp.id}`)}
                >
                  Assign Work
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;

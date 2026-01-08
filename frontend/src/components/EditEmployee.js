import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: ""
  });

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/employees/${id}`)
      .then(res => {
        setEmployee(res.data);
      })
      .catch(err => {
        console.error(err);
        alert("Failed to load employee");
      });
  }, [id]);

  const updateEmployee = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:8080/api/employees/${id}`, employee)
      .then(() => {
        alert("Employee updated successfully");
        navigate("/employees");
      })
      .catch(err => {
        console.error(err);
        alert("Update failed");
      });
  };

  return (
    <div className="container">
      <h2>Edit Employee</h2>

      <form onSubmit={updateEmployee}>
        <input
          type="text"
          value={employee.name}
          onChange={e =>
            setEmployee({ ...employee, name: e.target.value })
          }
          required
        />

        <input
          type="email"
          value={employee.email}
          onChange={e =>
            setEmployee({ ...employee, email: e.target.value })
          }
          required
        />

        <input
          type="text"
          value={employee.department}
          onChange={e =>
            setEmployee({ ...employee, department: e.target.value })
          }
          required
        />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditEmployee;

import { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function AssignWork() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const assignWork = (e) => {
    e.preventDefault();

    axios
      .post(`http://localhost:8080/api/work/${id}`, {
        title,
        description,
      })
      .then(() => navigate("/employees"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="container">
      <h2>Assign Work</h2>

      <form onSubmit={assignWork}>
        <input
          type="text"
          placeholder="Work Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Assign</button>
      </form>
    </div>
  );
}

export default AssignWork;

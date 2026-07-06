import { useState, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import axios from "axios";

function Trainers() {
  const navigate = useNavigate();

  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/trainers/view-trainers", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then((res) => setTrainers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Trainers</h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <div onClick={() => navigate("/trainers/view")}>
          <h2>View Trainers</h2>
        </div>

        <div onClick={() => navigate("/trainers/add")}>
          <h2>Add Trainer</h2>
        </div>

        <div onClick={() => navigate("/trainers/edit")}>
          <h2>Edit Trainer</h2>
        </div>

        <div onClick={() => navigate("/trainers/delete")}>
          <h2>Delete Trainer</h2>
        </div>
      </div>

      <hr />

      <Outlet context={{ trainers, setTrainers }} />
    </div>
  );
}

export default Trainers;
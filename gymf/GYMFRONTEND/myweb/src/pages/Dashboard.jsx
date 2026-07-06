import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const [memberCount, setMemberCount] = useState(0);
  const [trainerCount, setTrainerCount] = useState(0);

  useEffect(() => {
    const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

    axios.get("http://localhost:8080/members/view-members", { headers })
      .then((res) => setMemberCount(res.data.length))
      .catch((err) => console.error(err));

    axios.get("http://localhost:8080/trainers/view-trainers", { headers })
      .then((res) => setTrainerCount(res.data.length))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        <div>
          <h3>Total Members</h3>
          <p>{memberCount}</p>
        </div>

        <div>
          <h3>Total Trainers</h3>
          <p>{trainerCount}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
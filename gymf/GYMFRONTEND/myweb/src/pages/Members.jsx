import { useState, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import axios from "axios";

function Members() {
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/members/view-members", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then((res) => setMembers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Members</h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <div onClick={() => navigate("/members/view")}>
          <h2>View Members</h2>
        </div>

        <div onClick={() => navigate("/members/add")}>
          <h2>Add Members</h2>
        </div>

        <div onClick={() => navigate("/members/edit")}>
          <h2>Edit Members</h2>
        </div>

        <div onClick={() => navigate("/members/delete")}>
          <h2>Delete Members</h2>
        </div>
      </div>

      <hr />

      <Outlet context={{ members, setMembers }} />
    </div>
  );
}

export default Members;
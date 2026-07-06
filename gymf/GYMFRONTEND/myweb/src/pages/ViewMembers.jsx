import { useOutletContext } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
function ViewMembers() {
  const { members } = useOutletContext();
  useEffect(() => {
    axios.get("http://localhost:8080/members/view-members", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then((res) => setMembers(res.data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <div>
      <h2>Members List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Email</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Plan</th>
            <th>Trainer</th>
          </tr>
        </thead>

        <tbody>
          {members.map((m) => (
            <tr key={m.email}>
              <td>{m.email}</td>
              <td>{m.name}</td>
              <td>{m.age}</td>
              <td>{m.gender}</td>
              <td>{m.phone}</td>
              <td>{m.plan}</td>
              <td>{m.trainer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewMembers;
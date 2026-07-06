import { useOutletContext } from "react-router-dom";
import axios from "axios";

function DeleteMembers() {
  const { members, setMembers } = useOutletContext();

  function deleteMember(email) {
    axios.delete(`http://localhost:8080/members/delete-member/${email}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(() => setMembers(members.filter((m) => m.email !== email)))
      .catch((err) => console.error(err));
  }

  return (
    <div>
      <h2>Delete Members</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {members.map((m) => (
            <tr key={m.email}>
              <td>{m.email}</td>
              <td>
                <button onClick={() => deleteMember(m.email)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DeleteMembers;
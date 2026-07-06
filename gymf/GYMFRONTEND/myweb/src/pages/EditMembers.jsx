import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";

function EditMembers() {
  const { members, setMembers } = useOutletContext();

  const [trainers, setTrainers] = useState([]);
  const [editMember, setEditMember] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/trainers/view-trainers", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then((res) => setTrainers(res.data))
      .catch((err) => console.error(err));
  }, []);

  function handleEditClick(member) {
    setEditMember({ ...member });
  }

  function handleChange(e) {
    setEditMember({
      ...editMember,
      [e.target.name]: e.target.value,
    });
  }

  function handleUpdate(e) {
    e.preventDefault();

    axios.put("http://localhost:8080/members/update-member", editMember, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(() => {
        axios.get("http://localhost:8080/members/view-members", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }).then((res) => setMembers(res.data));
        setEditMember(null);
      })
      .catch((err) => console.error(err));
  }

  return (
    <div>
      <h2>Edit Members</h2>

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
            <th>Action</th>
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
              <td>
                <button onClick={() => handleEditClick(m)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editMember && (
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            name="name"
            placeholder="Member Name"
            value={editMember.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={editMember.age}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={editMember.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={editMember.phone}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={editMember.email}
            disabled
          />

          <select
            name="plan"
            value={editMember.plan}
            onChange={handleChange}
            required
          >
            <option value="">Select Membership Plan</option>
            <option value="1 Month">1 Month</option>
            <option value="3 Months">3 Months</option>
            <option value="6 Months">6 Months</option>
            <option value="12 Months (1 Year)">
              12 Months (1 Year)
            </option>
          </select>

          <select
            name="trainer"
            value={editMember.trainer}
            onChange={handleChange}
            required
          >
            <option value="">Select Trainer</option>
            {trainers.map((t) => (
              <option key={t.email} value={t.name}>{t.name}</option>
            ))}
          </select>

          <button type="submit">Update Member</button>
        </form>
      )}
    </div>
  );
}

export default EditMembers;
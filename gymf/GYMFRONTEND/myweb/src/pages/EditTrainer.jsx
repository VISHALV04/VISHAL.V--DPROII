import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";

function EditTrainer() {
  const { trainers, setTrainers } = useOutletContext();

  const [editTrainer, setEditTrainer] = useState(null);

  function handleEditClick(trainer) {
    setEditTrainer({ ...trainer });
  }

  function handleChange(e) {
    setEditTrainer({
      ...editTrainer,
      [e.target.name]: e.target.value,
    });
  }

  function handleUpdate(e) {
    e.preventDefault();

    axios.put("http://localhost:8080/trainers/update-trainer", editTrainer, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(() => {
        axios.get("http://localhost:8080/trainers/view-trainers", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }).then((res) => setTrainers(res.data));
        setEditTrainer(null);
      })
      .catch((err) => console.error(err));
  }

  return (
    <div>
      <h2>Edit Trainers</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Email</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Specialization</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {trainers.map((t) => (
            <tr key={t.email}>
              <td>{t.email}</td>
              <td>{t.name}</td>
              <td>{t.phone}</td>
              <td>{t.age}</td>
              <td>{t.gender}</td>
              <td>{t.specialization}</td>
              <td>
                <button onClick={() => handleEditClick(t)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editTrainer && (
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            name="name"
            placeholder="Trainer Name"
            value={editTrainer.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={editTrainer.phone}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={editTrainer.age}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={editTrainer.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={editTrainer.email}
            disabled
          />

          <select
            name="specialization"
            value={editTrainer.specialization}
            onChange={handleChange}
            required
          >
            <option value="">Select Specialization</option>
            <option value="Weight Training">Weight Training</option>
            <option value="Cardio Training">Cardio Training</option>
            <option value="Yoga">Yoga</option>
            <option value="Zumba">Zumba</option>
            <option value="CrossFit">CrossFit</option>
            <option value="Bodybuilding">Bodybuilding</option>
            <option value="Strength Training">Strength Training</option>
            <option value="Personal Training">Personal Training</option>
          </select>

          <button type="submit">Update Trainer</button>
        </form>
      )}
    </div>
  );
}

export default EditTrainer;
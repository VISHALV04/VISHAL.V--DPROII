import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";

function AddTrainer() {
  const { setTrainers } = useOutletContext();

  const [trainer, setTrainer] = useState({
    name: "",
    phone: "",
    age: "",
    gender: "",
    email: "",
    specialization: "",
  });

  function handleChange(e) {
    setTrainer({
      ...trainer,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    axios.post("http://localhost:8080/trainers/add-trainer", trainer, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(() => {
        axios.get("http://localhost:8080/trainers/view-trainers", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }).then((res) => setTrainers(res.data));
        setTrainer({ name: "", phone: "", age: "", gender: "", email: "", specialization: "" });
      })
      .catch((err) => console.error(err));
  }

  return (
    <div>
      <h2>Add Trainer</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Trainer Name"
          value={trainer.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={trainer.phone}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={trainer.age}
          onChange={handleChange}
          required
        />

        <select
          name="gender"
          value={trainer.gender}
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
          value={trainer.email}
          onChange={handleChange}
          required
        />

        <select
          name="specialization"
          value={trainer.specialization}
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

        <button type="submit">Add Trainer</button>
      </form>
    </div>
  );
}

export default AddTrainer;
import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";

function AddMembers() {
  const { setMembers } = useOutletContext();

  const [trainers, setTrainers] = useState([]);

  const [member, setMember] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    plan: "",
    trainer: "",
  });

  useEffect(() => {
    axios.get("http://localhost:8080/trainers/view-trainers", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then((res) => setTrainers(res.data))
      .catch((err) => console.error(err));
  }, []);

  function handleChange(e) {
    setMember({
      ...member,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    axios.post("http://localhost:8080/members/add-member", member, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(() => {
        axios.get("http://localhost:8080/members/view-members", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }).then((res) => setMembers(res.data));
        setMember({ name: "", age: "", gender: "", phone: "", email: "", plan: "", trainer: "" });
      })
      .catch((err) => console.error(err));
  }

  return (
    <div>
      <h2>Add Member</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Member Name"
          value={member.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={member.age}
          onChange={handleChange}
          required
        />

        <select
          name="gender"
          value={member.gender}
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
          value={member.phone}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={member.email}
          onChange={handleChange}
        />

        <select
          name="plan"
          value={member.plan}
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
          value={member.trainer}
          onChange={handleChange}
          required
        >
          <option value="">Select Trainer</option>
          {trainers.map((t) => (
            <option key={t.email} value={t.name}>{t.name}</option>
          ))}
        </select>

        <button type="submit">Add Member</button>
      </form>
    </div>
  );
}

export default AddMembers;
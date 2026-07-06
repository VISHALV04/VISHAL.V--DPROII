import { useOutletContext } from "react-router-dom";
import axios from "axios";

function DeleteTrainer() {
  const { trainers, setTrainers } = useOutletContext();

  function deleteTrainer(email) {
    axios.delete(`http://localhost:8080/trainers/delete-trainer/${email}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(() => setTrainers(trainers.filter((t) => t.email !== email)))
      .catch((err) => console.error(err));
  }

  return (
    <div>
      <h2>Delete Trainers</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {trainers.map((t) => (
            <tr key={t.email}>
              <td>{t.email}</td>
              <td>
                <button onClick={() => deleteTrainer(t.email)}>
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

export default DeleteTrainer;
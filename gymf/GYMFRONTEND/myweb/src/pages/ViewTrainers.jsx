import { useOutletContext } from "react-router-dom";

function ViewTrainers() {
  const { trainers } = useOutletContext();

  return (
    <div>
      <h2>Trainers List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Email</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Specialization</th>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewTrainers;
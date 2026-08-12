import { useState } from "react";

function Faculty() {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [facultyList, setFacultyList] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!name || !department || !email) {
      alert("Please fill in all fields.");
      return;
    }

    const newFaculty = {
      name: name,
      department: department,
      email: email,
    };

    setFacultyList([...facultyList, newFaculty]);

    setName("");
    setDepartment("");
    setEmail("");
  }

  return (
    <div>
      <h1>Faculty Management</h1>

      <p className="subtitle">
        Add and manage faculty members for timetable generation.
      </p>

      <div className="form-card">
        <h2>Add Faculty</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Faculty Name</label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter faculty name"
            />
          </div>

          <div className="form-group">
            <label>Department</label>

            <input
              type="text"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              placeholder="Example: CSE"
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="faculty@example.com"
            />
          </div>

          <button type="submit">Add Faculty</button>
        </form>
      </div>

      <div className="faculty-list">
        <h2>Faculty Members</h2>

        {facultyList.length === 0 ? (
          <p>No faculty members added yet.</p>
        ) : (
          facultyList.map((faculty, index) => (
            <div className="faculty-item" key={index}>
              <strong>{faculty.name}</strong>

              <span>
                {faculty.department} — {faculty.email}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Faculty;
import { useState } from "react";

function Subjects() {
  const [subjectName, setSubjectName] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [classesPerWeek, setClassesPerWeek] = useState("");
  const [subjectList, setSubjectList] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !subjectName ||
      !subjectCode ||
      !department ||
      !semester ||
      !classesPerWeek
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const newSubject = {
      name: subjectName,
      code: subjectCode,
      department: department,
      semester: semester,
      classesPerWeek: classesPerWeek,
    };

    setSubjectList([...subjectList, newSubject]);

    setSubjectName("");
    setSubjectCode("");
    setDepartment("");
    setSemester("");
    setClassesPerWeek("");
  }

  return (
    <div>
      <h1>Subject Management</h1>

      <p className="subtitle">
        Add subjects and define their weekly scheduling requirements.
      </p>

      <div className="form-card">
        <h2>Add Subject</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Subject Name</label>

            <input
              type="text"
              value={subjectName}
              onChange={(event) => setSubjectName(event.target.value)}
              placeholder="Example: Data Structures"
            />
          </div>

          <div className="form-group">
            <label>Subject Code</label>

            <input
              type="text"
              value={subjectCode}
              onChange={(event) => setSubjectCode(event.target.value)}
              placeholder="Example: CSE201"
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
            <label>Semester</label>

            <input
              type="number"
              value={semester}
              onChange={(event) => setSemester(event.target.value)}
              placeholder="Example: 3"
              min="1"
              max="8"
            />
          </div>

          <div className="form-group">
            <label>Classes Per Week</label>

            <input
              type="number"
              value={classesPerWeek}
              onChange={(event) => setClassesPerWeek(event.target.value)}
              placeholder="Example: 4"
              min="1"
              max="10"
            />
          </div>

          <button type="submit">Add Subject</button>
        </form>
      </div>

      <div className="faculty-list">
        <h2>Subjects</h2>

        {subjectList.length === 0 ? (
          <p>No subjects added yet.</p>
        ) : (
          subjectList.map((subject, index) => (
            <div className="faculty-item" key={index}>
              <strong>
                {subject.name} ({subject.code})
              </strong>

              <span>
                {subject.department} | Semester {subject.semester} |{" "}
                {subject.classesPerWeek} classes/week
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Subjects;
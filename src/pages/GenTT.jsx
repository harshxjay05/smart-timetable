import { useState } from "react";
import { useNavigate } from "react-router-dom";

function GenTT() {
  const navigate = useNavigate();

  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [section, setSection] = useState("");

  const [constraints, setConstraints] = useState({
    faculty: true,
    room: true,
    availability: true,
    capacity: true,
  });

  function handleConstraintChange(name) {
    setConstraints({
      ...constraints,
      [name]: !constraints[name],
    });
  }

  function handleGenerate(event) {
    event.preventDefault();

    if (!department || !semester || !section) {
      alert("Please select department, semester and section.");
      return;
    }

    // Temporary prototype data.
    // Later this will come from the backend/OR-Tools system.

    navigate("/timetable");
  }

  return (
    <div>
      <h1>Generate Timetable</h1>

      <p className="subtitle">
        Generate an optimized timetable based on academic constraints.
      </p>

      <div className="form-card">
        <h2>Timetable Configuration</h2>

        <form onSubmit={handleGenerate}>

          <div className="form-group">
            <label>Department</label>

            <select
              value={department}
              onChange={(event) =>
                setDepartment(event.target.value)
              }
            >
              <option value="">Select department</option>
              <option value="CSE">
                Computer Science & Engineering
              </option>
              <option value="ECE">
                Electronics & Communication
              </option>
              <option value="EEE">
                Electrical & Electronics
              </option>
            </select>
          </div>

          <div className="form-group">
            <label>Semester</label>

            <select
              value={semester}
              onChange={(event) =>
                setSemester(event.target.value)
              }
            >
              <option value="">Select semester</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
              <option value="5">Semester 5</option>
              <option value="6">Semester 6</option>
              <option value="7">Semester 7</option>
              <option value="8">Semester 8</option>
            </select>
          </div>

          <div className="form-group">
            <label>Section</label>

            <select
              value={section}
              onChange={(event) =>
                setSection(event.target.value)
              }
            >
              <option value="">Select section</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </div>

          <h3>Scheduling Constraints</h3>

          <div className="constraint-list">

            <label className="constraint-option">
              <input
                type="checkbox"
                checked={constraints.faculty}
                onChange={() =>
                  handleConstraintChange("faculty")
                }
              />
              Avoid faculty conflicts
            </label>

            <label className="constraint-option">
              <input
                type="checkbox"
                checked={constraints.room}
                onChange={() =>
                  handleConstraintChange("room")
                }
              />
              Avoid room conflicts
            </label>

            <label className="constraint-option">
              <input
                type="checkbox"
                checked={constraints.availability}
                onChange={() =>
                  handleConstraintChange("availability")
                }
              />
              Respect faculty availability
            </label>

            <label className="constraint-option">
              <input
                type="checkbox"
                checked={constraints.capacity}
                onChange={() =>
                  handleConstraintChange("capacity")
                }
              />
              Respect room capacity
            </label>

          </div>

          <button type="submit">
            Generate Timetable
          </button>

        </form>
      </div>
    </div>
  );
}

export default GenTT;
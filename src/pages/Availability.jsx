import { useState } from "react";

function Availability() {
  const [facultyName, setFacultyName] = useState("");

  const [days, setDays] = useState({
    Monday: false,
    Tuesday: false,
    Wednesday: false,
    Thursday: false,
    Friday: false,
  });

  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");

  const [availabilityList, setAvailabilityList] = useState([]);

  function handleDayChange(day) {
    setDays({
      ...days,
      [day]: !days[day],
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!facultyName) {
      alert("Please enter the faculty name.");
      return;
    }

    const selectedDays = Object.keys(days).filter(
      (day) => days[day]
    );

    if (selectedDays.length === 0) {
      alert("Please select at least one available day.");
      return;
    }

    const newAvailability = {
      facultyName: facultyName,
      days: selectedDays,
      startTime: startTime,
      endTime: endTime,
    };

    setAvailabilityList([
      ...availabilityList,
      newAvailability,
    ]);

    setFacultyName("");

    setDays({
      Monday: false,
      Tuesday: false,
      Wednesday: false,
      Thursday: false,
      Friday: false,
    });

    setStartTime("09:00");
    setEndTime("17:00");
  }

  return (
    <div>
      <h1>Faculty Availability</h1>

      <p className="subtitle">
        Define when faculty members are available for scheduling.
      </p>

      <div className="form-card">
        <h2>Add Availability</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Faculty Name</label>

            <input
              type="text"
              value={facultyName}
              onChange={(event) =>
                setFacultyName(event.target.value)
              }
              placeholder="Example: Dr. Sharma"
            />
          </div>

          <div className="form-group">
            <label>Available Days</label>

            <div className="day-options">
              {Object.keys(days).map((day) => (
                <label key={day} className="day-option">
                  <input
                    type="checkbox"
                    checked={days[day]}
                    onChange={() => handleDayChange(day)}
                  />

                  {day}
                </label>
              ))}
            </div>
          </div>

          <div className="time-row">

            <div className="form-group">
              <label>Start Time</label>

              <input
                type="time"
                value={startTime}
                onChange={(event) =>
                  setStartTime(event.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>End Time</label>

              <input
                type="time"
                value={endTime}
                onChange={(event) =>
                  setEndTime(event.target.value)
                }
              />
            </div>

          </div>

          <button type="submit">
            Save Availability
          </button>

        </form>
      </div>

      <div className="faculty-list">

        <h2>Saved Availability</h2>

        {availabilityList.length === 0 ? (
          <p>No availability records added yet.</p>
        ) : (
          availabilityList.map((item, index) => (
            <div
              className="faculty-item"
              key={index}
            >
              <strong>
                {item.facultyName}
              </strong>

              <span>
                {item.days.join(", ")} |{" "}
                {item.startTime} - {item.endTime}
              </span>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Availability;
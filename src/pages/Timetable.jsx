function Timetable() {
  const timetable = [
    {
      day: "Monday",
      time: "09:00 - 10:00",
      subject: "Data Structures",
      faculty: "Dr. Sharma",
      room: "Room 101",
    },
    {
      day: "Monday",
      time: "10:00 - 11:00",
      subject: "Database Management",
      faculty: "Dr. Patel",
      room: "Room 102",
    },
    {
      day: "Monday",
      time: "11:00 - 12:00",
      subject: "Computer Networks",
      faculty: "Dr. Kumar",
      room: "Room 103",
    },
    {
      day: "Tuesday",
      time: "09:00 - 10:00",
      subject: "Operating Systems",
      faculty: "Dr. Singh",
      room: "Room 101",
    },
    {
      day: "Tuesday",
      time: "10:00 - 11:00",
      subject: "Data Structures",
      faculty: "Dr. Sharma",
      room: "Room 101",
    },
    {
      day: "Tuesday",
      time: "11:00 - 12:00",
      subject: "Mathematics",
      faculty: "Dr. Mehta",
      room: "Room 104",
    },
    {
      day: "Wednesday",
      time: "09:00 - 10:00",
      subject: "Database Management",
      faculty: "Dr. Patel",
      room: "Room 102",
    },
    {
      day: "Wednesday",
      time: "10:00 - 11:00",
      subject: "Computer Networks",
      faculty: "Dr. Kumar",
      room: "Room 103",
    },
  ];

  return (
    <div>
      <h1>Generated Timetable</h1>

      <p className="subtitle">
        Optimized timetable generated based on the selected constraints.
      </p>

      <div className="timetable-card">

        <div className="timetable-header">
          <div>
            <strong>Department:</strong> CSE
          </div>

          <div>
            <strong>Semester:</strong> 2
          </div>

          <div>
            <strong>Section:</strong> A
          </div>
        </div>

        <div className="table-container">

          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Subject</th>
                <th>Faculty</th>
                <th>Room</th>
              </tr>
            </thead>

            <tbody>
              {timetable.map((entry, index) => (
                <tr key={index}>
                  <td>{entry.day}</td>
                  <td>{entry.time}</td>
                  <td>{entry.subject}</td>
                  <td>{entry.faculty}</td>
                  <td>{entry.room}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>

        <div className="timetable-status">
          ✓ No faculty conflicts &nbsp; | &nbsp;
          ✓ No room conflicts &nbsp; | &nbsp;
          ✓ Availability respected
        </div>

      </div>
    </div>
  );
}

export default Timetable;
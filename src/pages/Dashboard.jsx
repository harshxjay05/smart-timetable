function Dashboard() {
  return (
    <div>
      <h1>Welcome, Administrator</h1>

      <p className="subtitle">
        Manage your academic scheduling system from here.
      </p>

      <div className="stats">
        <div className="stat-card">
          <h3>Faculty</h3>
          <p>32</p>
        </div>

        <div className="stat-card">
          <h3>Subjects</h3>
          <p>48</p>
        </div>

        <div className="stat-card">
          <h3>Rooms</h3>
          <p>18</p>
        </div>

        <div className="stat-card">
          <h3>Conflicts</h3>
          <p>0</p>
        </div>
      </div>

      <section className="generate-section">
        <h2>Timetable Generation</h2>

        <p>
          Generate an optimized timetable based on faculty,
          room and student constraints.
        </p>

        <button>Generate Timetable</button>
      </section>
    </div>
  );
}

export default Dashboard;
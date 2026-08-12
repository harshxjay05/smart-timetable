import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">Smart Timetable</div>

      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/faculty">Faculty</NavLink>
        <NavLink to="/subjects">Subjects</NavLink>
        <NavLink to="/rooms">Rooms</NavLink>
        <NavLink to="/availability">Availability</NavLink>
        <NavLink to="/generate">Generate Timetable</NavLink>
        <NavLink to="/timetable">Timetable</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
import { useState } from "react";

function Rooms() {
  const [roomName, setRoomName] = useState("");
  const [roomType, setRoomType] = useState("");
  const [capacity, setCapacity] = useState("");
  const [roomList, setRoomList] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!roomName || !roomType || !capacity) {
      alert("Please fill in all fields.");
      return;
    }

    const newRoom = {
      name: roomName,
      type: roomType,
      capacity: capacity,
    };

    setRoomList([...roomList, newRoom]);

    setRoomName("");
    setRoomType("");
    setCapacity("");
  }

  return (
    <div>
      <h1>Room Management</h1>

      <p className="subtitle">
        Add classrooms and laboratories available for scheduling.
      </p>

      <div className="form-card">
        <h2>Add Room</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Room Name</label>

            <input
              type="text"
              value={roomName}
              onChange={(event) => setRoomName(event.target.value)}
              placeholder="Example: Room 101"
            />
          </div>

          <div className="form-group">
            <label>Room Type</label>

            <select
              value={roomType}
              onChange={(event) => setRoomType(event.target.value)}
            >
              <option value="">Select room type</option>
              <option value="Classroom">Classroom</option>
              <option value="Laboratory">Laboratory</option>
            </select>
          </div>

          <div className="form-group">
            <label>Capacity</label>

            <input
              type="number"
              value={capacity}
              onChange={(event) => setCapacity(event.target.value)}
              placeholder="Example: 60"
              min="1"
            />
          </div>

          <button type="submit">Add Room</button>
        </form>
      </div>

      <div className="faculty-list">
        <h2>Available Rooms</h2>

        {roomList.length === 0 ? (
          <p>No rooms added yet.</p>
        ) : (
          roomList.map((room, index) => (
            <div className="faculty-item" key={index}>
              <strong>{room.name}</strong>

              <span>
                {room.type} | Capacity: {room.capacity}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Rooms;
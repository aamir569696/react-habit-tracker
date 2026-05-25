import React, { useState } from "react";
import "./Sidebar.scss";
const Sidebar = ({ addHabit }) => {
  const [habitName, setHabitName] = useState("");

  return (
    <>
      <div className="sidebar">
        <div className="card add-habit">
          <h3>Add New Habit</h3>

          <input
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            type="text"
            placeholder="Enter habit name..."
          />

          <button
            onClick={() => {
              addHabit(habitName);

              setHabitName("");
            }}
          >
            Add Habit
            <i className="fa-solid fa-plus"></i>
          </button>
        </div>

        <div className="card tips-card">
          <div className="tips-title">
            <i style={{ color: "orange" }} className="fa-regular fa-star">
              {" "}
            </i>
            Tips
          </div>

          <p>Small daily actions lead to big changes. Keep going!</p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

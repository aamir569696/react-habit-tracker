import React from "react";
import "./HabitRow.scss";
const HabitRow = ({ habit, toggleDay, deleteHabit, updateHabit, weekDays }) => {

const streakCount = weekDays.reduce((count, day) => {
  return count + (habit.days[day.date] ? 1 : 0);
}, 0);
  return (
    <>
      <tr>
        <td class="habit-cell">
          <div class="habit-icon purple">
           <i class="fa-solid fa-list-check"></i>
          </div>

          <div>
            <h4>{habit.title}</h4>
            <p>Trackdaily</p>
          </div>
        </td>

        {weekDays.map((day, index) => {
          const dateKey = day.date;

          return (
            <td key={index}>
              <input
                type="checkbox"
                checked={habit.days[dateKey] || false}
                onChange={() => toggleDay(habit.id, dateKey)}
              />
            </td>
          );
        })}

        <td className="streak">
          <i className="fa-solid fa-meteor"></i> {streakCount}
        </td>

        <td className="actions">
          <button onClick={() => updateHabit(habit.id)}>
            <i className="fa-solid fa-pen"></i>
          </button>
          <button onClick={() => deleteHabit(habit.id)} class="delete">
            <i className="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    </>
  );
};

export default HabitRow;

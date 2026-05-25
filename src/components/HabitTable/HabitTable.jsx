import React from 'react'
import './HabitTable.scss'
import HabitRow from '../HabitRow/HabitRow'
const HabitTable = ({habits,toggleDay,deleteHabit,updateHabit,weekDays}) => {
  return (
    <>
    
    <div className="table-wrapper">

        <table>
          <thead>
  <tr>
    <th>Habit</th>
    {
      weekDays.map((day, index) => (
        <th key={index}>
          {day.dayName}
          <span>
            {day.date}
          </span>
        </th>
      ))
    }

    <th>Streak</th>
    <th>Action</th>
  </tr>

</thead>

          <tbody>
{
  habits.map((habit) => (

    <HabitRow
      key={habit.id}
      habit={habit}
      toggleDay={toggleDay}
      deleteHabit={deleteHabit}
      updateHabit={updateHabit}
       weekDays={weekDays} 
    />

  ))
}
          </tbody>

        </table>

      </div>

    </>
  )
}

export default HabitTable
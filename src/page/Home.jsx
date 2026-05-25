import React, { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import TopCard from "../components/TopCards/TopCard";
import Sidebar from "../components/Sidebar/Sidebar";
import HabitTable from "../components/HabitTable/HabitTable";
const Home = () => {
const [habits, setHabits] = useState(() => {
  const saved = localStorage.getItem("habits");
  return saved ? JSON.parse(saved) : [];
});

useEffect(() => {
  localStorage.setItem("habits", JSON.stringify(habits));
}, [habits]);


  const [currentDate, setCurrentDate] = useState(new Date());
  

  /// add function
  const addHabit = (habitName) => {

     if (habitName.trim() === "") {
    return alert("Enter Habit Name");
  }


    const newHabit = {
      id: Date.now(),
      title: habitName,
      description: "New Habit",
     
      days: {},
    };

    setHabits([...habits, newHabit]);
   
  };

 
  const toggleDay = (habitId, date) => {
  const updatedHabits = habits.map((habit) => {
    if (habit.id === habitId) {
      return {
        ...habit,
        days: {
          ...habit.days,
          [date]: !habit.days[date]
        }
      };
    }
    return habit;
  });

  setHabits(updatedHabits);
};

  //delete habit
  const deleteHabit = (id) => {
    const filteredHabits = habits.filter((habit) => habit.id !== id);

    setHabits(filteredHabits);
  };

  //update habit
  const updateHabit = (id) => {
    const newTitle = prompt("Enter new habit name");

    const updated = habits.map((habit) => {
      if (habit.id === id) {
        return {
          ...habit,
          title: newTitle,
        };
      }

      return habit;
    });

    setHabits(updated);
  };

  //week change
  const nextWeek = () => {
    const next = new Date(currentDate);

    next.setDate(next.getDate() + 7);

    setCurrentDate(next);
  };

  const previousWeek = () => {
    const prev = new Date(currentDate);

    prev.setDate(prev.getDate() - 7);

    setCurrentDate(prev);
  };

  //streak check
  const totalStreaks = habits.reduce((total, habit) => {
  const checkedDays = Object.values(habit.days || {})
    .filter((day) => day).length;

  return total + checkedDays;
}, 0);

  //date change
  const formatWeekRange = () => {

  const start = new Date(currentDate);

  const end = new Date(currentDate);

  end.setDate(start.getDate() + 6);

  const options = {
    month: "short",
    day: "numeric"
  };

  return `${start.toLocaleDateString(
    "en-US",
    options
  )} - ${end.toLocaleDateString(
    "en-US",
    options
  )}, ${start.getFullYear()}`;
};

// current week
const thisWeek = () => {

  setCurrentDate(new Date());

};

/// curent weekdays
const getWeekDays = () => {
  const start = new Date(currentDate);
  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(start);
    day.setDate(start.getDate() + i);
    weekDays.push({
      dayName: day.toLocaleDateString(
        "en-US",
        { weekday: "short" }
      ),
      date: day.toLocaleDateString(
        "en-US",
        {
          month: "short",
          day: "numeric"
        }
      )
    });
  }
  return weekDays;
};

  return (
    <div className="home-page">
      <Header />
      <TopCard
        totalStreaks={totalStreaks}
        nextWeek={nextWeek}
        previousWeek={previousWeek}
        weekRange={formatWeekRange()}
        thisWeek={thisWeek}
      />

      <div className="content">
        <Sidebar addHabit={addHabit} />
        <HabitTable
          habits={habits}
          toggleDay={toggleDay}
          deleteHabit={deleteHabit}
          updateHabit={updateHabit}
          weekDays={getWeekDays()}
        />
      </div>
    </div>
  );
};

export default Home;

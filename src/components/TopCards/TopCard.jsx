import React from 'react'
import './TopCard.scss'
const TopCard = ({totalStreaks,nextWeek,previousWeek,weekRange,thisWeek,}) => {
  return (
    <>
        <section className="top-cards">

      <div className="week-card">
        <div className="week-info">
          <h2>This Week</h2>
          <p>{weekRange}</p>
        </div>

        <div className="week-buttons">

          <button onClick={previousWeek} className="week-btn">
            <i className="fa-solid fa-arrow-left"></i>
            Previous Week
          </button>

          <button onClick={thisWeek} className="week-btn">
            <i className="fa-regular fa-calendar"></i>
            This Week
          </button>

          <button onClick={nextWeek}  className="week-btn">
            <i className="fa-solid fa-arrow-right"></i>
            Next Week
          </button>

        </div>
      </div>

      <div className="streak-card">
        <div className="fire"><i style={{color:'orange'}} className="fa-brands fa-gripfire"></i></div>

        <div>
          <p>Total Active Streaks</p>
          <h2>{totalStreaks}</h2>
        </div>
      </div>

    </section>
    </>
  )
}

export default TopCard
import React from 'react'
import './header.scss'
const Header = () => {
  return (
    <>
     <header className="header">
      <div className="logo">
        <div className="logo-icon">
          <i className="fa-solid fa-check"></i>
        </div>

        <h2>Habit Tracker</h2>
      </div>

      <div className="header-right">
        <i className="fa-regular fa-sun"></i>

        <div className="profile">
          A
        </div>
      </div>
    </header>
    </>
  )
}

export default Header
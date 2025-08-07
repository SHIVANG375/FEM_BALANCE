import React, { useState } from "react";
import "./Diet.css"; // Make sure this import path is correct

const mealsList = [
  { name: "Breakfast", details: "Oatmeal with fruits and nuts" },
  { name: "Lunch", details: "Grilled chicken salad with veggies" },
  { name: "Dinner", details: "Steamed fish with brown rice and broccoli" },
];

const DietPage = () => {
  // Track the current day (1 to 10)
  const [currentDay, setCurrentDay] = useState(1);
  // For the current day, track which meal indices have been completed
  const [currentDayCompleted, setCurrentDayCompleted] = useState([]);
  // Flag to show cycle completion message
  const [cycleCompleted, setCycleCompleted] = useState(false);

  // Handle clicking a meal on the current day (only if not already completed)
  const handleCardClick = (index) => {
    if (!currentDayCompleted.includes(index)) {
      setCurrentDayCompleted([...currentDayCompleted, index]);
    }
  };

  // Mark the current day as completed (only enabled when all meals are done)
  const handleComplete = () => {
    if (currentDayCompleted.length === mealsList.length) {
      if (currentDay === 10) {
        setCycleCompleted(true);
        // After a brief display, reset to day 1.
        setTimeout(() => {
          setCurrentDay(1);
          setCurrentDayCompleted([]);
          setCycleCompleted(false);
        }, 3000);
      } else {
        // Move to the next day and reset current day completions.
        setCurrentDay(currentDay + 1);
        setCurrentDayCompleted([]);
      }
    }
  };

  // Render a row of meals. If "completed" is true, the cards show a completed state.
  const renderDayRow = (dayNumber, completed = false) => (
    <div className="day-row" key={dayNumber}>
      <h2 className="day-title">Day {dayNumber}</h2>
      <div className="diet-boxes">
        {mealsList.map((meal, index) => (
          <div
            key={index}
            className={`diet-card ${completed ? "active" : "breathing"}`}
          >
            <h3>{meal.name}</h3>
            <p>{meal.details}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="diet-container">
      <h1>Diet Plan</h1>
      {/* Render completed days */}
      {Array.from({ length: currentDay - 1 }, (_, i) => renderDayRow(i + 1, true))}

      {/* Render current day row */}
      <div className="day-row">
        <h2 className="day-title">Day {currentDay}</h2>
        <div className="diet-boxes">
          {mealsList.map((meal, index) => (
            <div
              key={index}
              className={`diet-card ${
                currentDayCompleted.includes(index) ? "active" : "breathing"
              }`}
              onClick={() => handleCardClick(index)}
            >
              <h3>{meal.name}</h3>
              <p>{meal.details}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        className={`complete-btn ${cycleCompleted ? "completed" : ""}`}
        onClick={handleComplete}
        disabled={currentDayCompleted.length !== mealsList.length || cycleCompleted}
      >
        {cycleCompleted ? "Cycle Completed! ✅" : "Mark as Completed"}
      </button>
    </div>
  );
};

export default DietPage;

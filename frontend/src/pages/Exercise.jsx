import React, { useState } from "react";
import "./Exercise.css";

const exercisesList = [
  { 
    name: "PCOD Workout", 
    duration: "10 mins", 
    calories: "150 kcal",
    videoUrl: "\myfirst.mp4" 
  },
  { 
    name: "Back Pain Workout", 
    duration: "10 mins", 
    calories: "150 kcal",
    videoUrl: "\myfirst.mp4" 
  },
  { 
    name: "Workout for Periods", 
    duration: "10 mins", 
    calories: "150 kcal",
    videoUrl: "\myfirst.mp4"  
  },
];

const ExercisePage = () => {
  // Track the current day (1 to 10)
  const [currentDay, setCurrentDay] = useState(1);
  // For the current day, track which exercise indices have been completed
  const [currentDayCompleted, setCurrentDayCompleted] = useState([]);
  // Flag to show cycle completion message
  const [cycleCompleted, setCycleCompleted] = useState(false);
  // Track which exercise's video is active (null if no modal open)
  const [activeVideoIndex, setActiveVideoIndex] = useState(null);

  // Instead of marking complete on card click, open the video modal
  const handleCardClick = (index) => {
    // Only allow opening video if exercise is not already completed
    if (!currentDayCompleted.includes(index)) {
      setActiveVideoIndex(index);
    }
  };

  // Called when user clicks "Complete Exercise" in the video modal
  const handleVideoComplete = () => {
    if (activeVideoIndex !== null && !currentDayCompleted.includes(activeVideoIndex)) {
      setCurrentDayCompleted([...currentDayCompleted, activeVideoIndex]);
    }
    setActiveVideoIndex(null);
  };

  // Mark the current day as completed (only enabled when all 3 exercises are done)
  const handleComplete = () => {
    if (currentDayCompleted.length === exercisesList.length) {
      // If the current day is the 10th, then complete the cycle and reset.
      if (currentDay === 10) {
        setCycleCompleted(true);
        // After a brief message display, reset to day 1.
        setTimeout(() => {
          setCurrentDay(1);
          setCurrentDayCompleted([]);
          setCycleCompleted(false);
        }, 3000);
      } else {
        // Move to the next day and reset the current day's completion.
        setCurrentDay(currentDay + 1);
        setCurrentDayCompleted([]);
      }
    }
  };

  // Render a row of exercises.
  // If "completed" is true, then the cards are rendered in a completed state.
  const renderDayRow = (dayNumber, completed = false) => {
    return (
      <div className="day-row" key={dayNumber}>
        <h2 className="day-title">Day {dayNumber}</h2>
        <div className="exercise-boxes">
          {exercisesList.map((exercise, index) => (
            <div
              key={index}
              className={`exercise-card ${completed ? "active" : "breathing"}`}
            >
              <h3>{exercise.name}</h3>
              <p>Duration: {exercise.duration}</p>
              <p>Calories: {exercise.calories}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="exercise-container">
      <h1>Workouts For You</h1>
      {/* Render completed days */}
      {Array.from({ length: currentDay - 1 }, (_, i) => renderDayRow(i + 1, true))}

      {/* Render current day row */}
      <div className="day-row">
        <h2 className="day-title">Day {currentDay}</h2>
        <div className="exercise-boxes">
          {exercisesList.map((exercise, index) => (
            <div
              key={index}
              className={`exercise-card ${
                currentDayCompleted.includes(index) ? "active" : "breathing"
              }`}
              onClick={() => handleCardClick(index)}
            >
              <h3>{exercise.name}</h3>
              <p>Duration: {exercise.duration}</p>
              <p>Calories: {exercise.calories}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        className={`complete-btn ${cycleCompleted ? "completed" : ""}`}
        onClick={handleComplete}
        disabled={currentDayCompleted.length !== exercisesList.length || cycleCompleted}
      >
        {cycleCompleted ? "Cycle Completed! ✅" : "Mark as Completed"}
      </button>

      {/* Modal for video display */}
      {activeVideoIndex !== null && (
        <div className="modal-overlay" onClick={() => setActiveVideoIndex(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{exercisesList[activeVideoIndex].name} Video</h2>
            <div className="video-container">
              <iframe
                width="560"
                height="315"
                src={exercisesList[activeVideoIndex].videoUrl}
                title="Exercise Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <button className="modal-complete-btn" onClick={handleVideoComplete}>
              Complete Exercise
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExercisePage;

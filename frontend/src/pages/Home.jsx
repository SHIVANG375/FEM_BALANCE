import React, { useEffect, useState } from "react";
import "./Home.css";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "./Firebase";

const db = getFirestore(app);
const auth = getAuth(app);

const Home = () => {
  const [userName, setUserName] = useState("");
  const [daysLeft, setDaysLeft] = useState(null);
  const [periodDay, setPeriodDay] = useState(null);
  const [pcosStatus, setPcosStatus] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (auth.currentUser) {
        const userRef = doc(db, "users", auth.currentUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const userData = userSnap.data();
          setUserName(userData.name);

          if (userData.lastPeriodDate) {
            const lastPeriod = new Date(userData.lastPeriodDate);
            const today = new Date();
            const cycleLength = 28;
            const periodDuration = 5;

            const nextPeriod = new Date(lastPeriod);
            nextPeriod.setDate(lastPeriod.getDate() + cycleLength);

            const daysSinceLastPeriod = Math.floor(
              (today - lastPeriod) / (1000 * 60 * 60 * 24)
            );
            const daysUntilNextPeriod = Math.floor(
              (nextPeriod - today) / (1000 * 60 * 60 * 24)
            );

            if (
              daysSinceLastPeriod >= 0 &&
              daysSinceLastPeriod < periodDuration
            ) {
              setPeriodDay(daysSinceLastPeriod + 1); // 1st, 2nd, etc.
            } else {
              setDaysLeft(daysUntilNextPeriod);
              setPeriodDay(null);
            }
          }
        }
      }
    };

    fetchUserData();
  }, []);

  useEffect(() => {
    const fetchPcosStatus = async () => {
      try {
        const response = await fetch("http://localhost:5000/predict-pcos", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId: auth.currentUser?.uid }),
        });

        const data = await response.json();
        setPcosStatus(data.hasPcos ? "PCOS Detected" : "No PCOS Detected");
      } catch (error) {
        console.error("Error fetching PCOS status:", error);
      }
    };

    fetchPcosStatus();
  }, []);

  return (
    <div className="dashboard-container">
      <div className="left-panel">
        <h1>Hi, {userName}!</h1>
        <p>FEMbalance is here to support you.</p>
      </div>

      <div className="right-panel">
        <div className="circular-tracker">
          <svg viewBox="0 0 100 100" className="progress-ring">
            <circle className="background-circle" cx="50" cy="50" r="45" />
            <circle
              className="progress-circle"
              cx="50"
              cy="50"
              r="45"
              strokeDasharray="283"
              strokeDashoffset={(daysLeft / 28) * 283}
            />
            <text x="50" y="50" className="tracker-text">
              {periodDay
                ? `${periodDay} day of period`
                : daysLeft > 0
                ? `${daysLeft} days until next period`
                : `${Math.abs(daysLeft)} days late`}
            </text>
          </svg>
        </div>

        <div className="pcos-status">
          <p>{pcosStatus}</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

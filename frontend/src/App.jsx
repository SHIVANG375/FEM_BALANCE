import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Calendar from "./pages/Calendar";
import PeriodInfo from "./pages/PeriodInfo";

import Home from "./pages/Home";

import Exercise from "./pages/Exercise";
import DietPage from "./pages/Diet";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/period-info" element={<PeriodInfo />} />
        <Route path="/exercise" element={<Exercise />} />
        <Route path="/diet" element={<DietPage />} />
      </Routes>
    </Router>
  );
}

export default App;

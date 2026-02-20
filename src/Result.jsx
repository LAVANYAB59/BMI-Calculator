import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./App.css";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const { bmi, category } = location.state || {};

  let image = "";

  if (category === "Underweight") {
    image = "https://i.pinimg.com/736x/40/e8/92/40e89203aaf5878e24eb4cd1e83d7bb2.jpg";
  } else if (category === "Normal") {
    image = "https://i.pinimg.com/1200x/be/a4/55/bea455d69cc8f2613e4ae842baa09bd9.jpg";
  } else if (category === "Overweight") {
    image = "https://i.pinimg.com/736x/8a/19/a0/8a19a09eac2866bb1a5c373539001bc4.jpg";
  } else {
    image = "https://i.pinimg.com/736x/42/31/35/4231353f69978f86f7472fe589224fb3.jpg";
  }

  return (
    <div className="bmi-container">
  <h2>Your BMI Result</h2>

  <div className="result-box">
    <h3>Your BMI: {bmi}</h3>
    <h3>Category: {category}</h3>
    <img src={image} alt={category} />
  </div>

  <button onClick={() => navigate("/")}>
    Calculate Again
  </button>
</div>

  );
}

export default Result;
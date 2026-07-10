import React from "react";

export const SecondsCounter = ({ seconds }) => {
  return (
    <div className="seconds-counter">
      <i className="fa-regular fa-clock counter-icon"></i>
      <span className="counter-number">{seconds}</span>
      <span className="counter-label">segundos</span>
    </div>
  );
};
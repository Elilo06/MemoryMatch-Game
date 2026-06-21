
import React from "react";
import "./Difficulty_ToggleSwitch.css";

const DifficultyToggleSwitch = (props) => {
  const { label, checked, onChange } = props;

  return (
    <div className="difficulty-container">
      <div className="difficulty-toggle-switch">
        <input type="checkbox" className="difficulty-checkbox"
               name={label} id={label}
               checked={checked} 
               onChange={onChange} 
        />
        <label className="difficulty-label" htmlFor={label}>
          <span className="difficulty-inner" />
          <span className="difficulty-switch-knob" />
        </label>
      </div>
    </div>
  );
};

export default DifficultyToggleSwitch;
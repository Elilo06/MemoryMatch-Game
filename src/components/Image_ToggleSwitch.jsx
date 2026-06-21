

import React from "react";
import "./Image_ToggleSwitch.css";

const ImageToggleSwitch = (props) => {
  const { label, checked, onChange } = props;

  return (
    <div className="image-toggle-container">
      <div className="image-toggle-switch">
        <input type="checkbox" className="image-toggle-checkbox"
               name={label} id={label}
               checked={checked} 
               onChange={onChange} 
        />
        <label className="image-toggle-label" htmlFor={label}>
          <span className="image-toggle-inner" />
          <span className="image-toggle-switch-knob" />
        </label>
      </div>
    </div>
  );
};

export default ImageToggleSwitch;
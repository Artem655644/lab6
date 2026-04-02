import React from "react";
import { ButtonProps } from "../types";

const Button: React.FC<ButtonProps> = ({
  text,
  onClick,
  type = "button",
  className = "",
}) => {
  return (
    <button type={type} onClick={onClick} className={`button ${className}`}>
      {text}
    </button>
  );
};

export default Button;
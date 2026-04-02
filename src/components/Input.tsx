import React from "react";
import { InputProps } from "../types";

const Input: React.FC<InputProps> = ({
  value,
  onChange,
  placeholder,
  type = "text",
  name,
}) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      name={name}
    />
  );
};

export default Input;
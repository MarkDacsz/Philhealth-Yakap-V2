import { forwardRef } from "react";
import { controlClass } from "./controlStyles";

const Input = forwardRef(function Input({ className = "", hasError = false, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={`${controlClass} ${hasError ? "border-red-300 focus:border-red-500 focus:ring-red-100" : ""} ${className}`.trim()}
      {...props}
    />
  );
});

export default Input;

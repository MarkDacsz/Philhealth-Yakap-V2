import { forwardRef } from "react";
import { controlClass } from "./controlStyles";

const Select = forwardRef(function Select({ className = "", hasError = false, children, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={`${controlClass} ${hasError ? "border-red-300 focus:border-red-500 focus:ring-red-100" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </select>
  );
});

export default Select;

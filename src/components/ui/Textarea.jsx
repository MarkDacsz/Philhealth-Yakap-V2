import { forwardRef } from "react";
import { controlClass } from "./controlStyles";

const Textarea = forwardRef(function Textarea({ className = "", hasError = false, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={`${controlClass} ${hasError ? "border-red-300 focus:border-red-500 focus:ring-red-100" : ""} ${className}`.trim()}
      {...props}
    />
  );
});

export default Textarea;

import { useState } from "react";

export function useFormState(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function reset() {
    setValues(initialValues);
    setSubmitted(false);
  }

  return { values, setField, setValues, submitted, setSubmitted, reset };
}

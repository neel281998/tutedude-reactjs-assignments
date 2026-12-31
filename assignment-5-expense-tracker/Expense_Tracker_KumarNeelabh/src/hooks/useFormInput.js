import { useState, useCallback } from 'react';

export function useFormInput(initialValues, validateFn) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = useCallback((e) => {
    const { name, type, value, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }, []);

  const setAllValues = useCallback((nextValues) => {
    setValues(nextValues);
    setErrors({});
  }, []);

  const validate = useCallback(() => {
    if (!validateFn) return true;
    const nextErrors = validateFn(values);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [values, validateFn]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  return { values, errors, handleChange, setAllValues, validate, reset };
}

import { useField, useFormikContext } from "formik";

export default function FormField({
  name,
  label,
  placeholder,
  type = "text",
  inputMode 
}) {
  const [field, meta] = useField(name);
  const { submitCount } = useFormikContext();

  const showError = submitCount > 0 && meta.error;

  return (
    <div className="field-wrap">
      <label className="label" htmlFor={name}>{label}</label>

      <input
        {...field}
        id={name}
        type={type}
        inputMode={inputMode}
        placeholder={placeholder}
        className={`input ${showError ? "error-input" : ""}`}
        autoComplete="off"
      />

      {showError && <p className="error-text">{meta.error}</p>}
    </div>
  );
}
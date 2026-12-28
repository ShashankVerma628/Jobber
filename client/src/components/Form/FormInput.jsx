const FormInput = ({ labelText, name, type, onInputChange, placeholderText, hint, value, disabled }) => (
  <div className="field">
    <label htmlFor={name}>{labelText}</label>
    <input
      type={type || "text"}
      name={name}
      id={name}
      placeholder={placeholderText}
      aria-describedby={hint ? `${name}-hint` : undefined}
      onChange={onInputChange}
      value={value ?? ""}
      disabled={disabled}
    />
    {hint && (
      <p className="hint" id={`${name}-hint`}>
        {hint}
      </p>
    )}
  </div>
);

export default FormInput;

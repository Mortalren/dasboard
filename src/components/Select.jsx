export const Select = ({ label, options, className = '', ...props }) => (
  <div className="input-wrapper">
    {label && <label>{label}</label>}
    <select className={`input-field ${className}`} {...props}>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);
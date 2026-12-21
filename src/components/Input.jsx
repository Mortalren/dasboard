export const Input = ({ label, className = '', ...props }) => (
  <div className="input-wrapper">
    {label && <label>{label}</label>}
    <input className={`input-field ${className}`} {...props} />
  </div>
);
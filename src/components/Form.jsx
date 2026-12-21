export const Form = ({ children, onSubmit, ...props }) => (
  <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} {...props}>
    {children}
  </form>
);
export const Avatar = ({ src, name }) => {
  if (src) {
    return <img src={src} alt={name} className="avatar" />;
  }

  return <kbd>{name.slice(0, 2).toUpperCase()}</kbd>;
};
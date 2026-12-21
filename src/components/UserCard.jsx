import { Avatar } from './Avatar';
import { Button } from './Button';
import { Icon } from './Icon';

export const UserCard = ({
  avatar,
  name,
  email,
  gender,
  age,
  location,
  isFavorite,
  onToggleFavorite,
  onClick,
}) => (
  <article className="custom-user-card" onClick={onClick}>
    {onToggleFavorite && (
      <Button
        variant="secondary"
        className="fav-star"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite();
        }}
      >
        <Icon
          name="Star"
          size={18}
          color={isFavorite ? '#facc15' : '#94a3b8'}
          fill={isFavorite ? '#facc15' : 'none'}
        />
      </Button>
    )}

    <Avatar src={avatar} name={name} />
    <h3 className="card-name">{name}</h3>

    {(gender || age) && (
      <p className="card-meta">
        {[gender, age].filter(Boolean).join(' ')}
      </p>
    )}

    {location && (
      <p className="card-info-line">
        <Icon name="MapPin" size={14} /> {location}
      </p>
    )}

    <p className="card-info-line">
      <Icon name="Mail" size={14} /> {email}
    </p>
  </article>
);
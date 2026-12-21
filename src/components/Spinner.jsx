import { Icon } from './Icon';

export const Spinner = () => (
  <div className="spinner-box">
    <Icon name="Loader2" size={32} className="spin-anim" />
    <span>Загрузка...</span>
  </div>
);
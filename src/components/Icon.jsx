import { icons } from 'lucide-react';

export const Icon = ({ name, size = 18, ...props }) => {
  const LucideIcon = icons[name];
  return LucideIcon ? <LucideIcon size={size} {...props} /> : null;
};
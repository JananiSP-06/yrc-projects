import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const VARIANTS = {
  primary: 'btn-primary',
  sun: 'btn-sun',
  leaf: 'btn-leaf',
  white: 'btn-white',
  alert: 'btn-alert',
};

/** Friendly pill button. Renders a router Link (to), an external link (href) or a <button>. */
export default function Button({ variant = 'primary', size, to, href, className, children, ...rest }) {
  const classes = cn('btn', VARIANTS[variant], size === 'sm' && 'btn-sm', className);
  if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={classes} {...rest}>{children}</a>;
  return <button type="button" className={classes} {...rest}>{children}</button>;
}

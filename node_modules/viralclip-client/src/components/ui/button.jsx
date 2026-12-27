import { cn } from '../lib/utils';

export const Button = ({ variant = 'default', size = 'default', children, className, onClick, ...props }) => {
  const variants = {
    default: 'bg-primary text-white hover:bg-primary-dark',
    outline: 'border border-primary text-primary hover:bg-primary/10',
    secondary: 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };

  const sizes = {
    default: 'px-4 py-2 rounded-md text-sm',
    sm: 'px-3 py-2 rounded text-sm',
    lg: 'px-6 py-3 rounded-md text-base',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center',
        variants.variant,
        sizes.size,
        className,
      )}
      {...props}
    />
  );
};
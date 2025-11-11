import React from 'react';
import { clsx } from 'clsx';

const Card = ({ 
  children, 
  className, 
  padding = 'p-6', 
  shadow = 'shadow-lg',
  hover = false,
  ...props 
}) => {
  return (
    <div 
      className={clsx(
        'bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700',
        shadow,
        padding,
        hover && 'hover:shadow-xl transition-shadow duration-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
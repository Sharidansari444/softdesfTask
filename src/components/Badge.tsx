import React from 'react';

interface BadgeProps {
  variant: 'hot' | 'discount';
  text: string;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ variant, text, className = '' }) => {
  const baseClasses = 'inline-flex items-center px-2 py-1 text-xs font-medium rounded';
  
  const variantClasses = {
    hot: 'bg-primary-red text-white',
    discount: 'bg-primary-red text-white'
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {text}
    </span>
  );
};

export default Badge;

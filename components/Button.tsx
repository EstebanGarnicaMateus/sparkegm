
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  const baseClasses = 'w-full text-center text-lg font-bold py-4 rounded-button transition-transform duration-100 ease-out select-none';

  const variantClasses = {
    primary: 'bg-brand-primary text-white shadow-button-primary active:translate-y-0.5 active:shadow-button-primary-active',
    secondary: 'bg-gray-100 text-neutral-text border border-gray-200',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
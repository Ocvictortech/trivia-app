
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, className, variant = 'primary', ...props }) => {
  const baseClasses = "w-full text-2xl px-6 py-4 border-4 rounded-lg focus:outline-none transition-transform transform duration-150 ease-in-out";
  const variantClasses = {
    primary: "bg-green-600 text-zinc-900 border-green-400 hover:bg-green-500 active:scale-95",
    secondary: "bg-zinc-800 text-green-400 border-green-800 hover:bg-zinc-700 hover:border-green-600 active:scale-95",
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;

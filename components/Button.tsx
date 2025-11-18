import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300 font-medium disabled:opacity-50";
  
  const variants = {
    primary: "bg-black text-white hover:bg-coffee-900 border border-black hover:border-coffee-900",
    outline: "bg-transparent text-black border border-black hover:bg-black hover:text-white",
    white: "bg-white text-black hover:bg-gray-100 border border-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};
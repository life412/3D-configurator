import { ButtonHTMLAttributes, ReactNode } from 'react';

export default function Button({ children, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      className={`px-4 py-2 rounded-2xl font-semibold shadow-2xl bg-primary text-white transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-accent ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

import type { ReactNode } from "react";

interface ButtonProps {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

export  const Button = ({ onClick, children, className = "" }: ButtonProps) => {
  return (
    <button
      className={`
    px-6 py-3 rounded-full outline-none cursor-pointer border-transparent relative overflow-hidden border  bg-violet-600
    ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
 
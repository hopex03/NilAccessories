import React from "react";

export default function Button(
  { className = "", children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>
) {
  return (
    <button
      className={`bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-full text-sm transition shadow ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
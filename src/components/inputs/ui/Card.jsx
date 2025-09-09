import React from "react";

export default function Card({ children, className = "" }) {
  return (
    <div className={`p-4 rounded-xl shadow border bg-white ${className}`}>
      {children}
    </div>
  );
}

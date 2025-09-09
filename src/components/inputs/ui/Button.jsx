import React from "react";
import clsx from "clsx";



export default function Button({ variant="primary", className="", ...props }) {
  const base =
    "px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  const styles = {
    primary: "bg-black text-white hover:bg-gray-800",
    outline: "border border-black text-black hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };
  return <button className={clsx(base, styles[variant], className)} {...props} />;
}

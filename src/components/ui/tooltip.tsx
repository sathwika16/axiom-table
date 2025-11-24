"use client";

import { useState } from "react";

export default function Tooltip({
  text,
  children,
}: {
  text: string;
  children: React.ReactNode;
}) {
  const [show, setShow] = useState(false);

  return (
    <span
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}

      {show && (
        <span className="absolute left-1/2 -translate-x-1/2 -top-7 whitespace-nowrap bg-white text-black text-xs px-2 py-1 rounded shadow-lg z-50">
          {text}
        </span>
      )}
    </span>
  );
}

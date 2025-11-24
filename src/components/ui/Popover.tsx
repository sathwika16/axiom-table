"use client";

import { useState } from "react";

export default function Popover({
  trigger,
  content,
}: {
  trigger: React.ReactNode;
  content: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <span onClick={() => setOpen(!open)}>{trigger}</span>

      {open && (
        <div className="absolute left-0 mt-2 w-48 bg-[#1a1b1e] border border-white/10 rounded p-3 shadow-xl z-40">
          {content}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";

export default function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {
  const [value, setValue] = useState("");

  return (
    <div className="px-4 py-3">
      <input
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onSearch(e.target.value);
        }}
        placeholder="Search tokens..."
        className="w-full bg-[#1a1c1f] border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-white/20 transition"
      />
    </div>
  );
}

import * as React from "react";

export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="table-scroll w-full overflow-x-auto rounded-xl border border-white/10 bg-[#0c0d0f] shadow-[0_0_20px_rgba(0,0,0,0.3)]">
      <table className="w-full min-w-[650px] table-auto">{children}</table>
    </div>
  );
}

export function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="bg-[#1a1c1f] text-white/50 text-xs uppercase tracking-wide">
      {children}
    </thead>
  );
}

export function TableHeaderCell({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-3 text-left text-xs sm:text-sm font-medium whitespace-nowrap">
      {children}
    </th>
  );
}

export function TableBody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TableRow({ children }: { children: React.ReactNode }) {
  return (
    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors duration-150 text-sm sm:text-base h-14 sm:h-auto">
      {children}
    </tr>
  );
}

export function TableCell({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-4 text-sm text-white/90">{children}</td>;
}

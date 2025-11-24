"use client";

import { TableRow, TableCell } from "../ui/table";

export default function LoadingRow() {
  return (
    <TableRow>
      {Array.from({ length: 6 }).map((_, i) => (
        <TableCell key={i}>
          <div className="h-4 w-20 shimmer rounded bg-neutral-800/50" />
        </TableCell>
      ))}
    </TableRow>
  );
}

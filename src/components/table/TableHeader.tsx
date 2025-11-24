"use client";

import { TableHead, TableHeaderCell } from "../ui/table";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { setSort } from "@/redux/sortSlice";
import type { SortKey } from "@/redux/sortSlice";

export default function TableHeader() {
  const dispatch = useDispatch();
  const sort = useSelector((s: RootState) => s.sort);

  const arrow = (key: SortKey) =>
    sort.key === key ? (sort.direction === "asc" ? "▲" : "▼") : "△";

  return (
    <TableHead>
      <tr>
        <TableHeaderCell>
          <button onClick={() => dispatch(setSort("symbol"))}
            className="flex items-center gap-1 hover:text-white/80 transition">
            Token {arrow("symbol")}
          </button>
        </TableHeaderCell>

        <TableHeaderCell>
          <button onClick={() => dispatch(setSort("price"))}
            className="flex items-center gap-1 hover:text-white/80 transition">
            Price {arrow("price")}
          </button>
        </TableHeaderCell>

        <TableHeaderCell>
          <button onClick={() => dispatch(setSort("change24h"))}
            className="flex items-center gap-1 hover:text-white/80 transition">
            24h% {arrow("change24h")}
          </button>
        </TableHeaderCell>

        <TableHeaderCell>
          <button onClick={() => dispatch(setSort("volume24h"))}
            className="flex items-center gap-1 hover:text-white/80 transition">
            Volume {arrow("volume24h")}
          </button>
        </TableHeaderCell>

        <TableHeaderCell>
          <button onClick={() => dispatch(setSort("liquidity"))}
            className="flex items-center gap-1 hover:text-white/80 transition">
            Liquidity {arrow("liquidity")}
          </button>
        </TableHeaderCell>

        <TableHeaderCell>
          <button onClick={() => dispatch(setSort("age"))}
            className="flex items-center gap-1 hover:text-white/80 transition">
            Age {arrow("age")}
          </button>
        </TableHeaderCell>
      </tr>
    </TableHead>
  );
}


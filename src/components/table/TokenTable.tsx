"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useTokensQuery } from "@/hooks/useTokensQuery";

import { Table, TableBody } from "../ui/table";
import TableHeader from "./TableHeader";
import TokenRow from "./TokenRow";
import LoadingRow from "./LoadingRow";
import SearchBar from "./SearchBar";
import Pagination from "./Pagination";

export default function TokenTable() {
  const activeTab = useSelector((state: RootState) => state.ui.activeTab);
  const sort = useSelector((state: RootState) => state.sort);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useTokensQuery(activeTab, page, search);

  const sorted = [...(data || [])].sort((a, b) => {
    const key = sort.key;
    const dir = sort.direction === "asc" ? 1 : -1;

    const valA = a[key];
    const valB = b[key];

    if (typeof valA === "number" && typeof valB === "number") {
      return (valA - valB) * dir;
    }
    if (typeof valA === "string" && typeof valB === "string") {
      return valA.localeCompare(valB) * dir;
    }
    return 0;
  });

  return (
    <>
      {/* SEARCH BAR */}
      <SearchBar
        onSearch={(q) => {
          setSearch(q);
          setPage(1); // reset pagination when searching
        }}
      />

      <Table>
        <TableHeader />

        <TableBody>
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => <LoadingRow key={i} />)}

          {sorted.map((token) => (
            <TokenRow key={token.id} token={token} />
          ))}
        </TableBody>
      </Table>

      {/* PAGINATION */}
      <Pagination onLoadMore={() => setPage((p) => p + 1)} />
    </>
  );
}



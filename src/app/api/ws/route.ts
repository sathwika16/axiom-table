import { NextResponse } from "next/server";
import { TOKENS } from "@/lib/tokens"; // your mock data
import { TokenCategory } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const category = searchParams.get("category") as TokenCategory | null;
  const page = Number(searchParams.get("page") ?? "1");
  const search = searchParams.get("search")?.toLowerCase() ?? "";

  // Page size (how many rows per “Load More”)
  const PAGE_SIZE = 20;

  // 1️⃣ FILTER BY CATEGORY
  let filtered = category
    ? TOKENS.filter((t) => t.category === category)
    : [...TOKENS];

  // 2️⃣ FILTER BY SEARCH QUERY
  if (search.trim() !== "") {
    filtered = filtered.filter(
      (t) =>
        t.symbol.toLowerCase().includes(search) ||
        t.name.toLowerCase().includes(search)
    );
  }

  // 3️⃣ PAGINATION: return only rows for current page
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const paginated = filtered.slice(start, end);

  return NextResponse.json(paginated);
}


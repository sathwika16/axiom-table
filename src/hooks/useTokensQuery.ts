import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Token, TokenCategory } from "@/lib/types";

export function useTokensQuery(category: TokenCategory, page: number, search: string) {
  return useQuery<Token[]>({
    queryKey: ["tokens", category, page, search],
    queryFn: async () => {
      const res = await api.get(
        `/tokens?category=${category}&page=${page}&search=${encodeURIComponent(search)}`
      );
      return res.data;
    },
    refetchInterval: 10_000,
  });
}

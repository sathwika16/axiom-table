import { ReactNode } from "react";

export type TokenCategory = "new" | "final" | "migrated";

export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume24h: number;
  liquidity: number;
  age: string;
  category: TokenCategory;
}

// Live WebSocket update
export interface PriceUpdate {
  id: string;
  price: number;
  change24h: number;
  timestamp: number;
}


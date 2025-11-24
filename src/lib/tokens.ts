import { Token } from "./types";

export const TOKENS: Token[] = [
  {
    id: "1",
    symbol: "SOL",
    name: "Solana",
    price: 160.25,
    change24h: 2.3,
    volume24h: 98000000,
    liquidity: 70000000,
    age: "2 yrs",
    category: "new",
  },
  {
    id: "2",
    symbol: "ETH",
    name: "Ethereum",
    price: 3200.15,
    change24h: -0.8,
    volume24h: 150000000,
    liquidity: 110000000,
    age: "5 yrs",
    category: "final",
  },
  {
    id: "3",
    symbol: "MIG",
    name: "Migrated Token",
    price: 1.25,
    change24h: 4.5,
    volume24h: 850000,
    liquidity: 400000,
    age: "3 mo",
    category: "migrated",
  }
];

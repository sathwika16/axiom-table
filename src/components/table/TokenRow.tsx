"use client";

import { TableRow, TableCell } from "../ui/table";
import { Token } from "@/lib/types";
import Text from "../shared/Text";
import Tooltip from "../shared/Tooltip";
import Popover from "../ui/Popover";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { openModal } from "@/redux/uiSlice";

export default function TokenRow({ token }: { token: Token }) {
  const dispatch = useDispatch();
  const live = useSelector((s: RootState) => s.websocket.prices[token.id]);

  const price = live?.price ?? token.price;
  const change = live?.change24h ?? token.change24h;

  const changeColor =
    change > 0 ? "text-up" : change < 0 ? "text-down" : "text-white";

  const flashClass =
    live && live.price !== token.price
      ? change > 0
        ? "bg-up/20"
        : "bg-down/20"
      : "";

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          <Tooltip content={`${token.name} • ${token.category.toUpperCase()}`}>
            <button
              onClick={() => dispatch(openModal(token.id))}
              className="font-medium cursor-pointer hover:underline"
            >
              {token.symbol}
            </button>
          </Tooltip>

          {/* Popover menu */}
          <Popover
            trigger={
              <span className="text-white/40 hover:text-white cursor-pointer text-lg">
                ⋮
              </span>
            }
            content={
              <div className="space-y-1 text-sm">
                <p className="text-white/80">Symbol: {token.symbol}</p>
                <p className="text-white/80">Name: {token.name}</p>
                <p className="text-white/80">
                  Category: {token.category.toUpperCase()}
                </p>
                <p className="text-white/80">
                  Liquidity: ${token.liquidity.toLocaleString()}
                </p>
              </div>
            }
          />
        </div>
      </TableCell>

      <TableCell>
        <span
          className={`transition-colors duration-500 px-1 rounded ${flashClass}`}
        >
          ${price.toFixed(4)}
        </span>
      </TableCell>

      <TableCell>
        <Text className={changeColor}>{change.toFixed(2)}%</Text>
      </TableCell>

      <TableCell>
        <Text>${token.volume24h.toLocaleString()}</Text>
      </TableCell>

      <TableCell>
        <Text>${token.liquidity.toLocaleString()}</Text>
      </TableCell>

      <TableCell>
        <Text>{token.age}</Text>
      </TableCell>
    </TableRow>
  );
}

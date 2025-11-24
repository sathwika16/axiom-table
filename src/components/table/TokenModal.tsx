"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import Modal from "../ui/modal";
import { closeModal } from "@/redux/uiSlice";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale);

export default function TokenModal() {
  const dispatch = useDispatch();
  const modalTokenId = useSelector((s: RootState) => s.ui.modalTokenId);

  // WebSocket live data
  const liveTokens = useSelector((s: RootState) => s.websocket.prices);

  // Static master list (from initial API)
  const allStatic = useSelector((s: RootState) => s.ui.allTokens);

  if (!modalTokenId) return null;

  // Base token information (symbol, name, age, etc.)
  const baseToken = allStatic.find((t) => t.id === modalTokenId);

  // Live price + change info
  const liveToken = liveTokens[modalTokenId];

  if (!baseToken || !liveToken) return null;

  const merged = { ...baseToken, ...liveToken };

  const price = merged.price;
  const change = merged.change24h;

  const changeColor =
    change > 0 ? "text-up" : change < 0 ? "text-down" : "text-white";

  // Fake chart data
  const chartData = {
    labels: Array.from({ length: 30 }, (_, i) => i),
    datasets: [
      {
        data: Array.from({ length: 30 }, () => price + (Math.random() - 0.5) * 0.02),
        borderColor: change > 0 ? "#00C48C" : "#FF4D4F",
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.3,
      },
    ],
  };

  return (
    <Modal open={true} onClose={() => dispatch(closeModal())}>
      <div className="space-y-5 p-1">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">{merged.symbol}</h2>
          <button
            className="text-white/80 hover:text-white text-lg"
            onClick={() => dispatch(closeModal())}
          >
            ✕
          </button>
        </div>

        <div>
          <p className="text-2xl font-bold">${price.toFixed(4)}</p>
          <p className={`text-sm ${changeColor}`}>{change.toFixed(2)}%</p>
        </div>

        <div className="bg-neutral-800 p-3 rounded-lg">
          <Line data={chartData} />
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm pt-1">
          <div>
            <p className="text-neutral-400">Volume (24h)</p>
            <p>${merged.volume24h.toLocaleString()}</p>
          </div>

          <div>
            <p className="text-neutral-400">Liquidity</p>
            <p>${merged.liquidity.toLocaleString()}</p>
          </div>

          <div>
            <p className="text-neutral-400">Age</p>
            <p>{merged.age}</p>
          </div>
        </div>
      </div>
    </Modal>
  );
}

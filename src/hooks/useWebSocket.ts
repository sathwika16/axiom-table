"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAllTokens, updatePrices } from "@/redux/websocketSlice";

export function useWebSocket() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Local dev: ws://localhost:3000
    // Vercel: wss://<your-domain>/api/ws
    const WS_URL =
      process.env.NODE_ENV === "development"
        ? "ws://localhost:3000/api/ws"
        : `wss://${window.location.host}/api/ws`;

    const ws = new WebSocket(WS_URL);

    ws.onopen = () => console.log("WS connected");

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      if (msg.type === "init") {
        dispatch(setAllTokens(msg.data));
      }

      if (msg.type === "prices") {
        dispatch(updatePrices(msg.data));
      }
    };

    ws.onerror = (err) => console.log("WebSocket error:", err);

    ws.onclose = () => console.log("WS disconnected");

    return () => ws.close();
  }, [dispatch]);
}

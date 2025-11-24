"use client";

import { Provider } from "react-redux";
import { store } from "@/redux/store";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState, useEffect } from "react";

import { useWebSocket } from "@/hooks/useWebSocket";


function WebSocketManager() {
  // run WS only after client mounts
  useWebSocket();
  return null;
}

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <WebSocketManager />
        {children}
      </QueryClientProvider>
    </Provider>
  );
}



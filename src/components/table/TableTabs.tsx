"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { setTab } from "@/redux/uiSlice";
import { TokenCategory } from "@/lib/types";

const tabs = [
  { label: "New Pairs", value: "new" },
  { label: "Final Stretch", value: "final" },
  { label: "Migrated", value: "migrated" },
];

export default function TableTabs() {
  const dispatch = useDispatch();
  const activeTab = useSelector((s: RootState) => s.ui.activeTab);

  return (
    <div className="flex items-center gap-8 px-4 pt-5 pb-3 border-b border-white/10">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => dispatch(setTab(tab.value as TokenCategory))}
          className={`relative pb-2 text-sm font-medium transition-colors ${
            activeTab === tab.value
              ? "text-white"
              : "text-white/50 hover:text-white/80"
          }`}
        >
          {tab.label}

          {/* Animated underline */}
          {activeTab === tab.value && (
            <span className="absolute left-0 -bottom-px h-0.5 w-full bg-white rounded-full animate-fade" />
          )}
        </button>
      ))}
    </div>
  );
}

"use client";

export default function Pagination({ onLoadMore }: { onLoadMore: () => void }) {
  return (
    <div className="flex justify-center py-4">
      <button
        onClick={onLoadMore}
        className="px-4 py-2 text-sm bg-white/10 hover:bg-white/20 rounded-lg transition"
      >
        Load More
      </button>
    </div>
  );
}

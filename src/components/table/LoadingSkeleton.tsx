export default function LoadingSkeleton() {
  return (
    <div className="space-y-2 mt-4">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="h-12 w-full animate-pulse rounded-md bg-neutral-800/40"
        >
          <div className="h-full w-full shimmer rounded-md" />
        </div>
      ))}
    </div>
  );
}

export default function Text({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`text-sm tracking-tight ${className}`}>{children}</span>;
}

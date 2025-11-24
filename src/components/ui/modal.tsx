"use client";

export default function Modal({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-[#0f1012] rounded-xl p-6 w-full max-w-lg shadow-lg border border-white/10">
        <button
          onClick={onClose}
          className="text-white/70 hover:text-white absolute top-3 right-4 text-xl"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
export function StartBlock() {
  return (
    <div className="relative z-10 flex items-center p-0.5 mb-6">
      <div className="bg-primary text-white px-5 py-3 rounded-lg shadow-md flex items-center gap-3 border border-primary/20 relative z-20">
        <span className="material-symbols-outlined text-[20px]">flag</span>
        <span className="font-bold text-sm tracking-wide">Start</span>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="relative flex h-12 w-12">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-blue opacity-25" />
          <span className="relative inline-flex h-12 w-12 rounded-full border-2 border-neon-blue/40 border-t-neon-blue" />
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-mist">
          Membentangkan sayap...
        </p>
      </div>
    </div>
  );
}

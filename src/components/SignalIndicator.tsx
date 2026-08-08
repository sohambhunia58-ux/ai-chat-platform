export default function SignalIndicator() {
  return (
    <div className="flex items-center gap-2 py-1" aria-label="Assistant is responding">
      <div className="flex items-center gap-[3px] h-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="w-[3px] bg-signal rounded-full animate-pulse-trace"
            style={{
              height: `${[6, 12, 8, 14, 6][i]}px`,
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>
      <span className="text-xs text-muted font-mono tracking-wide">receiving</span>
    </div>
  );
}

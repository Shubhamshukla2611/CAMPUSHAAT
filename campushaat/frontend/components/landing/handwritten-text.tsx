export function HandwrittenText({
  text,
  className = "",
  rotation = "-rotate-6",
}: {
  text: React.ReactNode;
  className?: string;
  rotation?: string;
}) {
  return (
    <div
      className={`absolute pointer-events-none opacity-60 ${rotation} ${className}`}
      aria-hidden="true"
    >
      <div className="font-[family-name:var(--font-handwriting)] text-xl sm:text-2xl leading-tight">
        {text}
      </div>
    </div>
  );
}

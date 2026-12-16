/** Marks sample content that still needs to be replaced with real details */
export function PlaceholderBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`label inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[0.62rem] text-accent-ink ${className}`}>
      Placeholder
    </span>
  );
}

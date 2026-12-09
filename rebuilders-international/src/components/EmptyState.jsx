/** Friendly placeholder for a list the dashboard has not filled yet. */
export default function EmptyState({ title = "Nothing here yet", text = "Check back soon.", className = "" }) {
  return (
    <div className={`border border-dashed border-brand-ink/20 bg-white px-6 py-14 text-center ${className}`}>
      <p className="font-display text-lg font-extrabold">{title}</p>
      <p className="mt-1 text-sm text-brand-ink/60">{text}</p>
    </div>
  );
}

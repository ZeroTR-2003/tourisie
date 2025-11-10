export default function Loading() {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-sand-50/70 backdrop-blur-sm">
      <span className="loader" aria-hidden />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

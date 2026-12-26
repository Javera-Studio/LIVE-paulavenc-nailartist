export default function Stars() {
  return (
    <div
      role="img"
      aria-label="5 von 5 Sternen"
      className="flex items-center justify-center gap-1 text-gold"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.5l2.95 6.36 6.8.7-5.1 4.78 1.45 6.86L12 17.77 5.9 21.2l1.45-6.86-5.1-4.78 6.8-.7L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

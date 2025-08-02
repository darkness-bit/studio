export function Logo() {
  return (
    <div className="mb-6 flex items-center justify-center gap-2">
      <svg
        className="h-8 w-8 text-primary"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="5" width="16" height="14" rx="2" ry="2"></rect>
        <circle cx="10" cy="12" r="4"></circle>
        <line x1="18" y1="12" x2="22" y2="12"></line>
        <line x1="6" y1="12" x2="6" y2="12.01"></line>
      </svg>
      <h1 className="text-2xl font-bold text-primary">MMSBIZ</h1>
    </div>
  );
}

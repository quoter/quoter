const icons = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  back: "M19 12H5m6-6-6 6 6 6",
  bell: "M5 16c1-2 1-3 1-7a6 6 0 1 1 12 0c0 4 0 5 1 7l1 1H4ZM10 20q2 3 4 0M12 2v1",
  copy: "M4 4h11v4M4 4v12h4M9 9h11v12H9Z",
  external: "M6 18 18 6M7 6h11v11",
  image:
    "M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 17l6-6 5 5 3-3 4 4M14 8a1 1 0 1 0 2 0 1 1 0 1 0-2 0",
  pin: "m14 3 7 7m-1-1-6 5-.5 4.5-8-8L10 10l5-6M9.5 14.5 3 21",
  save: "M5 3h14v18l-7-5-7 5Z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  shuffle:
    "M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 5-3h2m-3-3 3 3-3 3",
  tag: "M10 3 6 21M18 3l-4 18M4 8h17M3 16h17",
};

export function Icon({
  className = "size-[1.16em]",
  name,
}: {
  className?: string;
  name: keyof typeof icons;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`flex-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.1"
      viewBox="0 0 24 24"
    >
      <path d={icons[name]} />
    </svg>
  );
}

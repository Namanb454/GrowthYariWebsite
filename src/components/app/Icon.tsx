const paths = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  swap: "M4 8h14l-3.5-3.5M20 16H6l3.5 3.5",
  minus: "M6 12h12",
  help: "M9 9.2a3 3 0 1 1 4.2 2.7c-.9.4-1.2 1-1.2 1.9M12 17.4v.1",
  phone: "M6 3h3.5l1.8 4.6-2.3 1.5a12 12 0 0 0 5.9 5.9l1.5-2.3L21 14.5V18a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z",
  mic: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21",
  play: "M8 5.5v13l10.5-6.5z",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1",
  file: "M7 3h7l5 5v13H7zM14 3v5h5",
  chat: "M4 5h16v11H9l-5 4z",
  home: "M4 11l8-7 8 7v9H4z",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.2M18 14.5a6 6 0 0 1 3.5 5.5",
  send: "M21 3L3 10.5l7 3 3 7z",
  job: "M3 8h18v12H3zM9 8V4h6v4",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  spark: "M12 3l2 6.5L20.5 12 14 14l-2 7-2-7-6.5-2L10 9.5z",
  video: "M3 6h12v12H3zM15 10.5l6-3.5v10l-6-3.5z",
  mail: "M3 5h18v14H3zM3 7l9 7 9-7",
  edit: "M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z",
};
export type IconName = keyof typeof paths;

/** The product's line icons. */
export function Icon({ name, className = "size-[18px]" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 fill-none stroke-current stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>
      <path d={paths[name]} />
    </svg>
  );
}

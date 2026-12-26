// Simple vector icons used for the desktop icons, taskbar, and window title bars.
// (This file keeps its old name so older pages that import it still work.)
const ICONS = {
  pdf: <><path d="M14 6h26l12 12v40a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#fff" stroke="#aebbd1" strokeWidth="2"/><path d="M40 6v12h12" fill="#dde6f4" stroke="#aebbd1" strokeWidth="2" strokeLinejoin="round"/><rect x="6" y="28" width="38" height="17" rx="3" fill="#d8402f"/><text x="25" y="41" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="12" fill="#fff">PDF</text><rect x="18" y="50" width="28" height="3" rx="1.5" fill="#c9d4e5"/></>,
  list: <><path d="M14 6h26l12 12v40a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#fff" stroke="#aebbd1" strokeWidth="2"/><path d="M40 6v12h12" fill="#dde6f4" stroke="#aebbd1" strokeWidth="2" strokeLinejoin="round"/><circle cx="21" cy="24" r="2.5" fill="#2a6bd1"/><rect x="28" y="22.3" width="22" height="3.4" rx="1.7" fill="#c9d4e5"/><circle cx="21" cy="31" r="2.5" fill="#2a6bd1"/><rect x="28" y="29.3" width="16" height="3.4" rx="1.7" fill="#c9d4e5"/><circle cx="21" cy="38" r="2.5" fill="#2a6bd1"/><rect x="28" y="36.3" width="22" height="3.4" rx="1.7" fill="#c9d4e5"/><circle cx="21" cy="45" r="2.5" fill="#2a6bd1"/><rect x="28" y="43.3" width="16" height="3.4" rx="1.7" fill="#c9d4e5"/><circle cx="21" cy="52" r="2.5" fill="#2a6bd1"/><rect x="28" y="50.3" width="22" height="3.4" rx="1.7" fill="#c9d4e5"/></>,
  folder: <><path d="M6 18a4 4 0 0 1 4-4h14l6 6h24a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#e3a62b"/><path d="M6 27a3 3 0 0 1 3-3h46a3 3 0 0 1 3 3v25a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#f7c948"/><path d="M6 27a3 3 0 0 1 3-3h46a3 3 0 0 1 3 3v2H6z" fill="#fbe08a"/></>,
  image: <><path d="M14 6h26l12 12v40a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#fff" stroke="#aebbd1" strokeWidth="2"/><path d="M40 6v12h12" fill="#dde6f4" stroke="#aebbd1" strokeWidth="2" strokeLinejoin="round"/><rect x="18" y="24" width="28" height="22" rx="2" fill="#7db7ee"/><circle cx="39" cy="31" r="3.2" fill="#ffd24a"/><path d="M18 46V40c5-5 9-6 14-3 4-3 9-3 14 1v8z" fill="#4aa83a"/><rect x="18" y="50" width="20" height="3" rx="1.5" fill="#c9d4e5"/></>,
  mail: <><rect x="6" y="14" width="52" height="36" rx="4" fill="#fff" stroke="#aebbd1" strokeWidth="2"/><path d="M8 18l24 19 24-19" fill="none" stroke="#2a6bd1" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/></>,
  home: <><path d="M32 9 6 31h9v22a2 2 0 0 0 2 2h10V40h10v15h10a2 2 0 0 0 2-2V31h9z" fill="#fff"/></>,
  photo: <><rect x="8" y="12" width="48" height="40" rx="4" fill="none" stroke="currentColor" strokeWidth="3"/><circle cx="22" cy="26" r="5" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M10 46l14-14 10 10 8-8 12 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/></>,
};

// Older names used by the Photography page's placeholder frames.
const ALIAS = { fish: "photo", star: "photo" };

export default function Sprite({ name, size, scale, label }) {
  const icon = ICONS[ALIAS[name] || name];
  const px = size || (scale ? scale * 14 : 48);
  return (
    <svg viewBox="0 0 64 64" width={px} height={px} focusable="false"
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {icon}
    </svg>
  );
}

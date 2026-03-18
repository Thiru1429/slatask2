import { useCarStore } from "../store/useCarStore";
import { CATEGORIES } from "../data/config";

/* SVG icons for each car category */
const ICONS = {
  car: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1l3-4h10l3 4h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
      <circle cx="7.5" cy="17" r="2.5"/><circle cx="16.5" cy="17" r="2.5"/>
    </svg>
  ),
  glass: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="3" width="18" height="14" rx="3"/>
      <path d="M3 9h18M9 3v14"/>
    </svg>
  ),
  wheel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>
      <line x1="12" y1="3" x2="12" y2="9"/><line x1="12" y1="15" x2="12" y2="21"/>
      <line x1="3" y1="12" x2="9" y2="12"/><line x1="15" y1="12" x2="21" y2="12"/>
    </svg>
  ),
  door: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="4" y="2" width="16" height="20" rx="2"/>
      <circle cx="15" cy="12" r="1.2"/>
    </svg>
  ),
  spoiler: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M3 18h18M7 18V8c0-2.5 2-4 5-4s5 1.5 5 4v10"/>
      <line x1="7" y1="14" x2="17" y2="14"/>
    </svg>
  ),
  exhaust: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/>
      <path d="M12 12h.01"/>
    </svg>
  ),
  mirror: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <ellipse cx="12" cy="12" rx="9" ry="6"/>
      <line x1="12" y1="6" x2="12" y2="18"/>
    </svg>
  ),
  roof: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M3 12L12 4l9 8"/><rect x="5" y="12" width="14" height="8" rx="1"/>
    </svg>
  ),
  skirts: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="2" y="14" width="20" height="4" rx="2"/>
      <path d="M5 14V10m6 4V10m6 4V10"/>
    </svg>
  ),
  lights: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="4"/>
      <line x1="12" y1="2" x2="12" y2="5"/>
      <line x1="12" y1="19" x2="12" y2="22"/>
      <line x1="2" y1="12" x2="5" y2="12"/>
      <line x1="19" y1="12" x2="22" y2="12"/>
      <line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/>
      <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/>
      <line x1="19.78" y1="4.22" x2="17.66" y2="6.34"/>
      <line x1="6.34" y1="17.66" x2="4.22" y2="19.78"/>
    </svg>
  ),
};

export default function RightIcons() {
  const { activeCategory, setActiveCategory } = useCarStore();

  return (
    <div className="right-icons">
      {CATEGORIES.map(({ id, label, icon }) => (
        <button
          key={id}
          className={`icon-btn ${activeCategory === id ? "active" : ""}`}
          title={label}
          onClick={() => setActiveCategory(activeCategory === id ? null : id)}
        >
          {ICONS[icon]}
        </button>
      ))}
      {/* Rotate / reset hint */}
      <button
        className="icon-btn"
        title="Close panel"
        style={{ marginTop: 8, border: activeCategory ? "2px solid var(--accent)" : undefined }}
        onClick={() => setActiveCategory(null)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
          <path d="M3 3v5h5"/>
        </svg>
      </button>
    </div>
  );
}

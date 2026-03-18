import { useCarStore } from "../store/useCarStore";
import {
  CATEGORIES,
  PAINT_COLORS, PAINT_FINISHES,
  WHEEL_DESIGNS, WHEEL_COLORS,
  GLASS_TYPES, GLASS_TINTS,
  SPOILER_STYLES, EXHAUST_STYLES,
  MIRROR_COLORS, ROOF_TYPES,
  LIGHT_TYPES, DOOR_HANDLES, SKIRT_STYLES,
} from "../data/config";

/* Map: category + tab → option array + store key */
const OPTIONS_MAP = {
  body: [
    { label: "Color",  options: PAINT_COLORS,   key: "paintColor",  swatch: true },
    { label: "Finish", options: PAINT_FINISHES,  key: "paintFinish", swatch: false },
  ],
  glass: [
    { label: "Type",   options: GLASS_TYPES,  key: "glassType",  swatch: false },
    { label: "Tint",   options: GLASS_TINTS,  key: "glassTint",  swatch: true },
  ],
  wheels: [
    { label: "Design", options: WHEEL_DESIGNS, key: "wheelDesign", swatch: false },
    { label: "Color",  options: WHEEL_COLORS,  key: "wheelColor",  swatch: true },
  ],
  doors:   [{ label: "Handle", options: DOOR_HANDLES,   key: "doorHandle",   swatch: false }],
  spoiler: [{ label: "Style",  options: SPOILER_STYLES, key: "spoilerStyle", swatch: false }],
  exhaust: [{ label: "Style",  options: EXHAUST_STYLES, key: "exhaustStyle", swatch: false }],
  mirrors: [{ label: "Color",  options: MIRROR_COLORS,  key: "mirrorColor",  swatch: false }],
  roof:    [{ label: "Type",   options: ROOF_TYPES,     key: "roofType",     swatch: false }],
  skirts:  [{ label: "Style",  options: SKIRT_STYLES,   key: "skirtStyle",   swatch: false }],
  lights:  [{ label: "Type",   options: LIGHT_TYPES,    key: "lightType",    swatch: false }],
};

export default function DetailPanel() {
  const s = useCarStore();
  const { activeCategory, activeTab, setActiveCategory, setActiveTab } = s;

  if (!activeCategory) return null;

  const cat      = CATEGORIES.find((c) => c.id === activeCategory);
  const tabDefs  = OPTIONS_MAP[activeCategory] || [];
  const tabDef   = tabDefs[activeTab] || tabDefs[0];

  return (
    <div className="detail-panel glass">
      {/* Header */}
      <div className="dp-header">
        <div className="dp-tabs">
          {tabDefs.map((t, i) => (
            <button
              key={t.label}
              className={`dp-tab ${activeTab === i ? "active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button className="dp-close" onClick={() => setActiveCategory(null)}>✕</button>
      </div>

      {/* Category name */}
      <div className="dp-cat-name">{cat?.label}</div>

      {/* Options grid */}
      <div className={`dp-grid ${tabDef?.swatch ? "dp-grid--swatches" : "dp-grid--pills"}`}>
        {tabDef?.options.map((opt) => {
          const selected = s[tabDef.key] === opt.id;
          if (tabDef.swatch) {
            return (
              <button
                key={opt.id}
                className={`swatch-btn ${selected ? "swatch-active" : ""}`}
                style={{ backgroundColor: opt.hex ?? "#aaa" }}
                title={opt.name}
                onClick={() => s.set(tabDef.key, opt.id)}
              />
            );
          }
          return (
            <button
              key={opt.id}
              className={`pill-btn ${selected ? "pill-active" : ""}`}
              onClick={() => s.set(tabDef.key, opt.id)}
            >
              <span className="pill-name">{opt.name}</span>
              {opt.price != null && opt.price > 0 && (
                <span className="pill-price">+${opt.price.toLocaleString()}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

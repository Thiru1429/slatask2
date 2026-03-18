import { useCarStore } from "../store/useCarStore";
import { CATEGORIES, getOptionPrice } from "../data/config";

export default function LeftPanel() {
  const s = useCarStore();
  const total = getOptionPrice(s);

  const toggleKeys = {
    body:    null,   // body is always on
    glass:   "glassVisible",
    wheels:  "wheelsVisible",
    doors:   "doorsVisible",
    spoiler: "spoilerVisible",
    exhaust: "exhaustVisible",
    mirrors: "mirrorsVisible",
    roof:    "roofVisible",
    skirts:  "skirtsVisible",
    lights:  "lightsVisible",
  };

  return (
    <div className="left-panel glass">
      <div className="part-list">
        {CATEGORIES.map(({ id, label }) => {
          const key = toggleKeys[id];
          const checked = key ? s[key] : true;
          return (
            <div className="part-row" key={id}>
              <span className="part-label">{label}</span>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => key && s.toggle(key)}
                  disabled={!key}
                />
                <span className="slider" />
              </label>
            </div>
          );
        })}
      </div>

      <div className="price-card">
        <span>Total</span>
        <strong>${total.toLocaleString()}</strong>
      </div>
    </div>
  );
}

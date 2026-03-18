import { useCarStore } from "../store/useCarStore";

const COLORS = [
  "#ffffff", // White
  "#1d1d1f", // Black
  "#ff3b30", // Red
  "#0071e3", // Blue
  "#34c759", // Green
];

const Controls = () => {
  const { color, setColor, wheels, glass, togglePart } = useCarStore();

  return (
    <>
      <div style={{ marginBottom: "8px", fontWeight: "600", fontSize: "16px" }}>
        Car Customization
      </div>

      <div className="control-item" style={{ flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>
        <span>Body Color</span>
        <div className="color-picker-wrapper">
          {COLORS.map((c) => (
            <button
              key={c}
              className={`color-btn ${color === c ? "active" : ""}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
              title={c}
            />
          ))}
        </div>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--panel-border)", margin: "4px 0" }} />

      <div className="control-item">
        <span>Sport Wheels</span>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={wheels}
            onChange={() => togglePart("wheels")}
          />
          <span className="slider"></span>
        </label>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid var(--panel-border)", margin: "4px 0" }} />

      <div className="control-item">
        <span>Tinted Glass</span>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={glass}
            onChange={() => togglePart("glass")}
          />
          <span className="slider"></span>
        </label>
      </div>
    </>
  );
};

export default Controls;
import { useCarStore } from "../store/useCarStore";
import {
  PAINT_COLORS, PAINT_FINISHES, WHEEL_DESIGNS, WHEEL_COLORS,
  GLASS_TYPES, SPOILER_STYLES, EXHAUST_STYLES,
  MIRROR_COLORS, ROOF_TYPES, LIGHT_TYPES, DOOR_HANDLES,
  SKIRT_STYLES, BASE_PRICE, getOptionPrice,
} from "../data/config";

const find = (arr, id) => arr.find((x) => x.id === id);

const LINE_ITEMS = [
  { label: "Base Vehicle",    arr: null,          key: null,          base: BASE_PRICE },
  { label: "Paint Color",     arr: PAINT_COLORS,  key: "paintColor"  },
  { label: "Paint Finish",    arr: PAINT_FINISHES,key: "paintFinish" },
  { label: "Wheel Design",    arr: WHEEL_DESIGNS, key: "wheelDesign" },
  { label: "Wheel Color",     arr: WHEEL_COLORS,  key: "wheelColor"  },
  { label: "Glass Type",      arr: GLASS_TYPES,   key: "glassType"   },
  { label: "Spoiler",         arr: SPOILER_STYLES,key: "spoilerStyle" },
  { label: "Exhaust",         arr: EXHAUST_STYLES,key: "exhaustStyle" },
  { label: "Mirrors",         arr: MIRROR_COLORS, key: "mirrorColor" },
  { label: "Roof",            arr: ROOF_TYPES,    key: "roofType"    },
  { label: "Lights",          arr: LIGHT_TYPES,   key: "lightType"   },
  { label: "Door Handle",     arr: DOOR_HANDLES,  key: "doorHandle"  },
  { label: "Side Skirts",     arr: SKIRT_STYLES,  key: "skirtStyle"  },
];

const SHIPPING = 150;

export default function CheckoutPage({ onBack }) {
  const s = useCarStore();
  const subtotal = getOptionPrice(s);
  const total    = subtotal + SHIPPING;

  // Build visible line items (price > 0 or base)
  const lines = LINE_ITEMS.map((item) => {
    if (item.base) return { label: item.label, name: "Standard Package", price: item.base };
    const opt = find(item.arr, s[item.key]);
    if (!opt || !opt.price) return null;
    return { label: item.label, name: opt.name, price: opt.price };
  }).filter(Boolean);

  return (
    <div className="checkout-page">
      {/* ── Header ── */}
      <div className="co-header">
        <div className="co-logo">
          <span className="co-logo-icon">◈</span>
          <span>Car Configurator</span>
        </div>
        <div className="co-nav-btns">
          <button className="co-nav-btn co-pay-btn" onClick={() => alert("Successfully purchased!")}>Proceed to Payment</button>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="co-body">
        <h2 className="co-title">Order Summary</h2>

        <div className="co-card">
          {/* Line items */}
          {lines.map((l, i) => (
            <div className="co-row" key={i}>
              <div className="co-row-labels">
                <span className="co-row-label">{l.label}</span>
                <span className="co-row-name">{l.name}</span>
              </div>
              <span className="co-row-price">${l.price.toLocaleString()}</span>
            </div>
          ))}

          <div className="co-divider" />

          <div className="co-row">
            <span className="co-row-label">Sub Total:</span>
            <span className="co-row-price">${subtotal.toLocaleString()}</span>
          </div>
          <div className="co-row">
            <span className="co-row-label">Delivery & Handling:</span>
            <span className="co-row-price">${SHIPPING.toLocaleString()}</span>
          </div>

          <div className="co-divider" />

          <div className="co-row co-total-row">
            <span>Total:</span>
            <span className="co-total-price">${total.toLocaleString()}</span>
          </div>
        </div>

        {/* ── Delivery Window ── */}
        <div className="co-section-title">Estimated Delivery</div>
        <div className="co-swatch-group">
          {["4–6 wks", "6–8 wks", "8–10 wks", "12+ wks"].map((d) => (
            <button key={d} className="co-swatch-btn">{d}</button>
          ))}
        </div>

        {/* ── Paint Protection ── */}
        <div className="co-section-title">Paint Protection</div>
        <div className="co-swatch-group">
          {["None", "Self-Heal Film", "Ceramic Coat", "Full PPF"].map((p) => (
            <button key={p} className="co-swatch-btn">{p}</button>
          ))}
        </div>

        {/* ── CTA buttons ── */}
        <div className="co-actions">
          <button className="co-back-btn" onClick={onBack}>← Back to Configurator</button>
        </div>
      </div>
    </div>
  );
}

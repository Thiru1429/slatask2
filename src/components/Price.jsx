import { useCarStore } from "../store/useCarStore";
import { calculatePrice } from "../data/Price";

const Price = () => {
  const state = useCarStore();

  return (
    <div className="price-card glass-panel" style={{ width: "260px", padding: "16px 20px" }}>
      <span style={{ fontSize: "15px", fontWeight: 500, color: "var(--text-muted)" }}>
        Total
      </span>
      <span style={{ fontSize: "24px", color: "var(--text-main)" }}>
        ${calculatePrice(state).toLocaleString()}
      </span>
    </div>
  );
};

export default Price;
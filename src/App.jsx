import { useState } from "react";
import Viewer from "./components/Viewer";
import LeftPanel from "./components/LeftPanel";
import RightIcons from "./components/RightIcons";
import DetailPanel from "./components/DetailPanel";
import CheckoutPage from "./components/CheckoutPage";
import { useCarStore } from "./store/useCarStore";
import { getOptionPrice } from "./data/config";
import "./App.css";

function App() {
  const s = useCarStore();
  const total = getOptionPrice(s);
  const [showCheckout, setShowCheckout] = useState(false);

  if (showCheckout) {
    return <CheckoutPage onBack={() => setShowCheckout(false)} />;
  }

  return (
    <div className="app-wrap">
      {/* Full-screen 3D canvas */}
      <div className="canvas-wrap">
        <Viewer />
      </div>

      {/* Left toggle panel */}
      <LeftPanel />

      {/* Right icon buttons */}
      <RightIcons />

      {/* Slide-in option panel (appears when an icon is active) */}
      <DetailPanel />

      {/* Bottom checkout bar */}
      <div className="bottom-bar">
        <button className="checkout-btn" onClick={() => setShowCheckout(true)}>
          <span className="checkout-total">${total.toLocaleString()}</span>
          <span className="checkout-divider" />
          Proceed to Checkout
          <div className="checkout-arrow">↗</div>
        </button>
      </div>
    </div>
  );
}

export default App;
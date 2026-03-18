// ===== PAINT COLORS =====
export const PAINT_COLORS = [
  { id: "obsidian",  name: "Obsidian Black",  hex: "#0d0d0d",  price: 0 },
  { id: "arctic",    name: "Arctic White",    hex: "#f2f4f6",  price: 500 },
  { id: "crimson",   name: "Crimson Red",     hex: "#b71c1c",  price: 800 },
  { id: "cobalt",    name: "Cobalt Blue",     hex: "#1565c0",  price: 800 },
  { id: "forest",    name: "Forest Green",    hex: "#2e7d32",  price: 800 },
  { id: "phantom",   name: "Phantom Grey",    hex: "#546e7a",  price: 600 },
  { id: "champagne", name: "Champagne Gold",  hex: "#b8860b",  price: 1200 },
  { id: "volcano",   name: "Volcano Orange",  hex: "#e64a19",  price: 900 },
];

// ===== PAINT FINISHES =====
export const PAINT_FINISHES = [
  { id: "gloss",    name: "Gloss",    roughness: 0.1, metalness: 0.8, clearcoat: 1.0 },
  { id: "matte",    name: "Matte",    roughness: 0.9, metalness: 0.1, clearcoat: 0.0, price: 600 },
  { id: "satin",    name: "Satin",    roughness: 0.4, metalness: 0.5, clearcoat: 0.4, price: 400 },
  { id: "metallic", name: "Metallic", roughness: 0.15, metalness: 1.0, clearcoat: 0.8, price: 900 },
];

// ===== WHEEL DESIGNS =====
export const WHEEL_DESIGNS = [
  { id: "sport5",   name: "Sport 5-Spoke",  spokes: 5, price: 0 },
  { id: "turbine",  name: "Turbine Flow",   spokes: 7, price: 1200 },
  { id: "diamond",  name: "Diamond Cut",    spokes: 9, price: 1800 },
  { id: "classic",  name: "Classic Split",  spokes: 3, price: 600 },
];

// ===== WHEEL COLORS =====
export const WHEEL_COLORS = [
  { id: "silver",    name: "Silver",       hex: "#c0c0c0" },
  { id: "gunmetal",  name: "Gunmetal",     hex: "#2f4353" },
  { id: "black",     name: "Gloss Black",  hex: "#111111", price: 200 },
  { id: "bronze",    name: "Bronze",       hex: "#8c6a2a", price: 350 },
  { id: "rosegold",  name: "Rose Gold",    hex: "#c9756c", price: 350 },
];

// ===== GLASS TYPES =====
export const GLASS_TYPES = [
  { id: "clear",         name: "Clear",           opacity: 0.15, tintColor: "#88b0cc", price: 0 },
  { id: "light_tint",    name: "Light Tint",      opacity: 0.35, tintColor: "#5a7a8a", price: 300 },
  { id: "privacy",       name: "Privacy",         opacity: 0.70, tintColor: "#1a2530", price: 600 },
  { id: "electrochromic",name: "Electrochromic",  opacity: 0.50, tintColor: "#1a3a6a", price: 1200 },
];

// ===== GLASS TINTS =====
export const GLASS_TINTS = [
  { id: "blue",   name: "Blue",   hex: "#1a3a7a" },
  { id: "bronze", name: "Bronze", hex: "#6b4c2a" },
  { id: "grey",   name: "Grey",   hex: "#2a2a2a" },
  { id: "green",  name: "Green",  hex: "#1a4a2a" },
];

// ===== SPOILER STYLES =====
export const SPOILER_STYLES = [
  { id: "none",     name: "None",           price: 0 },
  { id: "lip",      name: "Lip Spoiler",    price: 800 },
  { id: "ducktail", name: "Duck-Tail",      price: 1500 },
  { id: "wing",     name: "Full Wing",      price: 2500 },
];

// ===== EXHAUST STYLES =====
export const EXHAUST_STYLES = [
  { id: "single",   name: "Single Round",  price: 0 },
  { id: "dual",     name: "Dual Round",    price: 1200 },
  { id: "quad",     name: "Quad Exit",     price: 2800 },
  { id: "oval",     name: "Oval Twin",     price: 900 },
];

// ===== MIRROR FINISHES =====
export const MIRROR_COLORS = [
  { id: "body",     name: "Body Color",    hex: null,      price: 0 },
  { id: "chrome",   name: "Chrome",        hex: "#d0d0d0", price: 150 },
  { id: "black",    name: "Gloss Black",   hex: "#111111", price: 200 },
  { id: "carbon",   name: "Carbon Fibre",  hex: "#1a1a1a", price: 450 },
];

// ===== ROOF TYPES =====
export const ROOF_TYPES = [
  { id: "standard",   name: "Standard",      price: 0 },
  { id: "sunroof",    name: "Sunroof",        price: 1800 },
  { id: "panoramic",  name: "Panoramic",     price: 3500 },
  { id: "open",       name: "Open (No Roof)", price: 500 },
];

// ===== LIGHT TYPES =====
export const LIGHT_TYPES = [
  { id: "halogen",    name: "Halogen",        price: 0,    intensity: 0.8 },
  { id: "led",        name: "LED DRL",        price: 800,  intensity: 1.2 },
  { id: "matrix",     name: "Matrix LED",     price: 1500, intensity: 1.5 },
  { id: "laser",      name: "Laser",          price: 3000, intensity: 2.0 },
];

// ===== DOOR HANDLES =====
export const DOOR_HANDLES = [
  { id: "chrome",  name: "Chrome",       hex: "#c8c8c8", price: 0 },
  { id: "body",    name: "Body Color",   hex: null,      price: 150 },
  { id: "black",   name: "Gloss Black",  hex: "#111111", price: 200 },
];

// ===== SKIRT STYLES =====
export const SKIRT_STYLES = [
  { id: "standard", name: "Standard",   price: 0 },
  { id: "sport",    name: "Sport",      price: 600 },
  { id: "aero",     name: "Aero",       price: 900 },
  { id: "carbon",   name: "Carbon",     price: 1500 },
];

// ===== CATEGORY REGISTRY =====
// Drives both the left-panel toggles and right-side icon buttons
export const CATEGORIES = [
  { id: "body",    label: "Body",        icon: "car",      tabs: ["Color", "Finish"] },
  { id: "glass",   label: "Glass",       icon: "glass",    tabs: ["Type", "Tint"] },
  { id: "wheels",  label: "Wheels",      icon: "wheel",    tabs: ["Design", "Color"] },
  { id: "doors",   label: "Doors",       icon: "door",     tabs: ["Handle"] },
  { id: "spoiler", label: "Spoiler",     icon: "spoiler",  tabs: ["Style"] },
  { id: "exhaust", label: "Exhaust",     icon: "exhaust",  tabs: ["Style"] },
  { id: "mirrors", label: "Mirrors",     icon: "mirror",   tabs: ["Color"] },
  { id: "roof",    label: "Roof",        icon: "roof",     tabs: ["Type"] },
  { id: "skirts",  label: "Side Skirts", icon: "skirts",   tabs: ["Style"] },
  { id: "lights",  label: "Lights",      icon: "lights",   tabs: ["Type"] },
];

export const BASE_PRICE = 20000;

export const getOptionPrice = (state) => {
  let total = BASE_PRICE;
  const findById = (arr, id) => arr.find((x) => x.id === id);

  total += (findById(PAINT_COLORS,   state.paintColor)?.price   || 0);
  total += (findById(PAINT_FINISHES, state.paintFinish)?.price  || 0);
  total += (findById(WHEEL_DESIGNS,  state.wheelDesign)?.price  || 0);
  total += (findById(WHEEL_COLORS,   state.wheelColor)?.price   || 0);
  total += (findById(GLASS_TYPES,    state.glassType)?.price    || 0);
  total += (findById(SPOILER_STYLES, state.spoilerStyle)?.price || 0);
  total += (findById(EXHAUST_STYLES, state.exhaustStyle)?.price || 0);
  total += (findById(MIRROR_COLORS,  state.mirrorColor)?.price  || 0);
  total += (findById(ROOF_TYPES,     state.roofType)?.price     || 0);
  total += (findById(LIGHT_TYPES,    state.lightType)?.price    || 0);
  total += (findById(DOOR_HANDLES,   state.doorHandle)?.price   || 0);
  total += (findById(SKIRT_STYLES,   state.skirtStyle)?.price   || 0);

  return total;
};

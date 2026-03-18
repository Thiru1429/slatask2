import { create } from "zustand";

export const useCarStore = create((set) => ({
  // Visibility toggles
  glassVisible:   true,
  wheelsVisible:  true,
  spoilerVisible: true,
  exhaustVisible: true,
  mirrorsVisible: true,
  roofVisible:    true,
  skirtsVisible:  true,
  lightsVisible:  true,
  doorsVisible:   true,

  // Body / paint
  paintColor:  "obsidian",
  paintFinish: "gloss",

  // Glass
  glassType:   "clear",
  glassTint:   "blue",

  // Wheels
  wheelDesign: "sport5",
  wheelColor:  "silver",

  // Spoiler
  spoilerStyle: "none",

  // Exhaust
  exhaustStyle: "single",

  // Mirrors
  mirrorColor: "chrome",

  // Roof
  roofType: "standard",

  // Lights
  lightType: "led",

  // Doors
  doorHandle: "chrome",

  // Side Skirts
  skirtStyle: "standard",

  // UI state
  activeCategory: null,   // which right-icon is open
  activeTab: 0,           // tab index inside detail panel

  // Actions
  toggle: (key) => set((s) => ({ [key]: !s[key] })),
  set: (key, val) => set({ [key]: val }),
  setActiveCategory: (cat) => set({ activeCategory: cat, activeTab: 0 }),
  setActiveTab: (idx) => set({ activeTab: idx }),
}));
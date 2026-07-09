export default {
  editor: { label: { en: "Utilities" } },
  triggerEvents: [
    { name: "utilityClick", label: { en: "On utility click (toggle/update)" }, event: { key: "", label: "", on: true, next: false } },
    { name: "emergencyToggle", label: { en: "On emergency check/uncheck" }, event: { on: false, next: true, value: true } },
  ],
  properties: {
    // ---- container ----
    showCard: { label: { en: "Wrap in a card" }, type: "OnOff", defaultValue: true, bindable: true },
    showLabel: { label: { en: "Show section label" }, type: "OnOff", defaultValue: true, bindable: true },
    label: { label: { en: "Section label" }, type: "Text", defaultValue: "Utilities", bindable: true },

    // ---- utilities (toggles) ----
    showWater: { label: { en: "Show Water" }, type: "OnOff", defaultValue: true, bindable: true },
    utilityWater: { label: { en: "Water on" }, type: "OnOff", defaultValue: true, bindable: true },
    showElectricity: { label: { en: "Show Electricity" }, type: "OnOff", defaultValue: true, bindable: true },
    utilityElectricity: { label: { en: "Electricity on" }, type: "OnOff", defaultValue: true, bindable: true },
    showGas: { label: { en: "Show Gas" }, type: "OnOff", defaultValue: true, bindable: true },
    utilityGas: { label: { en: "Gas on" }, type: "OnOff", defaultValue: false, bindable: true },

    // ---- emergency (boolean checkbox) ----
    showEmergency: { label: { en: "Show emergency checkbox" }, type: "OnOff", defaultValue: true, bindable: true },
    emergencyLabel: { label: { en: "Emergency label" }, type: "Text", defaultValue: "Emergency", bindable: true },
    emergency: { label: { en: "Emergency (bind boolean)" }, type: "OnOff", defaultValue: false, bindable: true },

    // ---- theme (standard across pp- components) ----
    primaryColor: { label: { en: "Primary color" }, type: "Color", defaultValue: "#10b981", bindable: true },
    accentColor: { label: { en: "Accent color" }, type: "Color", defaultValue: "#6366f1", bindable: true },
    darkMode: {
      label: { en: "Theme mode" }, type: "TextSelect",
      options: { options: [
        { value: "auto", label: { en: "Auto (system)" } },
        { value: "light", label: { en: "Light" } },
        { value: "dark", label: { en: "Dark" } },
      ] }, defaultValue: "auto", bindable: true,
    },
    radius: { label: { en: "Corner radius (px)" }, type: "Number", options: { min: 0, max: 32, step: 1 }, defaultValue: 16, bindable: true },
  },
};

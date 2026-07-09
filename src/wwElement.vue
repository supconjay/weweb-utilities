<template>
  <div class="pp-root" :class="themeClass" :style="rootStyle">
    <div :class="content.showCard !== false ? 'pp-card' : 'pp-bare'">
      <div class="pp-field">
        <span v-if="content.showLabel !== false" class="pp-field__label">{{ content.label || 'Utilities' }}</span>
        <div class="pp-utils">
          <button v-for="u in utilities" :key="u.key" type="button" class="pp-util" :class="{ 'pp-util--on': u.on }" @click="emitUtility(u)">
            <svg class="pp-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path :d="ic(u.icon)"></path></svg>
            {{ u.label }}
          </button>
        </div>
      </div>

      <div class="pp-field pp-field--emg" v-if="content.showEmergency !== false">
        <span v-if="content.showLabel !== false" class="pp-field__label">{{ content.emergencyLabel || 'Emergency' }}</span>
        <button type="button" class="pp-emg" :class="{ 'pp-emg--on': localEmergency }" role="checkbox" :aria-checked="localEmergency" @click="toggleEmergency">
          <span class="pp-emg__box">
            <svg v-if="localEmergency" class="pp-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path :d="ic('check')"></path></svg>
          </span>
          <svg class="pp-svg pp-emg__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path :d="ic('alert')"></path></svg>
          {{ content.emergencyLabel || 'Emergency' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
const ICONS = {
  water: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",
  electricity: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  gas: "M12 2s5 4.5 5 9a5 5 0 0 1-10 0c0-1.5.5-3 1.5-4.5C9 8 12 2 12 2zM12 22a3 3 0 0 1-3-3c0-1.5 1.5-3 3-4.5 1.5 1.5 3 3 3 4.5a3 3 0 0 1-3 3z",
  check: "M20 6L9 17l-5-5",
  alert: "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
};

export default {
  props: { content: { type: Object, required: true }, uid: { type: String, required: false } },
  emits: ["trigger-event"],
  data() { return { localEmergency: false }; },
  created() { this.localEmergency = this.content.emergency === true; },
  watch: {
    "content.emergency"(v) { this.localEmergency = v === true; },
  },
  computed: {
    utilities() {
      const out = [];
      if (this.content.showWater !== false) out.push({ key: "water", label: "Water", icon: "water", on: this.content.utilityWater !== false });
      if (this.content.showElectricity !== false) out.push({ key: "electricity", label: "Electricity", icon: "electricity", on: this.content.utilityElectricity !== false });
      if (this.content.showGas !== false) out.push({ key: "gas", label: "Gas", icon: "gas", on: this.content.utilityGas === true });
      return out;
    },
    themeClass() {
      const m = this.content.darkMode || "auto";
      return { "pp-auto": m === "auto", "pp-dark": m === "dark", "pp-light": m === "light" };
    },
    rootStyle() {
      return {
        "--pp-primary": this.content.primaryColor || "#10b981",
        "--pp-accent": this.content.accentColor || "#6366f1",
        "--pp-radius": (this.content.radius != null ? this.content.radius : 16) + "px",
      };
    },
  },
  methods: {
    ic(name) { return ICONS[name] || ""; },
    emitUtility(u) { this.$emit("trigger-event", { name: "utilityClick", event: { key: u.key, label: u.label, on: u.on, next: !u.on } }); },
    // Optimistically flips the checkbox, then hands the new value to the
    // workflow: bind your update to event.next (or event.value, same thing).
    toggleEmergency() {
      const on = this.localEmergency;
      this.localEmergency = !on;
      this.$emit("trigger-event", { name: "emergencyToggle", event: { on, next: !on, value: !on } });
    },
  },
};
</script>

<style lang="scss" scoped>
.pp-root {
  --surface: #ffffff; --surface-2: #f7f9fc; --surface-3: #eef2f7; --border: #e4e9f0; --border-strong: #d4dbe6;
  --text: #1f2a37; --text-muted: #64748b; --text-subtle: #94a3b8;
  --shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 8px 24px rgba(16, 24, 40, 0.06);
  --success: #10b981; --warning: #f59e0b; --danger: #ef4444; --info: #3b82f6;
  --primary: var(--pp-primary, #10b981); --accent: var(--pp-accent, #6366f1); --radius: var(--pp-radius, 16px);
  box-sizing: border-box; width: 100%; max-width: 100%; container-type: inline-size; color: var(--text);
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased; font-size: 14px; line-height: 1.45;
}
.pp-root *, .pp-root *::before, .pp-root *::after { box-sizing: border-box; }
@mixin dark {
  --surface: #161f30; --surface-2: #1b2638; --surface-3: #202c40; --border: #28344a; --border-strong: #34425c;
  --text: #e8eef7; --text-muted: #94a3b8; --text-subtle: #64748b;
  --shadow: 0 1px 2px rgba(0, 0, 0, 0.4), 0 12px 28px rgba(0, 0, 0, 0.35);
}
.pp-root.pp-dark { @include dark; }
@media (prefers-color-scheme: dark) { .pp-root.pp-auto { @include dark; } }

.pp-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); padding: clamp(14px, 2.2vw, 20px); min-width: 0; }
.pp-bare { min-width: 0; }

.pp-field { padding: 12px 0; border-top: 1px solid var(--border); }
.pp-field:first-child { border-top: none; padding-top: 0; }
.pp-card .pp-field:first-child, .pp-bare .pp-field:first-child { padding-top: 0; }
.pp-field__label { display: block; font-weight: 700; color: var(--text); margin-bottom: 8px; }

.pp-utils { display: flex; flex-wrap: wrap; gap: 8px; }
.pp-util { display: inline-flex; align-items: center; gap: 7px; padding: 7px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 600; background: var(--surface-3); color: var(--text-subtle); border: 1px solid var(--border); font-family: inherit; cursor: pointer; transition: background .15s, color .15s, border-color .15s, transform .1s; }
.pp-util:hover { border-color: color-mix(in srgb, var(--primary) 45%, transparent); color: var(--text); }
.pp-util:active { transform: translateY(1px); }
.pp-util .pp-svg { width: 14px; height: 14px; opacity: .7; }
.pp-util--on { background: color-mix(in srgb, var(--primary) 14%, transparent); color: var(--primary); border-color: color-mix(in srgb, var(--primary) 30%, transparent); }
.pp-util--on:hover { background: color-mix(in srgb, var(--primary) 22%, transparent); color: var(--primary); }
.pp-util--on .pp-svg { opacity: 1; }

.pp-emg { display: inline-flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 600; background: var(--surface-3); color: var(--text-subtle); border: 1px solid var(--border); font-family: inherit; cursor: pointer; transition: background .15s, color .15s, border-color .15s, transform .1s; }
.pp-emg:hover { border-color: color-mix(in srgb, var(--danger) 45%, transparent); color: var(--text); }
.pp-emg:active { transform: translateY(1px); }
.pp-emg__box { display: inline-grid; place-items: center; width: 16px; height: 16px; border-radius: 5px; border: 1.5px solid var(--border-strong); background: var(--surface); flex: none; transition: background .15s, border-color .15s; }
.pp-emg__box .pp-svg { width: 11px; height: 11px; color: #fff; }
.pp-emg__ico { width: 14px; height: 14px; opacity: .7; }
.pp-emg--on { background: color-mix(in srgb, var(--danger) 12%, transparent); color: var(--danger); border-color: color-mix(in srgb, var(--danger) 30%, transparent); }
.pp-emg--on:hover { background: color-mix(in srgb, var(--danger) 20%, transparent); color: var(--danger); }
.pp-emg--on .pp-emg__box { background: var(--danger); border-color: var(--danger); }
.pp-emg--on .pp-emg__ico { opacity: 1; }
.pp-svg { display: block; }
</style>

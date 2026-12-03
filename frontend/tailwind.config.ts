import type { Config } from "tailwindcss";

const v = (name: string) => `var(--${name})`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"), surface: v("surface"), border: v("border"), border2: v("border2"),
        ink: v("ink"), muted: v("muted"), body2: v("body2"),
        btn: v("btn"), btnHover: v("btnHover"), accentText: v("accentText"), accentSoft: v("accentSoft"),
        chip: v("chip"), hero: v("hero"), band: v("band"), deco: v("deco"), footer: v("footer"),
        ok: v("ok"), okBg: v("okBg"), okText: v("okText"),
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

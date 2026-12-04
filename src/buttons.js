// Shared button styles, so every call to action on the site looks and measures the same.
// primary: solid orange pill with a soft orange glow. secondary: outlined stone pill that turns orange on hover.
// One size for all buttons: a fixed 44px height (border included), so solid and outlined buttons line up exactly.
const BASE = "inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border text-sm font-bold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950 disabled:pointer-events-none disabled:opacity-50";

const VARIANTS = {
    primary: "border-transparent bg-orange-600 text-white shadow-lg shadow-orange-600/25 hover:bg-orange-500 hover:shadow-orange-500/40",
    secondary: "border-stone-700 text-stone-200 hover:border-orange-500/50 hover:text-orange-400"
};

export const BUTTON_ICON = 16;

export const buttonClass = (variant = "primary", extra = "") =>
    [BASE, VARIANTS[variant], extra].filter(Boolean).join(" ");

// Round icon-only buttons (social links), the same 44px height as the other buttons.
export const iconButtonClass = (extra = "") =>
    ["w-11 h-11 inline-flex items-center justify-center rounded-full border border-stone-700 text-stone-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/50 hover:text-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950", extra]
        .filter(Boolean).join(" ");

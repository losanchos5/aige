// paint.ts: the painted section grounds of the home (styles/effects.css, .paint-band). Each band takes the
// hue of its painting's mean colour (paintings.ts `color`) at a lightness close to the paper, so the colour
// is computed once at build and reaches the CSS as two custom properties; no script paints it.

/** Hue (0-360) and a 0-1 saturation (HSL saturation of the mean colour over 0.3, capped) of a #rrggbb colour. */
function hueSat(hex: string): { h: number; t: number } {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  return { h, t: Math.min(1, s / 0.3) };
}

/** The `style` value of band `i`: --paint-light and --paint-dark, lightness alternating by position. */
export function paintStyle(hex: string, i: number): string {
  const { h, t } = hueSat(hex);
  const hue = Math.round(h);
  const light = `hsl(${hue} ${Math.round(28 + 30 * t)}% ${i % 2 ? 93 : 90}%)`;
  const dark = `hsl(${hue} ${Math.round(14 + 18 * t)}% ${i % 2 ? 11 : 14}%)`;
  return `--paint-light:${light};--paint-dark:${dark};--paint-y:${(i * 137) % 640}px;--paint-x:${(i * 211) % 640}px`;
}

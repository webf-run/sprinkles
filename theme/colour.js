// @ts-check
/**
 * Colour maths shared by the theme generator and `pnpm check:tokens`: WCAG
 * 2.2 contrast, OKLCH and CIELAB lightness.
 */

/** `#rgb` or `#rrggbb` to [r, g, b], 0–255. @param {string} hex */
export function rgb(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

/** @param {number[]} channels 0–255 */
export function hex(channels) {
  return `#${channels.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;
}

/** Relative luminance. @param {string} colour */
export function luminance(colour) {
  const [r, g, b] = rgb(colour).map((c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast ratio of two colours, 1–21. @param {string} a @param {string} b */
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * `colour` laid over `base` at `alpha`, as one colour: what a translucent
 * scrim looks like over a photo.
 * @param {string} colour @param {string} base @param {number} alpha
 */
export function over(colour, base, alpha) {
  const top = rgb(colour);
  const bottom = rgb(base);
  return hex(top.map((c, i) => c * alpha + bottom[i] * (1 - alpha)));
}

/** sRGB channel (0–1) to linear light. @param {number} c */
const toLinear = (c) =>
  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;

/** Linear light to an sRGB channel (0–1). @param {number} c */
const toGamma = (c) =>
  c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;

/**
 * OKLCH of a colour: lightness 0–1, chroma, hue in degrees (0 when grey).
 * Björn Ottosson's OKLab, https://bottosson.github.io/posts/oklab/.
 * @param {string} colour
 */
export function oklch(colour) {
  const [r, g, b] = rgb(colour).map((c) => toLinear(c / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B);
  const H = C < 1e-4 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  return /** @type {[number, number, number]} */ ([L, C, H]);
}

/**
 * The colour at an OKLCH point, and whether it lies outside sRGB (in which
 * case the hex is clipped to it).
 * @param {number} L @param {number} C @param {number} H
 */
export function fromOklch(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  const clipped = linear.some((c) => c < -1e-4 || c > 1 + 1e-4);
  const channels = linear.map(
    (c) => Math.min(Math.max(toGamma(Math.min(Math.max(c, 0), 1)), 0), 1) * 255
  );
  return { hex: hex(channels), clipped };
}

/** CIELAB lightness L*, 0 (black) to 100 (white). @param {string} colour */
export function lightness(colour) {
  const y = luminance(colour);
  return y > 216 / 24389 ? 116 * Math.cbrt(y) - 16 : (24389 / 27) * y;
}

/** True for `#rgb` or `#rrggbb`. @param {unknown} value */
export function isHex(value) {
  return (
    typeof value === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)
  );
}

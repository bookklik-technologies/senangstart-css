/** Tailwind → SenangStart converter (`@bookklik/senangstart-css/converter`). */
export interface ConvertOptions {
  /** Keep Tailwind's numeric scale (`p:tw-4`) instead of the semantic scale (`p:medium`). */
  exact?: boolean;
  /** Attribute prefix to emit (`'ss'` → `ss-layout`), matching `config.prefix`. */
  prefix?: string;
  /** Keep the original `class` attribute next to the converted attributes. */
  keepClass?: boolean;
  /** Project token names from a Tailwind `@theme` block / `@utility` rules (see `themeFromCSS`). */
  theme?: ConvertTheme;
}

/** Token names declared in a Tailwind stylesheet, so `bg-brand`, `font-display`, `glass` … convert. */
export interface ConvertTheme {
  colors?: Set<string>;
  spacing?: Set<string>;
  fontFamily?: Set<string>;
  radius?: Set<string>;
  shadow?: Set<string>;
  fontSize?: Set<string>;
  screens?: Set<string>;
  utilities?: Set<string>;
  functionalUtilities?: Set<string>;
}
/** Read `@theme` token names and `@utility` names from a Tailwind stylesheet. */
export function themeFromCSS(css: string): ConvertTheme;
/** Convert a Tailwind stylesheet (`@import "tailwindcss"`, `@apply`, `@variant`, `@tailwind`, …). */
export function convertCSS(css: string, options?: ConvertOptions): { css: string; converted: number; unknown: Map<string, number> };
export interface ConvertedToken { cat: 'layout' | 'space' | 'visual' | 'interact' | 'listens' | 'meta'; val: string }
export interface ConvertedClasses { layout: string[]; space: string[]; visual: string[]; interact: string[]; listens: string[]; unknown: string[] }
export function convertClass(twClass: string, options?: ConvertOptions | boolean): ConvertedToken[] | null;
export function convertClasses(classString: string, options?: ConvertOptions | boolean): ConvertedClasses;
export function convertHTML(html: string, options?: ConvertOptions | boolean): string;
export function rewriteClassAttributes(html: string, options?: ConvertOptions | boolean): { html: string; converted: number; unknown: Map<string, number> };
export const spacingScale: Record<string, string>;
export const radiusScale: Record<string, string>;
export const shadowScale: Record<string, string>;
export const fontSizeScale: Record<string, string>;
export const layoutMappings: Record<string, string>;
export const visualKeywords: Record<string, string>;

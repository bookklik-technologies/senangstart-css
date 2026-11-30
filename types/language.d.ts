import type { SenangStartConfig, ResolvedConfig } from './index.js';

export type Attribute = 'layout' | 'space' | 'visual';
/** UTF-16 offsets into the source, with an exclusive end. */
export interface SourceRange { start: number; end: number }
export interface AttributeValue extends SourceRange { attr: Attribute; value: string }
export interface Completion extends SourceRange {
  label: string;
  /** Complete replacement for the token, including variants. */
  insertText: string;
  kind: 'variant' | 'utility' | 'value' | 'keyword';
  attr: Attribute;
  detail?: string;
}
export interface Hover extends SourceRange { token: string; attr: Attribute; css: string }
export interface Diagnostic extends SourceRange {
  message: string;
  code: string;
  suggestion?: string;
  /** A validated replacement for the entire token, suitable for a quick fix. */
  replacement?: string;
}
export interface RGBA { red: number; green: number; blue: number; alpha: number }
export interface Color extends SourceRange {
  color: string;
  /** sRGB channels in [0, 1], including opacity modifiers. Range covers the utility value. */
  rgba: RGBA;
}
export interface LanguageService {
  config: ResolvedConfig;
  attributes(text: string): AttributeValue[];
  /** null outside a supported static attribute value; supports unfinished quoted attributes. */
  complete(text: string, offset: number): Completion[] | null;
  resolve(attr: Attribute, raw: string): string;
  hover(text: string, offset: number): Hover | null;
  diagnose(text: string): Diagnostic[];
  colors(text: string): Color[];
}
export declare function findAttributes(text: string, prefix?: string): AttributeValue[];
export declare function createLanguageService(config?: SenangStartConfig | ResolvedConfig): LanguageService;
declare const _default: { createLanguageService: typeof createLanguageService; findAttributes: typeof findAttributes };
export default _default;

/**
 * SenangStart CSS - TypeScript Definitions
 * Auto-generated from configuration by `senangstart build` (output.typescript).
 * Do not edit — re-run the build after changing your theme.
 *
 * Attributes accept space-separated token lists, so each prop is typed as
 * `KnownXToken | (string & {})`: any string compiles, known tokens autocomplete.
 * For strict per-token validation use `ss.space('p:big m-t:small')` from
 * '@bookklik/senangstart-css/typed'.
 */

// Variants — any of these may prefix a token (tab:, max-tab:, tab-lap:, hover:, dark:, tab:hover:)
type Breakpoint =
  | 'desk' | 'lap' | 'mob' | 'print' | 'tab' | 'tw-2xl' | 'tw-lg' | 'tw-md'
  | 'tw-sm' | 'tw-xl';
type MaxBreakpoint = `max-${Breakpoint}`;
type RangeBreakpoint = `${Breakpoint}-${Breakpoint}`;
type State =
  | 'active' | 'checked' | 'disabled' | 'expanded' | 'focus' | 'focus-visible' | 'focus-within' | 'hover'
  | 'invalid' | 'optional' | 'placeholder' | 'required' | 'selected' | 'valid';
type DarkVariant = 'dark';
type VariantName = Breakpoint | MaxBreakpoint | RangeBreakpoint | State | DarkVariant;
/** Arbitrary value on any property: `w:[320px]`, `bg:[#123456]`. */
type ArbitraryToken = `${string}:[${string}]`;

// Theme scales
type SpacingScale =
  | 'big' | 'big-2x' | 'big-3x' | 'big-4x' | 'giant' | 'giant-2x' | 'giant-3x' | 'giant-4x'
  | 'large' | 'large-2x' | 'large-3x' | 'large-4x' | 'medium' | 'medium-2x' | 'medium-3x' | 'medium-4x'
  | 'none' | 'regular' | 'small' | 'small-2x' | 'small-3x' | 'small-4x' | 'thick' | 'thin'
  | 'tiny' | 'tiny-2x' | 'vast' | 'vast-10x' | 'vast-2x' | 'vast-3x' | 'vast-4x' | 'vast-5x'
  | 'vast-6x' | 'vast-7x' | 'vast-8x' | 'vast-9x';
type RadiusScale =
  | 'big' | 'medium' | 'none' | 'round' | 'small';
type ShadowScale =
  | 'big' | 'giant' | 'medium' | 'none' | 'small';
type FontSizeScale =
  | 'base' | 'big' | 'giant' | 'giga' | 'grand' | 'hero' | 'huge' | 'large'
  | 'mega' | 'mini' | 'mount' | 'small' | 'tera';
type FontWeightScale =
  | 'bold' | 'medium' | 'normal';
type ZIndexScale =
  | 'base' | 'high' | 'low' | 'mid' | 'top';
type ScreenKey =
  | 'desk' | 'lap' | 'mob' | 'print' | 'tab' | 'tw-2xl' | 'tw-lg' | 'tw-md'
  | 'tw-sm' | 'tw-xl';
// Backwards-compatible aliases
type RadiusKey = RadiusScale;
type ShadowKey = ShadowScale;
type FontSizeKey = FontSizeScale;
type FontWeightKey = FontWeightScale;

// Colours
type NamedColor =
  | 'black' | 'danger' | 'dark' | 'grey' | 'light' | 'primary' | 'secondary' | 'success'
  | 'warning' | 'white';
type ColorFamily =
  | 'amber' | 'blue' | 'cyan' | 'emerald' | 'fuchsia' | 'gray' | 'green' | 'indigo'
  | 'lime' | 'mauve' | 'mist' | 'neutral' | 'olive' | 'orange' | 'pink' | 'purple'
  | 'red' | 'rose' | 'sky' | 'slate' | 'stone' | 'taupe' | 'teal' | 'violet'
  | 'yellow' | 'zinc';
type ColorShade =
  | '100' | '200' | '300' | '400' | '50' | '500' | '600' | '700'
  | '800' | '900' | '950';
type ColorToken = NamedColor | `${ColorFamily}-${ColorShade}`;
type ColorKey = ColorToken;

// ----------------------------------------------------------------------
// layout — 643 enumerated tokens
// ----------------------------------------------------------------------
type LayoutProperty =
  | 'aspect' | 'auto-cols' | 'auto-rows' | 'basis' | 'border-spacing' | 'border-spacing-x' | 'border-spacing-y' | 'bottom'
  | 'box' | 'box-decoration' | 'break-before' | 'break-inside' | 'caption' | 'clear' | 'col' | 'col-span'
  | 'cols' | 'content' | 'flex' | 'float' | 'grid-cols' | 'grid-flow' | 'grid-rows' | 'inset'
  | 'inset-be' | 'inset-bs' | 'inset-e' | 'inset-s' | 'inset-x' | 'inset-y' | 'isolation' | 'items'
  | 'justify' | 'justify-items' | 'justify-self' | 'left' | 'object' | 'object-pos' | 'order' | 'overflow'
  | 'overscroll' | 'place-content' | 'place-items' | 'place-self' | 'right' | 'row' | 'row-span' | 'self'
  | 'table' | 'top' | 'z';
type ArbitraryLayoutProperty =
  | 'aspect' | 'basis' | 'border-spacing' | 'border-spacing-x' | 'border-spacing-y' | 'bottom' | 'flex' | 'grid-cols'
  | 'inset' | 'inset-x' | 'inset-y' | 'left' | 'object-pos' | 'order' | 'right' | 'top';
type ArbitraryLayoutToken = `${ArbitraryLayoutProperty}:[${string}]`;
type LayoutColorProperty = never;
type LayoutColorToken = never;
type LayoutScaleToken =
  | 'absolute' | 'around' | 'aspect:auto' | 'aspect:square' | 'aspect:video' | 'auto-cols:auto' | 'auto-cols:fr' | 'auto-cols:max'
  | 'auto-cols:min' | 'auto-rows:auto' | 'auto-rows:fr' | 'auto-rows:max' | 'auto-rows:min' | 'basis:0' | 'basis:auto' | 'basis:big'
  | 'basis:big-2x' | 'basis:big-3x' | 'basis:big-4x' | 'basis:giant' | 'basis:giant-2x' | 'basis:giant-3x' | 'basis:giant-4x' | 'basis:large'
  | 'basis:large-2x' | 'basis:large-3x' | 'basis:large-4x' | 'basis:medium' | 'basis:medium-2x' | 'basis:medium-3x' | 'basis:medium-4x' | 'basis:none'
  | 'basis:regular' | 'basis:small' | 'basis:small-2x' | 'basis:small-3x' | 'basis:small-4x' | 'basis:thick' | 'basis:thin' | 'basis:tiny'
  | 'basis:tiny-2x' | 'basis:vast' | 'basis:vast-10x' | 'basis:vast-2x' | 'basis:vast-3x' | 'basis:vast-4x' | 'basis:vast-5x' | 'basis:vast-6x'
  | 'basis:vast-7x' | 'basis:vast-8x' | 'basis:vast-9x' | 'between' | 'block' | 'border-spacing-x:big' | 'border-spacing-x:big-2x' | 'border-spacing-x:big-3x'
  | 'border-spacing-x:big-4x' | 'border-spacing-x:giant' | 'border-spacing-x:giant-2x' | 'border-spacing-x:giant-3x' | 'border-spacing-x:giant-4x' | 'border-spacing-x:large' | 'border-spacing-x:large-2x' | 'border-spacing-x:large-3x'
  | 'border-spacing-x:large-4x' | 'border-spacing-x:medium' | 'border-spacing-x:medium-2x' | 'border-spacing-x:medium-3x' | 'border-spacing-x:medium-4x' | 'border-spacing-x:none' | 'border-spacing-x:regular' | 'border-spacing-x:small'
  | 'border-spacing-x:small-2x' | 'border-spacing-x:small-3x' | 'border-spacing-x:small-4x' | 'border-spacing-x:thick' | 'border-spacing-x:thin' | 'border-spacing-x:tiny' | 'border-spacing-x:tiny-2x' | 'border-spacing-x:vast'
  | 'border-spacing-x:vast-10x' | 'border-spacing-x:vast-2x' | 'border-spacing-x:vast-3x' | 'border-spacing-x:vast-4x' | 'border-spacing-x:vast-5x' | 'border-spacing-x:vast-6x' | 'border-spacing-x:vast-7x' | 'border-spacing-x:vast-8x'
  | 'border-spacing-x:vast-9x' | 'border-spacing-y:big' | 'border-spacing-y:big-2x' | 'border-spacing-y:big-3x' | 'border-spacing-y:big-4x' | 'border-spacing-y:giant' | 'border-spacing-y:giant-2x' | 'border-spacing-y:giant-3x'
  | 'border-spacing-y:giant-4x' | 'border-spacing-y:large' | 'border-spacing-y:large-2x' | 'border-spacing-y:large-3x' | 'border-spacing-y:large-4x' | 'border-spacing-y:medium' | 'border-spacing-y:medium-2x' | 'border-spacing-y:medium-3x'
  | 'border-spacing-y:medium-4x' | 'border-spacing-y:none' | 'border-spacing-y:regular' | 'border-spacing-y:small' | 'border-spacing-y:small-2x' | 'border-spacing-y:small-3x' | 'border-spacing-y:small-4x' | 'border-spacing-y:thick'
  | 'border-spacing-y:thin' | 'border-spacing-y:tiny' | 'border-spacing-y:tiny-2x' | 'border-spacing-y:vast' | 'border-spacing-y:vast-10x' | 'border-spacing-y:vast-2x' | 'border-spacing-y:vast-3x' | 'border-spacing-y:vast-4x'
  | 'border-spacing-y:vast-5x' | 'border-spacing-y:vast-6x' | 'border-spacing-y:vast-7x' | 'border-spacing-y:vast-8x' | 'border-spacing-y:vast-9x' | 'border-spacing:big' | 'border-spacing:big-2x' | 'border-spacing:big-3x'
  | 'border-spacing:big-4x' | 'border-spacing:giant' | 'border-spacing:giant-2x' | 'border-spacing:giant-3x' | 'border-spacing:giant-4x' | 'border-spacing:large' | 'border-spacing:large-2x' | 'border-spacing:large-3x'
  | 'border-spacing:large-4x' | 'border-spacing:medium' | 'border-spacing:medium-2x' | 'border-spacing:medium-3x' | 'border-spacing:medium-4x' | 'border-spacing:none' | 'border-spacing:regular' | 'border-spacing:small'
  | 'border-spacing:small-2x' | 'border-spacing:small-3x' | 'border-spacing:small-4x' | 'border-spacing:thick' | 'border-spacing:thin' | 'border-spacing:tiny' | 'border-spacing:tiny-2x' | 'border-spacing:vast'
  | 'border-spacing:vast-10x' | 'border-spacing:vast-2x' | 'border-spacing:vast-3x' | 'border-spacing:vast-4x' | 'border-spacing:vast-5x' | 'border-spacing:vast-6x' | 'border-spacing:vast-7x' | 'border-spacing:vast-8x'
  | 'border-spacing:vast-9x' | 'bottom:big' | 'bottom:big-2x' | 'bottom:big-3x' | 'bottom:big-4x' | 'bottom:giant' | 'bottom:giant-2x' | 'bottom:giant-3x'
  | 'bottom:giant-4x' | 'bottom:large' | 'bottom:large-2x' | 'bottom:large-3x' | 'bottom:large-4x' | 'bottom:medium' | 'bottom:medium-2x' | 'bottom:medium-3x'
  | 'bottom:medium-4x' | 'bottom:none' | 'bottom:regular' | 'bottom:small' | 'bottom:small-2x' | 'bottom:small-3x' | 'bottom:small-4x' | 'bottom:thick'
  | 'bottom:thin' | 'bottom:tiny' | 'bottom:tiny-2x' | 'bottom:vast' | 'bottom:vast-10x' | 'bottom:vast-2x' | 'bottom:vast-3x' | 'bottom:vast-4x'
  | 'bottom:vast-5x' | 'bottom:vast-6x' | 'bottom:vast-7x' | 'bottom:vast-8x' | 'bottom:vast-9x' | 'box:border' | 'box:content' | 'caption:bottom'
  | 'caption:top' | 'center' | 'clear:both' | 'clear:left' | 'clear:none' | 'clear:right' | 'col' | 'col-reverse'
  | 'col-span:1' | 'col-span:10' | 'col-span:11' | 'col-span:12' | 'col-span:2' | 'col-span:3' | 'col-span:4' | 'col-span:5'
  | 'col-span:6' | 'col-span:7' | 'col-span:8' | 'col-span:9' | 'col-span:full' | 'collapse' | 'cols:1' | 'cols:10'
  | 'cols:11' | 'cols:12' | 'cols:2' | 'cols:3' | 'cols:4' | 'cols:5' | 'cols:6' | 'cols:7'
  | 'cols:8' | 'cols:9' | 'cols:auto' | 'container' | 'content:around' | 'content:between' | 'content:center' | 'content:end'
  | 'content:evenly' | 'content:start' | 'content:stretch' | 'contents' | 'end' | 'evenly' | 'fixed' | 'flex'
  | 'flex:1' | 'flex:auto' | 'flex:initial' | 'flex:none' | 'float:both' | 'float:left' | 'float:none' | 'float:right'
  | 'flow-root' | 'grid' | 'grid-cols:1' | 'grid-cols:10' | 'grid-cols:11' | 'grid-cols:12' | 'grid-cols:2' | 'grid-cols:3'
  | 'grid-cols:4' | 'grid-cols:5' | 'grid-cols:6' | 'grid-cols:7' | 'grid-cols:8' | 'grid-cols:9' | 'grid-cols:none' | 'grid-cols:subgrid'
  | 'grid-flow:col' | 'grid-flow:col-dense' | 'grid-flow:dense' | 'grid-flow:row' | 'grid-flow:row-dense' | 'grid-rows:1' | 'grid-rows:10' | 'grid-rows:11'
  | 'grid-rows:12' | 'grid-rows:2' | 'grid-rows:3' | 'grid-rows:4' | 'grid-rows:5' | 'grid-rows:6' | 'grid-rows:7' | 'grid-rows:8'
  | 'grid-rows:9' | 'grid-rows:none' | 'grid-rows:subgrid' | 'grow' | 'grow-0' | 'hidden' | 'inline' | 'inline-block'
  | 'inline-flex' | 'inline-grid' | 'inline-table' | 'inset-x:big' | 'inset-x:big-2x' | 'inset-x:big-3x' | 'inset-x:big-4x' | 'inset-x:giant'
  | 'inset-x:giant-2x' | 'inset-x:giant-3x' | 'inset-x:giant-4x' | 'inset-x:large' | 'inset-x:large-2x' | 'inset-x:large-3x' | 'inset-x:large-4x' | 'inset-x:medium'
  | 'inset-x:medium-2x' | 'inset-x:medium-3x' | 'inset-x:medium-4x' | 'inset-x:none' | 'inset-x:regular' | 'inset-x:small' | 'inset-x:small-2x' | 'inset-x:small-3x'
  | 'inset-x:small-4x' | 'inset-x:thick' | 'inset-x:thin' | 'inset-x:tiny' | 'inset-x:tiny-2x' | 'inset-x:vast' | 'inset-x:vast-10x' | 'inset-x:vast-2x'
  | 'inset-x:vast-3x' | 'inset-x:vast-4x' | 'inset-x:vast-5x' | 'inset-x:vast-6x' | 'inset-x:vast-7x' | 'inset-x:vast-8x' | 'inset-x:vast-9x' | 'inset-y:big'
  | 'inset-y:big-2x' | 'inset-y:big-3x' | 'inset-y:big-4x' | 'inset-y:giant' | 'inset-y:giant-2x' | 'inset-y:giant-3x' | 'inset-y:giant-4x' | 'inset-y:large'
  | 'inset-y:large-2x' | 'inset-y:large-3x' | 'inset-y:large-4x' | 'inset-y:medium' | 'inset-y:medium-2x' | 'inset-y:medium-3x' | 'inset-y:medium-4x' | 'inset-y:none'
  | 'inset-y:regular' | 'inset-y:small' | 'inset-y:small-2x' | 'inset-y:small-3x' | 'inset-y:small-4x' | 'inset-y:thick' | 'inset-y:thin' | 'inset-y:tiny'
  | 'inset-y:tiny-2x' | 'inset-y:vast' | 'inset-y:vast-10x' | 'inset-y:vast-2x' | 'inset-y:vast-3x' | 'inset-y:vast-4x' | 'inset-y:vast-5x' | 'inset-y:vast-6x'
  | 'inset-y:vast-7x' | 'inset-y:vast-8x' | 'inset-y:vast-9x' | 'inset:big' | 'inset:big-2x' | 'inset:big-3x' | 'inset:big-4x' | 'inset:giant'
  | 'inset:giant-2x' | 'inset:giant-3x' | 'inset:giant-4x' | 'inset:large' | 'inset:large-2x' | 'inset:large-3x' | 'inset:large-4x' | 'inset:medium'
  | 'inset:medium-2x' | 'inset:medium-3x' | 'inset:medium-4x' | 'inset:none' | 'inset:regular' | 'inset:small' | 'inset:small-2x' | 'inset:small-3x'
  | 'inset:small-4x' | 'inset:thick' | 'inset:thin' | 'inset:tiny' | 'inset:tiny-2x' | 'inset:vast' | 'inset:vast-10x' | 'inset:vast-2x'
  | 'inset:vast-3x' | 'inset:vast-4x' | 'inset:vast-5x' | 'inset:vast-6x' | 'inset:vast-7x' | 'inset:vast-8x' | 'inset:vast-9x' | 'invisible'
  | 'isolation:auto' | 'isolation:isolate' | 'items:baseline' | 'items:center' | 'items:end' | 'items:start' | 'items:stretch' | 'justify-items:center'
  | 'justify-items:end' | 'justify-items:start' | 'justify-items:stretch' | 'justify-self:auto' | 'justify-self:center' | 'justify-self:end' | 'justify-self:start' | 'justify-self:stretch'
  | 'justify:around' | 'justify:between' | 'justify:center' | 'justify:end' | 'justify:evenly' | 'justify:start' | 'justify:stretch' | 'left:big'
  | 'left:big-2x' | 'left:big-3x' | 'left:big-4x' | 'left:giant' | 'left:giant-2x' | 'left:giant-3x' | 'left:giant-4x' | 'left:large'
  | 'left:large-2x' | 'left:large-3x' | 'left:large-4x' | 'left:medium' | 'left:medium-2x' | 'left:medium-3x' | 'left:medium-4x' | 'left:none'
  | 'left:regular' | 'left:small' | 'left:small-2x' | 'left:small-3x' | 'left:small-4x' | 'left:thick' | 'left:thin' | 'left:tiny'
  | 'left:tiny-2x' | 'left:vast' | 'left:vast-10x' | 'left:vast-2x' | 'left:vast-3x' | 'left:vast-4x' | 'left:vast-5x' | 'left:vast-6x'
  | 'left:vast-7x' | 'left:vast-8x' | 'left:vast-9x' | 'list-item' | 'not-sr-only' | 'nowrap' | 'object-pos:bottom' | 'object-pos:bottom-left'
  | 'object-pos:bottom-right' | 'object-pos:center' | 'object-pos:left' | 'object-pos:right' | 'object-pos:top' | 'object-pos:top-left' | 'object-pos:top-right' | 'object:contain'
  | 'object:cover' | 'object:fill' | 'object:none' | 'object:scale-down' | 'order:1' | 'order:10' | 'order:11' | 'order:12'
  | 'order:2' | 'order:3' | 'order:4' | 'order:5' | 'order:6' | 'order:7' | 'order:8' | 'order:9'
  | 'order:first' | 'order:last' | 'order:none' | 'overflow:auto' | 'overflow:clip' | 'overflow:hidden' | 'overflow:scroll' | 'overflow:visible'
  | 'overscroll:auto' | 'overscroll:contain' | 'overscroll:none' | 'place-content:around' | 'place-content:between' | 'place-content:center' | 'place-content:end' | 'place-content:evenly'
  | 'place-content:start' | 'place-content:stretch' | 'place-items:center' | 'place-items:end' | 'place-items:start' | 'place-items:stretch' | 'place-self:auto' | 'place-self:center'
  | 'place-self:end' | 'place-self:start' | 'place-self:stretch' | 'relative' | 'right:big' | 'right:big-2x' | 'right:big-3x' | 'right:big-4x'
  | 'right:giant' | 'right:giant-2x' | 'right:giant-3x' | 'right:giant-4x' | 'right:large' | 'right:large-2x' | 'right:large-3x' | 'right:large-4x'
  | 'right:medium' | 'right:medium-2x' | 'right:medium-3x' | 'right:medium-4x' | 'right:none' | 'right:regular' | 'right:small' | 'right:small-2x'
  | 'right:small-3x' | 'right:small-4x' | 'right:thick' | 'right:thin' | 'right:tiny' | 'right:tiny-2x' | 'right:vast' | 'right:vast-10x'
  | 'right:vast-2x' | 'right:vast-3x' | 'right:vast-4x' | 'right:vast-5x' | 'right:vast-6x' | 'right:vast-7x' | 'right:vast-8x' | 'right:vast-9x'
  | 'row' | 'row-reverse' | 'row-span:1' | 'row-span:10' | 'row-span:11' | 'row-span:12' | 'row-span:2' | 'row-span:3'
  | 'row-span:4' | 'row-span:5' | 'row-span:6' | 'row-span:7' | 'row-span:8' | 'row-span:9' | 'row-span:full' | 'self:auto'
  | 'self:baseline' | 'self:center' | 'self:end' | 'self:start' | 'self:stretch' | 'separate' | 'shrink' | 'shrink-0'
  | 'sr-only' | 'start' | 'static' | 'sticky' | 'table' | 'table-caption' | 'table-cell' | 'table-column'
  | 'table-column-group' | 'table-footer-group' | 'table-header-group' | 'table-row' | 'table-row-group' | 'table:auto' | 'table:fixed' | 'top:big'
  | 'top:big-2x' | 'top:big-3x' | 'top:big-4x' | 'top:giant' | 'top:giant-2x' | 'top:giant-3x' | 'top:giant-4x' | 'top:large'
  | 'top:large-2x' | 'top:large-3x' | 'top:large-4x' | 'top:medium' | 'top:medium-2x' | 'top:medium-3x' | 'top:medium-4x' | 'top:none'
  | 'top:regular' | 'top:small' | 'top:small-2x' | 'top:small-3x' | 'top:small-4x' | 'top:thick' | 'top:thin' | 'top:tiny'
  | 'top:tiny-2x' | 'top:vast' | 'top:vast-10x' | 'top:vast-2x' | 'top:vast-3x' | 'top:vast-4x' | 'top:vast-5x' | 'top:vast-6x'
  | 'top:vast-7x' | 'top:vast-8x' | 'top:vast-9x' | 'visible' | 'wrap' | 'wrap-reverse' | 'z:base' | 'z:high'
  | 'z:low' | 'z:mid' | 'z:top';
type KnownLayoutToken = LayoutScaleToken | LayoutColorToken | ArbitraryLayoutToken;

// ----------------------------------------------------------------------
// space — 1228 enumerated tokens
// ----------------------------------------------------------------------
type SpaceProperty =
  | 'block' | 'g' | 'g-x' | 'g-y' | 'h' | 'inline' | 'm' | 'm-b'
  | 'm-be' | 'm-bs' | 'm-e' | 'm-l' | 'm-r' | 'm-s' | 'm-t' | 'm-x'
  | 'm-y' | 'max-block' | 'max-h' | 'max-inline' | 'max-w' | 'min-block' | 'min-h' | 'min-inline'
  | 'min-w' | 'p' | 'p-b' | 'p-be' | 'p-bs' | 'p-e' | 'p-l' | 'p-r'
  | 'p-s' | 'p-t' | 'p-x' | 'p-y' | 'size' | 'w';
type ArbitrarySpaceProperty =
  | 'g' | 'g-x' | 'g-y' | 'h' | 'm' | 'm-b' | 'm-l' | 'm-r'
  | 'm-t' | 'm-x' | 'm-y' | 'max-h' | 'max-w' | 'min-h' | 'min-w' | 'p'
  | 'p-b' | 'p-l' | 'p-r' | 'p-t' | 'p-x' | 'p-y' | 'size' | 'w';
type ArbitrarySpaceToken = `${ArbitrarySpaceProperty}:[${string}]`;
type SpaceColorProperty = never;
type SpaceColorToken = never;
type SpaceScaleToken =
  | 'g-x:big' | 'g-x:big-2x' | 'g-x:big-3x' | 'g-x:big-4x' | 'g-x:giant' | 'g-x:giant-2x' | 'g-x:giant-3x' | 'g-x:giant-4x'
  | 'g-x:large' | 'g-x:large-2x' | 'g-x:large-3x' | 'g-x:large-4x' | 'g-x:medium' | 'g-x:medium-2x' | 'g-x:medium-3x' | 'g-x:medium-4x'
  | 'g-x:none' | 'g-x:regular' | 'g-x:small' | 'g-x:small-2x' | 'g-x:small-3x' | 'g-x:small-4x' | 'g-x:thick' | 'g-x:thin'
  | 'g-x:tiny' | 'g-x:tiny-2x' | 'g-x:vast' | 'g-x:vast-10x' | 'g-x:vast-2x' | 'g-x:vast-3x' | 'g-x:vast-4x' | 'g-x:vast-5x'
  | 'g-x:vast-6x' | 'g-x:vast-7x' | 'g-x:vast-8x' | 'g-x:vast-9x' | 'g-y:big' | 'g-y:big-2x' | 'g-y:big-3x' | 'g-y:big-4x'
  | 'g-y:giant' | 'g-y:giant-2x' | 'g-y:giant-3x' | 'g-y:giant-4x' | 'g-y:large' | 'g-y:large-2x' | 'g-y:large-3x' | 'g-y:large-4x'
  | 'g-y:medium' | 'g-y:medium-2x' | 'g-y:medium-3x' | 'g-y:medium-4x' | 'g-y:none' | 'g-y:regular' | 'g-y:small' | 'g-y:small-2x'
  | 'g-y:small-3x' | 'g-y:small-4x' | 'g-y:thick' | 'g-y:thin' | 'g-y:tiny' | 'g-y:tiny-2x' | 'g-y:vast' | 'g-y:vast-10x'
  | 'g-y:vast-2x' | 'g-y:vast-3x' | 'g-y:vast-4x' | 'g-y:vast-5x' | 'g-y:vast-6x' | 'g-y:vast-7x' | 'g-y:vast-8x' | 'g-y:vast-9x'
  | 'g:big' | 'g:big-2x' | 'g:big-3x' | 'g:big-4x' | 'g:giant' | 'g:giant-2x' | 'g:giant-3x' | 'g:giant-4x'
  | 'g:large' | 'g:large-2x' | 'g:large-3x' | 'g:large-4x' | 'g:medium' | 'g:medium-2x' | 'g:medium-3x' | 'g:medium-4x'
  | 'g:none' | 'g:regular' | 'g:small' | 'g:small-2x' | 'g:small-3x' | 'g:small-4x' | 'g:thick' | 'g:thin'
  | 'g:tiny' | 'g:tiny-2x' | 'g:vast' | 'g:vast-10x' | 'g:vast-2x' | 'g:vast-3x' | 'g:vast-4x' | 'g:vast-5x'
  | 'g:vast-6x' | 'g:vast-7x' | 'g:vast-8x' | 'g:vast-9x' | 'h:1/1' | 'h:1/2' | 'h:1/3' | 'h:1/4'
  | 'h:2/3' | 'h:2/4' | 'h:3/4' | 'h:big' | 'h:big-2x' | 'h:big-3x' | 'h:big-4x' | 'h:fit'
  | 'h:full' | 'h:giant' | 'h:giant-2x' | 'h:giant-3x' | 'h:giant-4x' | 'h:half' | 'h:large' | 'h:large-2x'
  | 'h:large-3x' | 'h:large-4x' | 'h:max' | 'h:medium' | 'h:medium-2x' | 'h:medium-3x' | 'h:medium-4x' | 'h:min'
  | 'h:none' | 'h:quarter' | 'h:quarter-3x' | 'h:regular' | 'h:small' | 'h:small-2x' | 'h:small-3x' | 'h:small-4x'
  | 'h:thick' | 'h:thin' | 'h:third' | 'h:third-2x' | 'h:tiny' | 'h:tiny-2x' | 'h:vast' | 'h:vast-10x'
  | 'h:vast-2x' | 'h:vast-3x' | 'h:vast-4x' | 'h:vast-5x' | 'h:vast-6x' | 'h:vast-7x' | 'h:vast-8x' | 'h:vast-9x'
  | 'm-b:-big' | 'm-b:-big-2x' | 'm-b:-big-3x' | 'm-b:-big-4x' | 'm-b:-giant' | 'm-b:-giant-2x' | 'm-b:-giant-3x' | 'm-b:-giant-4x'
  | 'm-b:-large' | 'm-b:-large-2x' | 'm-b:-large-3x' | 'm-b:-large-4x' | 'm-b:-medium' | 'm-b:-medium-2x' | 'm-b:-medium-3x' | 'm-b:-medium-4x'
  | 'm-b:-regular' | 'm-b:-small' | 'm-b:-small-2x' | 'm-b:-small-3x' | 'm-b:-small-4x' | 'm-b:-thick' | 'm-b:-thin' | 'm-b:-tiny'
  | 'm-b:-tiny-2x' | 'm-b:-vast' | 'm-b:-vast-10x' | 'm-b:-vast-2x' | 'm-b:-vast-3x' | 'm-b:-vast-4x' | 'm-b:-vast-5x' | 'm-b:-vast-6x'
  | 'm-b:-vast-7x' | 'm-b:-vast-8x' | 'm-b:-vast-9x' | 'm-b:auto' | 'm-b:big' | 'm-b:big-2x' | 'm-b:big-3x' | 'm-b:big-4x'
  | 'm-b:giant' | 'm-b:giant-2x' | 'm-b:giant-3x' | 'm-b:giant-4x' | 'm-b:large' | 'm-b:large-2x' | 'm-b:large-3x' | 'm-b:large-4x'
  | 'm-b:medium' | 'm-b:medium-2x' | 'm-b:medium-3x' | 'm-b:medium-4x' | 'm-b:none' | 'm-b:regular' | 'm-b:small' | 'm-b:small-2x'
  | 'm-b:small-3x' | 'm-b:small-4x' | 'm-b:thick' | 'm-b:thin' | 'm-b:tiny' | 'm-b:tiny-2x' | 'm-b:vast' | 'm-b:vast-10x'
  | 'm-b:vast-2x' | 'm-b:vast-3x' | 'm-b:vast-4x' | 'm-b:vast-5x' | 'm-b:vast-6x' | 'm-b:vast-7x' | 'm-b:vast-8x' | 'm-b:vast-9x'
  | 'm-l:-big' | 'm-l:-big-2x' | 'm-l:-big-3x' | 'm-l:-big-4x' | 'm-l:-giant' | 'm-l:-giant-2x' | 'm-l:-giant-3x' | 'm-l:-giant-4x'
  | 'm-l:-large' | 'm-l:-large-2x' | 'm-l:-large-3x' | 'm-l:-large-4x' | 'm-l:-medium' | 'm-l:-medium-2x' | 'm-l:-medium-3x' | 'm-l:-medium-4x'
  | 'm-l:-regular' | 'm-l:-small' | 'm-l:-small-2x' | 'm-l:-small-3x' | 'm-l:-small-4x' | 'm-l:-thick' | 'm-l:-thin' | 'm-l:-tiny'
  | 'm-l:-tiny-2x' | 'm-l:-vast' | 'm-l:-vast-10x' | 'm-l:-vast-2x' | 'm-l:-vast-3x' | 'm-l:-vast-4x' | 'm-l:-vast-5x' | 'm-l:-vast-6x'
  | 'm-l:-vast-7x' | 'm-l:-vast-8x' | 'm-l:-vast-9x' | 'm-l:auto' | 'm-l:big' | 'm-l:big-2x' | 'm-l:big-3x' | 'm-l:big-4x'
  | 'm-l:giant' | 'm-l:giant-2x' | 'm-l:giant-3x' | 'm-l:giant-4x' | 'm-l:large' | 'm-l:large-2x' | 'm-l:large-3x' | 'm-l:large-4x'
  | 'm-l:medium' | 'm-l:medium-2x' | 'm-l:medium-3x' | 'm-l:medium-4x' | 'm-l:none' | 'm-l:regular' | 'm-l:small' | 'm-l:small-2x'
  | 'm-l:small-3x' | 'm-l:small-4x' | 'm-l:thick' | 'm-l:thin' | 'm-l:tiny' | 'm-l:tiny-2x' | 'm-l:vast' | 'm-l:vast-10x'
  | 'm-l:vast-2x' | 'm-l:vast-3x' | 'm-l:vast-4x' | 'm-l:vast-5x' | 'm-l:vast-6x' | 'm-l:vast-7x' | 'm-l:vast-8x' | 'm-l:vast-9x'
  | 'm-r:-big' | 'm-r:-big-2x' | 'm-r:-big-3x' | 'm-r:-big-4x' | 'm-r:-giant' | 'm-r:-giant-2x' | 'm-r:-giant-3x' | 'm-r:-giant-4x'
  | 'm-r:-large' | 'm-r:-large-2x' | 'm-r:-large-3x' | 'm-r:-large-4x' | 'm-r:-medium' | 'm-r:-medium-2x' | 'm-r:-medium-3x' | 'm-r:-medium-4x'
  | 'm-r:-regular' | 'm-r:-small' | 'm-r:-small-2x' | 'm-r:-small-3x' | 'm-r:-small-4x' | 'm-r:-thick' | 'm-r:-thin' | 'm-r:-tiny'
  | 'm-r:-tiny-2x' | 'm-r:-vast' | 'm-r:-vast-10x' | 'm-r:-vast-2x' | 'm-r:-vast-3x' | 'm-r:-vast-4x' | 'm-r:-vast-5x' | 'm-r:-vast-6x'
  | 'm-r:-vast-7x' | 'm-r:-vast-8x' | 'm-r:-vast-9x' | 'm-r:auto' | 'm-r:big' | 'm-r:big-2x' | 'm-r:big-3x' | 'm-r:big-4x'
  | 'm-r:giant' | 'm-r:giant-2x' | 'm-r:giant-3x' | 'm-r:giant-4x' | 'm-r:large' | 'm-r:large-2x' | 'm-r:large-3x' | 'm-r:large-4x'
  | 'm-r:medium' | 'm-r:medium-2x' | 'm-r:medium-3x' | 'm-r:medium-4x' | 'm-r:none' | 'm-r:regular' | 'm-r:small' | 'm-r:small-2x'
  | 'm-r:small-3x' | 'm-r:small-4x' | 'm-r:thick' | 'm-r:thin' | 'm-r:tiny' | 'm-r:tiny-2x' | 'm-r:vast' | 'm-r:vast-10x'
  | 'm-r:vast-2x' | 'm-r:vast-3x' | 'm-r:vast-4x' | 'm-r:vast-5x' | 'm-r:vast-6x' | 'm-r:vast-7x' | 'm-r:vast-8x' | 'm-r:vast-9x'
  | 'm-t:-big' | 'm-t:-big-2x' | 'm-t:-big-3x' | 'm-t:-big-4x' | 'm-t:-giant' | 'm-t:-giant-2x' | 'm-t:-giant-3x' | 'm-t:-giant-4x'
  | 'm-t:-large' | 'm-t:-large-2x' | 'm-t:-large-3x' | 'm-t:-large-4x' | 'm-t:-medium' | 'm-t:-medium-2x' | 'm-t:-medium-3x' | 'm-t:-medium-4x'
  | 'm-t:-regular' | 'm-t:-small' | 'm-t:-small-2x' | 'm-t:-small-3x' | 'm-t:-small-4x' | 'm-t:-thick' | 'm-t:-thin' | 'm-t:-tiny'
  | 'm-t:-tiny-2x' | 'm-t:-vast' | 'm-t:-vast-10x' | 'm-t:-vast-2x' | 'm-t:-vast-3x' | 'm-t:-vast-4x' | 'm-t:-vast-5x' | 'm-t:-vast-6x'
  | 'm-t:-vast-7x' | 'm-t:-vast-8x' | 'm-t:-vast-9x' | 'm-t:auto' | 'm-t:big' | 'm-t:big-2x' | 'm-t:big-3x' | 'm-t:big-4x'
  | 'm-t:giant' | 'm-t:giant-2x' | 'm-t:giant-3x' | 'm-t:giant-4x' | 'm-t:large' | 'm-t:large-2x' | 'm-t:large-3x' | 'm-t:large-4x'
  | 'm-t:medium' | 'm-t:medium-2x' | 'm-t:medium-3x' | 'm-t:medium-4x' | 'm-t:none' | 'm-t:regular' | 'm-t:small' | 'm-t:small-2x'
  | 'm-t:small-3x' | 'm-t:small-4x' | 'm-t:thick' | 'm-t:thin' | 'm-t:tiny' | 'm-t:tiny-2x' | 'm-t:vast' | 'm-t:vast-10x'
  | 'm-t:vast-2x' | 'm-t:vast-3x' | 'm-t:vast-4x' | 'm-t:vast-5x' | 'm-t:vast-6x' | 'm-t:vast-7x' | 'm-t:vast-8x' | 'm-t:vast-9x'
  | 'm-x:-big' | 'm-x:-big-2x' | 'm-x:-big-3x' | 'm-x:-big-4x' | 'm-x:-giant' | 'm-x:-giant-2x' | 'm-x:-giant-3x' | 'm-x:-giant-4x'
  | 'm-x:-large' | 'm-x:-large-2x' | 'm-x:-large-3x' | 'm-x:-large-4x' | 'm-x:-medium' | 'm-x:-medium-2x' | 'm-x:-medium-3x' | 'm-x:-medium-4x'
  | 'm-x:-regular' | 'm-x:-small' | 'm-x:-small-2x' | 'm-x:-small-3x' | 'm-x:-small-4x' | 'm-x:-thick' | 'm-x:-thin' | 'm-x:-tiny'
  | 'm-x:-tiny-2x' | 'm-x:-vast' | 'm-x:-vast-10x' | 'm-x:-vast-2x' | 'm-x:-vast-3x' | 'm-x:-vast-4x' | 'm-x:-vast-5x' | 'm-x:-vast-6x'
  | 'm-x:-vast-7x' | 'm-x:-vast-8x' | 'm-x:-vast-9x' | 'm-x:auto' | 'm-x:big' | 'm-x:big-2x' | 'm-x:big-3x' | 'm-x:big-4x'
  | 'm-x:giant' | 'm-x:giant-2x' | 'm-x:giant-3x' | 'm-x:giant-4x' | 'm-x:large' | 'm-x:large-2x' | 'm-x:large-3x' | 'm-x:large-4x'
  | 'm-x:medium' | 'm-x:medium-2x' | 'm-x:medium-3x' | 'm-x:medium-4x' | 'm-x:none' | 'm-x:regular' | 'm-x:small' | 'm-x:small-2x'
  | 'm-x:small-3x' | 'm-x:small-4x' | 'm-x:thick' | 'm-x:thin' | 'm-x:tiny' | 'm-x:tiny-2x' | 'm-x:vast' | 'm-x:vast-10x'
  | 'm-x:vast-2x' | 'm-x:vast-3x' | 'm-x:vast-4x' | 'm-x:vast-5x' | 'm-x:vast-6x' | 'm-x:vast-7x' | 'm-x:vast-8x' | 'm-x:vast-9x'
  | 'm-y:-big' | 'm-y:-big-2x' | 'm-y:-big-3x' | 'm-y:-big-4x' | 'm-y:-giant' | 'm-y:-giant-2x' | 'm-y:-giant-3x' | 'm-y:-giant-4x'
  | 'm-y:-large' | 'm-y:-large-2x' | 'm-y:-large-3x' | 'm-y:-large-4x' | 'm-y:-medium' | 'm-y:-medium-2x' | 'm-y:-medium-3x' | 'm-y:-medium-4x'
  | 'm-y:-regular' | 'm-y:-small' | 'm-y:-small-2x' | 'm-y:-small-3x' | 'm-y:-small-4x' | 'm-y:-thick' | 'm-y:-thin' | 'm-y:-tiny'
  | 'm-y:-tiny-2x' | 'm-y:-vast' | 'm-y:-vast-10x' | 'm-y:-vast-2x' | 'm-y:-vast-3x' | 'm-y:-vast-4x' | 'm-y:-vast-5x' | 'm-y:-vast-6x'
  | 'm-y:-vast-7x' | 'm-y:-vast-8x' | 'm-y:-vast-9x' | 'm-y:auto' | 'm-y:big' | 'm-y:big-2x' | 'm-y:big-3x' | 'm-y:big-4x'
  | 'm-y:giant' | 'm-y:giant-2x' | 'm-y:giant-3x' | 'm-y:giant-4x' | 'm-y:large' | 'm-y:large-2x' | 'm-y:large-3x' | 'm-y:large-4x'
  | 'm-y:medium' | 'm-y:medium-2x' | 'm-y:medium-3x' | 'm-y:medium-4x' | 'm-y:none' | 'm-y:regular' | 'm-y:small' | 'm-y:small-2x'
  | 'm-y:small-3x' | 'm-y:small-4x' | 'm-y:thick' | 'm-y:thin' | 'm-y:tiny' | 'm-y:tiny-2x' | 'm-y:vast' | 'm-y:vast-10x'
  | 'm-y:vast-2x' | 'm-y:vast-3x' | 'm-y:vast-4x' | 'm-y:vast-5x' | 'm-y:vast-6x' | 'm-y:vast-7x' | 'm-y:vast-8x' | 'm-y:vast-9x'
  | 'm:-big' | 'm:-big-2x' | 'm:-big-3x' | 'm:-big-4x' | 'm:-giant' | 'm:-giant-2x' | 'm:-giant-3x' | 'm:-giant-4x'
  | 'm:-large' | 'm:-large-2x' | 'm:-large-3x' | 'm:-large-4x' | 'm:-medium' | 'm:-medium-2x' | 'm:-medium-3x' | 'm:-medium-4x'
  | 'm:-regular' | 'm:-small' | 'm:-small-2x' | 'm:-small-3x' | 'm:-small-4x' | 'm:-thick' | 'm:-thin' | 'm:-tiny'
  | 'm:-tiny-2x' | 'm:-vast' | 'm:-vast-10x' | 'm:-vast-2x' | 'm:-vast-3x' | 'm:-vast-4x' | 'm:-vast-5x' | 'm:-vast-6x'
  | 'm:-vast-7x' | 'm:-vast-8x' | 'm:-vast-9x' | 'm:auto' | 'm:big' | 'm:big-2x' | 'm:big-3x' | 'm:big-4x'
  | 'm:giant' | 'm:giant-2x' | 'm:giant-3x' | 'm:giant-4x' | 'm:large' | 'm:large-2x' | 'm:large-3x' | 'm:large-4x'
  | 'm:medium' | 'm:medium-2x' | 'm:medium-3x' | 'm:medium-4x' | 'm:none' | 'm:regular' | 'm:small' | 'm:small-2x'
  | 'm:small-3x' | 'm:small-4x' | 'm:thick' | 'm:thin' | 'm:tiny' | 'm:tiny-2x' | 'm:vast' | 'm:vast-10x'
  | 'm:vast-2x' | 'm:vast-3x' | 'm:vast-4x' | 'm:vast-5x' | 'm:vast-6x' | 'm:vast-7x' | 'm:vast-8x' | 'm:vast-9x'
  | 'max-h:1/1' | 'max-h:1/2' | 'max-h:1/3' | 'max-h:1/4' | 'max-h:2/3' | 'max-h:2/4' | 'max-h:3/4' | 'max-h:big'
  | 'max-h:big-2x' | 'max-h:big-3x' | 'max-h:big-4x' | 'max-h:fit' | 'max-h:full' | 'max-h:giant' | 'max-h:giant-2x' | 'max-h:giant-3x'
  | 'max-h:giant-4x' | 'max-h:half' | 'max-h:large' | 'max-h:large-2x' | 'max-h:large-3x' | 'max-h:large-4x' | 'max-h:max' | 'max-h:medium'
  | 'max-h:medium-2x' | 'max-h:medium-3x' | 'max-h:medium-4x' | 'max-h:min' | 'max-h:none' | 'max-h:quarter' | 'max-h:quarter-3x' | 'max-h:regular'
  | 'max-h:small' | 'max-h:small-2x' | 'max-h:small-3x' | 'max-h:small-4x' | 'max-h:thick' | 'max-h:thin' | 'max-h:third' | 'max-h:third-2x'
  | 'max-h:tiny' | 'max-h:tiny-2x' | 'max-h:vast' | 'max-h:vast-10x' | 'max-h:vast-2x' | 'max-h:vast-3x' | 'max-h:vast-4x' | 'max-h:vast-5x'
  | 'max-h:vast-6x' | 'max-h:vast-7x' | 'max-h:vast-8x' | 'max-h:vast-9x' | 'max-w:1/1' | 'max-w:1/2' | 'max-w:1/3' | 'max-w:1/4'
  | 'max-w:2/3' | 'max-w:2/4' | 'max-w:3/4' | 'max-w:big' | 'max-w:big-2x' | 'max-w:big-3x' | 'max-w:big-4x' | 'max-w:fit'
  | 'max-w:full' | 'max-w:giant' | 'max-w:giant-2x' | 'max-w:giant-3x' | 'max-w:giant-4x' | 'max-w:half' | 'max-w:large' | 'max-w:large-2x'
  | 'max-w:large-3x' | 'max-w:large-4x' | 'max-w:max' | 'max-w:medium' | 'max-w:medium-2x' | 'max-w:medium-3x' | 'max-w:medium-4x' | 'max-w:min'
  | 'max-w:none' | 'max-w:quarter' | 'max-w:quarter-3x' | 'max-w:regular' | 'max-w:small' | 'max-w:small-2x' | 'max-w:small-3x' | 'max-w:small-4x'
  | 'max-w:thick' | 'max-w:thin' | 'max-w:third' | 'max-w:third-2x' | 'max-w:tiny' | 'max-w:tiny-2x' | 'max-w:vast' | 'max-w:vast-10x'
  | 'max-w:vast-2x' | 'max-w:vast-3x' | 'max-w:vast-4x' | 'max-w:vast-5x' | 'max-w:vast-6x' | 'max-w:vast-7x' | 'max-w:vast-8x' | 'max-w:vast-9x'
  | 'min-h:1/1' | 'min-h:1/2' | 'min-h:1/3' | 'min-h:1/4' | 'min-h:2/3' | 'min-h:2/4' | 'min-h:3/4' | 'min-h:big'
  | 'min-h:big-2x' | 'min-h:big-3x' | 'min-h:big-4x' | 'min-h:fit' | 'min-h:full' | 'min-h:giant' | 'min-h:giant-2x' | 'min-h:giant-3x'
  | 'min-h:giant-4x' | 'min-h:half' | 'min-h:large' | 'min-h:large-2x' | 'min-h:large-3x' | 'min-h:large-4x' | 'min-h:max' | 'min-h:medium'
  | 'min-h:medium-2x' | 'min-h:medium-3x' | 'min-h:medium-4x' | 'min-h:min' | 'min-h:none' | 'min-h:quarter' | 'min-h:quarter-3x' | 'min-h:regular'
  | 'min-h:small' | 'min-h:small-2x' | 'min-h:small-3x' | 'min-h:small-4x' | 'min-h:thick' | 'min-h:thin' | 'min-h:third' | 'min-h:third-2x'
  | 'min-h:tiny' | 'min-h:tiny-2x' | 'min-h:vast' | 'min-h:vast-10x' | 'min-h:vast-2x' | 'min-h:vast-3x' | 'min-h:vast-4x' | 'min-h:vast-5x'
  | 'min-h:vast-6x' | 'min-h:vast-7x' | 'min-h:vast-8x' | 'min-h:vast-9x' | 'min-w:1/1' | 'min-w:1/2' | 'min-w:1/3' | 'min-w:1/4'
  | 'min-w:2/3' | 'min-w:2/4' | 'min-w:3/4' | 'min-w:big' | 'min-w:big-2x' | 'min-w:big-3x' | 'min-w:big-4x' | 'min-w:fit'
  | 'min-w:full' | 'min-w:giant' | 'min-w:giant-2x' | 'min-w:giant-3x' | 'min-w:giant-4x' | 'min-w:half' | 'min-w:large' | 'min-w:large-2x'
  | 'min-w:large-3x' | 'min-w:large-4x' | 'min-w:max' | 'min-w:medium' | 'min-w:medium-2x' | 'min-w:medium-3x' | 'min-w:medium-4x' | 'min-w:min'
  | 'min-w:none' | 'min-w:quarter' | 'min-w:quarter-3x' | 'min-w:regular' | 'min-w:small' | 'min-w:small-2x' | 'min-w:small-3x' | 'min-w:small-4x'
  | 'min-w:thick' | 'min-w:thin' | 'min-w:third' | 'min-w:third-2x' | 'min-w:tiny' | 'min-w:tiny-2x' | 'min-w:vast' | 'min-w:vast-10x'
  | 'min-w:vast-2x' | 'min-w:vast-3x' | 'min-w:vast-4x' | 'min-w:vast-5x' | 'min-w:vast-6x' | 'min-w:vast-7x' | 'min-w:vast-8x' | 'min-w:vast-9x'
  | 'p-b:big' | 'p-b:big-2x' | 'p-b:big-3x' | 'p-b:big-4x' | 'p-b:giant' | 'p-b:giant-2x' | 'p-b:giant-3x' | 'p-b:giant-4x'
  | 'p-b:large' | 'p-b:large-2x' | 'p-b:large-3x' | 'p-b:large-4x' | 'p-b:medium' | 'p-b:medium-2x' | 'p-b:medium-3x' | 'p-b:medium-4x'
  | 'p-b:none' | 'p-b:regular' | 'p-b:small' | 'p-b:small-2x' | 'p-b:small-3x' | 'p-b:small-4x' | 'p-b:thick' | 'p-b:thin'
  | 'p-b:tiny' | 'p-b:tiny-2x' | 'p-b:vast' | 'p-b:vast-10x' | 'p-b:vast-2x' | 'p-b:vast-3x' | 'p-b:vast-4x' | 'p-b:vast-5x'
  | 'p-b:vast-6x' | 'p-b:vast-7x' | 'p-b:vast-8x' | 'p-b:vast-9x' | 'p-l:big' | 'p-l:big-2x' | 'p-l:big-3x' | 'p-l:big-4x'
  | 'p-l:giant' | 'p-l:giant-2x' | 'p-l:giant-3x' | 'p-l:giant-4x' | 'p-l:large' | 'p-l:large-2x' | 'p-l:large-3x' | 'p-l:large-4x'
  | 'p-l:medium' | 'p-l:medium-2x' | 'p-l:medium-3x' | 'p-l:medium-4x' | 'p-l:none' | 'p-l:regular' | 'p-l:small' | 'p-l:small-2x'
  | 'p-l:small-3x' | 'p-l:small-4x' | 'p-l:thick' | 'p-l:thin' | 'p-l:tiny' | 'p-l:tiny-2x' | 'p-l:vast' | 'p-l:vast-10x'
  | 'p-l:vast-2x' | 'p-l:vast-3x' | 'p-l:vast-4x' | 'p-l:vast-5x' | 'p-l:vast-6x' | 'p-l:vast-7x' | 'p-l:vast-8x' | 'p-l:vast-9x'
  | 'p-r:big' | 'p-r:big-2x' | 'p-r:big-3x' | 'p-r:big-4x' | 'p-r:giant' | 'p-r:giant-2x' | 'p-r:giant-3x' | 'p-r:giant-4x'
  | 'p-r:large' | 'p-r:large-2x' | 'p-r:large-3x' | 'p-r:large-4x' | 'p-r:medium' | 'p-r:medium-2x' | 'p-r:medium-3x' | 'p-r:medium-4x'
  | 'p-r:none' | 'p-r:regular' | 'p-r:small' | 'p-r:small-2x' | 'p-r:small-3x' | 'p-r:small-4x' | 'p-r:thick' | 'p-r:thin'
  | 'p-r:tiny' | 'p-r:tiny-2x' | 'p-r:vast' | 'p-r:vast-10x' | 'p-r:vast-2x' | 'p-r:vast-3x' | 'p-r:vast-4x' | 'p-r:vast-5x'
  | 'p-r:vast-6x' | 'p-r:vast-7x' | 'p-r:vast-8x' | 'p-r:vast-9x' | 'p-t:big' | 'p-t:big-2x' | 'p-t:big-3x' | 'p-t:big-4x'
  | 'p-t:giant' | 'p-t:giant-2x' | 'p-t:giant-3x' | 'p-t:giant-4x' | 'p-t:large' | 'p-t:large-2x' | 'p-t:large-3x' | 'p-t:large-4x'
  | 'p-t:medium' | 'p-t:medium-2x' | 'p-t:medium-3x' | 'p-t:medium-4x' | 'p-t:none' | 'p-t:regular' | 'p-t:small' | 'p-t:small-2x'
  | 'p-t:small-3x' | 'p-t:small-4x' | 'p-t:thick' | 'p-t:thin' | 'p-t:tiny' | 'p-t:tiny-2x' | 'p-t:vast' | 'p-t:vast-10x'
  | 'p-t:vast-2x' | 'p-t:vast-3x' | 'p-t:vast-4x' | 'p-t:vast-5x' | 'p-t:vast-6x' | 'p-t:vast-7x' | 'p-t:vast-8x' | 'p-t:vast-9x'
  | 'p-x:big' | 'p-x:big-2x' | 'p-x:big-3x' | 'p-x:big-4x' | 'p-x:giant' | 'p-x:giant-2x' | 'p-x:giant-3x' | 'p-x:giant-4x'
  | 'p-x:large' | 'p-x:large-2x' | 'p-x:large-3x' | 'p-x:large-4x' | 'p-x:medium' | 'p-x:medium-2x' | 'p-x:medium-3x' | 'p-x:medium-4x'
  | 'p-x:none' | 'p-x:regular' | 'p-x:small' | 'p-x:small-2x' | 'p-x:small-3x' | 'p-x:small-4x' | 'p-x:thick' | 'p-x:thin'
  | 'p-x:tiny' | 'p-x:tiny-2x' | 'p-x:vast' | 'p-x:vast-10x' | 'p-x:vast-2x' | 'p-x:vast-3x' | 'p-x:vast-4x' | 'p-x:vast-5x'
  | 'p-x:vast-6x' | 'p-x:vast-7x' | 'p-x:vast-8x' | 'p-x:vast-9x' | 'p-y:big' | 'p-y:big-2x' | 'p-y:big-3x' | 'p-y:big-4x'
  | 'p-y:giant' | 'p-y:giant-2x' | 'p-y:giant-3x' | 'p-y:giant-4x' | 'p-y:large' | 'p-y:large-2x' | 'p-y:large-3x' | 'p-y:large-4x'
  | 'p-y:medium' | 'p-y:medium-2x' | 'p-y:medium-3x' | 'p-y:medium-4x' | 'p-y:none' | 'p-y:regular' | 'p-y:small' | 'p-y:small-2x'
  | 'p-y:small-3x' | 'p-y:small-4x' | 'p-y:thick' | 'p-y:thin' | 'p-y:tiny' | 'p-y:tiny-2x' | 'p-y:vast' | 'p-y:vast-10x'
  | 'p-y:vast-2x' | 'p-y:vast-3x' | 'p-y:vast-4x' | 'p-y:vast-5x' | 'p-y:vast-6x' | 'p-y:vast-7x' | 'p-y:vast-8x' | 'p-y:vast-9x'
  | 'p:big' | 'p:big-2x' | 'p:big-3x' | 'p:big-4x' | 'p:giant' | 'p:giant-2x' | 'p:giant-3x' | 'p:giant-4x'
  | 'p:large' | 'p:large-2x' | 'p:large-3x' | 'p:large-4x' | 'p:medium' | 'p:medium-2x' | 'p:medium-3x' | 'p:medium-4x'
  | 'p:none' | 'p:regular' | 'p:small' | 'p:small-2x' | 'p:small-3x' | 'p:small-4x' | 'p:thick' | 'p:thin'
  | 'p:tiny' | 'p:tiny-2x' | 'p:vast' | 'p:vast-10x' | 'p:vast-2x' | 'p:vast-3x' | 'p:vast-4x' | 'p:vast-5x'
  | 'p:vast-6x' | 'p:vast-7x' | 'p:vast-8x' | 'p:vast-9x' | 'size:1/1' | 'size:1/2' | 'size:1/3' | 'size:1/4'
  | 'size:2/3' | 'size:2/4' | 'size:3/4' | 'size:big' | 'size:big-2x' | 'size:big-3x' | 'size:big-4x' | 'size:fit'
  | 'size:full' | 'size:giant' | 'size:giant-2x' | 'size:giant-3x' | 'size:giant-4x' | 'size:half' | 'size:large' | 'size:large-2x'
  | 'size:large-3x' | 'size:large-4x' | 'size:max' | 'size:medium' | 'size:medium-2x' | 'size:medium-3x' | 'size:medium-4x' | 'size:min'
  | 'size:none' | 'size:quarter' | 'size:quarter-3x' | 'size:regular' | 'size:small' | 'size:small-2x' | 'size:small-3x' | 'size:small-4x'
  | 'size:thick' | 'size:thin' | 'size:third' | 'size:third-2x' | 'size:tiny' | 'size:tiny-2x' | 'size:vast' | 'size:vast-10x'
  | 'size:vast-2x' | 'size:vast-3x' | 'size:vast-4x' | 'size:vast-5x' | 'size:vast-6x' | 'size:vast-7x' | 'size:vast-8x' | 'size:vast-9x'
  | 'w:1/1' | 'w:1/2' | 'w:1/3' | 'w:1/4' | 'w:2/3' | 'w:2/4' | 'w:3/4' | 'w:big'
  | 'w:big-2x' | 'w:big-3x' | 'w:big-4x' | 'w:fit' | 'w:full' | 'w:giant' | 'w:giant-2x' | 'w:giant-3x'
  | 'w:giant-4x' | 'w:half' | 'w:large' | 'w:large-2x' | 'w:large-3x' | 'w:large-4x' | 'w:max' | 'w:medium'
  | 'w:medium-2x' | 'w:medium-3x' | 'w:medium-4x' | 'w:min' | 'w:none' | 'w:quarter' | 'w:quarter-3x' | 'w:regular'
  | 'w:small' | 'w:small-2x' | 'w:small-3x' | 'w:small-4x' | 'w:thick' | 'w:thin' | 'w:third' | 'w:third-2x'
  | 'w:tiny' | 'w:tiny-2x' | 'w:vast' | 'w:vast-10x' | 'w:vast-2x' | 'w:vast-3x' | 'w:vast-4x' | 'w:vast-5x'
  | 'w:vast-6x' | 'w:vast-7x' | 'w:vast-8x' | 'w:vast-9x';
type KnownSpaceToken = SpaceScaleToken | SpaceColorToken | ArbitrarySpaceToken;

// ----------------------------------------------------------------------
// visual — 1465 enumerated tokens
// ----------------------------------------------------------------------
type VisualProperty =
  | 'accent' | 'align' | 'animate' | 'animation-delay' | 'animation-direction' | 'animation-duration' | 'animation-fill' | 'animation-iteration'
  | 'animation-play' | 'appearance' | 'backdrop-blur' | 'backdrop-brightness' | 'backdrop-contrast' | 'backdrop-grayscale' | 'backdrop-hue-rotate' | 'backdrop-invert'
  | 'backdrop-opacity' | 'backdrop-saturate' | 'backdrop-sepia' | 'backface' | 'bg' | 'bg-attachment' | 'bg-blend' | 'bg-clip'
  | 'bg-image' | 'bg-origin' | 'bg-pos' | 'bg-repeat' | 'bg-size' | 'blur' | 'border' | 'border-b'
  | 'border-b-w' | 'border-be' | 'border-bs' | 'border-e' | 'border-l' | 'border-l-w' | 'border-r' | 'border-r-w'
  | 'border-s' | 'border-style' | 'border-t' | 'border-t-w' | 'border-w' | 'border-x' | 'border-x-w' | 'border-y'
  | 'border-y-w' | 'brightness' | 'caret' | 'color-scheme' | 'contain' | 'content-visibility' | 'contrast' | 'cursor'
  | 'decoration' | 'decoration-thickness' | 'delay' | 'diagonal-fractions' | 'divide' | 'divide-style' | 'divide-w' | 'divide-x'
  | 'divide-x-w' | 'divide-y' | 'divide-y-w' | 'drop-shadow' | 'drop-shadow-color' | 'duration' | 'ease' | 'field-sizing'
  | 'fill' | 'filter' | 'font' | 'font-family' | 'font-features' | 'font-stretch' | 'forced-color' | 'from'
  | 'grayscale' | 'hue-rotate' | 'hyphens' | 'indent' | 'inset-ring' | 'inset-shadow' | 'invert' | 'leading'
  | 'line-clamp' | 'list' | 'list-image' | 'mask' | 'mask-b-from' | 'mask-conic-from' | 'mask-linear' | 'mask-radial-from'
  | 'mask-t-from-color' | 'mask-x-to' | 'mix-blend' | 'opacity' | 'origin' | 'outline' | 'outline-offset' | 'outline-style'
  | 'outline-w' | 'perspective' | 'perspective-origin' | 'pointer-events' | 'resize' | 'ring' | 'ring-color' | 'ring-offset'
  | 'rotate' | 'rotate-x' | 'rotate-y' | 'rotate-z' | 'rounded' | 'rounded-b' | 'rounded-bl' | 'rounded-br'
  | 'rounded-e' | 'rounded-ee' | 'rounded-es' | 'rounded-l' | 'rounded-r' | 'rounded-s' | 'rounded-se' | 'rounded-ss'
  | 'rounded-t' | 'rounded-tl' | 'rounded-tr' | 'saturate' | 'scale' | 'scale-z' | 'scroll-behavior' | 'scroll-m'
  | 'scroll-m-b' | 'scroll-m-l' | 'scroll-m-r' | 'scroll-m-t' | 'scroll-p' | 'scroll-p-b' | 'scroll-p-l' | 'scroll-p-r'
  | 'scroll-p-t' | 'scrollbar' | 'scrollbar-thumb' | 'select' | 'sepia' | 'shadow' | 'shadow-color' | 'skew'
  | 'skew-x' | 'skew-y' | 'snap-align' | 'snap-axis' | 'snap-stop' | 'snap-type' | 'space-x' | 'space-y'
  | 'stroke' | 'stroke-w' | 'tab-size' | 'text' | 'text-shadow' | 'text-shadow-color' | 'text-size' | 'to'
  | 'touch' | 'tracking' | 'transform-gpu' | 'transform-style' | 'transition' | 'translate' | 'translate-x' | 'translate-y'
  | 'translate-z' | 'via' | 'whitespace' | 'will-change' | 'wrap-anywhere' | 'writing-mode' | 'zoom';
type ArbitraryVisualProperty =
  | 'accent' | 'animate' | 'animation-delay' | 'animation-duration' | 'backdrop-blur' | 'backdrop-brightness' | 'backdrop-contrast' | 'backdrop-grayscale'
  | 'backdrop-hue-rotate' | 'backdrop-invert' | 'backdrop-opacity' | 'backdrop-saturate' | 'backdrop-sepia' | 'bg' | 'bg-image' | 'bg-pos'
  | 'bg-size' | 'blur' | 'border' | 'border-b' | 'border-b-w' | 'border-l' | 'border-l-w' | 'border-r'
  | 'border-r-w' | 'border-t' | 'border-t-w' | 'border-w' | 'border-x' | 'border-x-w' | 'border-y' | 'border-y-w'
  | 'brightness' | 'caret' | 'contrast' | 'decoration' | 'decoration-thickness' | 'delay' | 'divide' | 'divide-w'
  | 'divide-x' | 'divide-x-w' | 'divide-y' | 'divide-y-w' | 'drop-shadow' | 'duration' | 'ease' | 'fill'
  | 'from' | 'grayscale' | 'hue-rotate' | 'indent' | 'invert' | 'leading' | 'line-clamp' | 'mask'
  | 'opacity' | 'origin' | 'outline' | 'outline-offset' | 'outline-w' | 'perspective' | 'perspective-origin' | 'ring'
  | 'ring-color' | 'ring-offset' | 'rotate' | 'rotate-x' | 'rotate-y' | 'rotate-z' | 'rounded' | 'rounded-b'
  | 'rounded-bl' | 'rounded-br' | 'rounded-l' | 'rounded-r' | 'rounded-t' | 'rounded-tl' | 'rounded-tr' | 'saturate'
  | 'scale' | 'scroll-m' | 'scroll-m-b' | 'scroll-m-l' | 'scroll-m-r' | 'scroll-m-t' | 'scroll-p' | 'scroll-p-b'
  | 'scroll-p-l' | 'scroll-p-r' | 'scroll-p-t' | 'sepia' | 'skew-x' | 'skew-y' | 'space-x' | 'space-y'
  | 'stroke' | 'stroke-w' | 'text' | 'text-shadow' | 'text-size' | 'to' | 'tracking' | 'translate-x'
  | 'translate-y' | 'translate-z' | 'via';
type ArbitraryVisualToken = `${ArbitraryVisualProperty}:[${string}]`;
type VisualColorProperty =
  | 'accent' | 'bg' | 'border' | 'border-b' | 'border-l' | 'border-r' | 'border-t' | 'border-x'
  | 'border-y' | 'caret' | 'decoration' | 'divide' | 'divide-x' | 'divide-y' | 'fill' | 'from'
  | 'outline' | 'ring-color' | 'stroke' | 'text' | 'to' | 'via';
type PrimaryVisualColorProperty =
  | 'bg' | 'border' | 'text';
type SecondaryVisualColorProperty =
  | 'accent' | 'border-b' | 'border-l' | 'border-r' | 'border-t' | 'border-x' | 'border-y' | 'caret'
  | 'decoration' | 'divide' | 'divide-x' | 'divide-y' | 'fill' | 'from' | 'outline' | 'ring-color'
  | 'stroke' | 'to' | 'via';
/** Colour tokens: full palette for bg, border, text; named colours for the rest (any family-shade still compiles). */
type VisualColorToken =
  | `${PrimaryVisualColorProperty}:${ColorToken}`
  | `${SecondaryVisualColorProperty}:${NamedColor}`;
type VisualScaleToken =
  | 'align:baseline' | 'align:bottom' | 'align:middle' | 'align:sub' | 'align:super' | 'align:text-bottom' | 'align:text-top' | 'align:top'
  | 'animate:bounce' | 'animate:none' | 'animate:ping' | 'animate:pulse' | 'animate:spin' | 'animation-delay:fast' | 'animation-delay:instant' | 'animation-delay:normal'
  | 'animation-delay:quick' | 'animation-delay:slow' | 'animation-direction:alternate' | 'animation-direction:alternate-reverse' | 'animation-direction:normal' | 'animation-direction:reverse' | 'animation-duration:fast' | 'animation-duration:instant'
  | 'animation-duration:lazy' | 'animation-duration:normal' | 'animation-duration:quick' | 'animation-duration:slow' | 'animation-duration:slower' | 'animation-fill:backwards' | 'animation-fill:both' | 'animation-fill:forwards'
  | 'animation-fill:none' | 'animation-iteration:1' | 'animation-iteration:infinite' | 'animation-play:paused' | 'animation-play:running' | 'antialiased' | 'appearance:auto' | 'appearance:none'
  | 'backdrop-blur:big' | 'backdrop-blur:giant' | 'backdrop-blur:medium' | 'backdrop-blur:none' | 'backdrop-blur:small' | 'backdrop-blur:tiny' | 'backdrop-blur:vast' | 'backdrop-brightness:bright'
  | 'backdrop-brightness:dark' | 'backdrop-brightness:dim' | 'backdrop-brightness:normal' | 'backdrop-brightness:vivid' | 'backdrop-contrast:high' | 'backdrop-contrast:low' | 'backdrop-contrast:max' | 'backdrop-contrast:normal'
  | 'backdrop-contrast:reduced' | 'backdrop-grayscale:full' | 'backdrop-grayscale:none' | 'backdrop-grayscale:partial' | 'backdrop-hue-rotate:0' | 'backdrop-hue-rotate:180' | 'backdrop-hue-rotate:90' | 'backdrop-invert:full'
  | 'backdrop-invert:none' | 'backdrop-invert:partial' | 'backdrop-opacity:0' | 'backdrop-opacity:100' | 'backdrop-opacity:50' | 'backdrop-saturate:high' | 'backdrop-saturate:low' | 'backdrop-saturate:none'
  | 'backdrop-saturate:normal' | 'backdrop-saturate:vivid' | 'backdrop-sepia:full' | 'backdrop-sepia:none' | 'backdrop-sepia:partial' | 'backface:hidden' | 'backface:visible' | 'bg-attachment:fixed'
  | 'bg-attachment:local' | 'bg-attachment:scroll' | 'bg-blend:darken' | 'bg-blend:lighten' | 'bg-blend:multiply' | 'bg-blend:normal' | 'bg-blend:overlay' | 'bg-blend:screen'
  | 'bg-clip:border' | 'bg-clip:content' | 'bg-clip:padding' | 'bg-clip:text' | 'bg-image:gradient-to-b' | 'bg-image:gradient-to-l' | 'bg-image:gradient-to-r' | 'bg-image:gradient-to-t'
  | 'bg-image:none' | 'bg-origin:border' | 'bg-origin:content' | 'bg-origin:padding' | 'bg-pos:bottom' | 'bg-pos:bottom-left' | 'bg-pos:bottom-right' | 'bg-pos:center'
  | 'bg-pos:left' | 'bg-pos:right' | 'bg-pos:top' | 'bg-pos:top-left' | 'bg-pos:top-right' | 'bg-repeat:no-repeat' | 'bg-repeat:repeat' | 'bg-repeat:repeat-x'
  | 'bg-repeat:repeat-y' | 'bg-repeat:round' | 'bg-repeat:space' | 'bg-size:auto' | 'bg-size:contain' | 'bg-size:cover' | 'blur:big' | 'blur:giant'
  | 'blur:medium' | 'blur:none' | 'blur:small' | 'blur:tiny' | 'blur:vast' | 'border-b-w:big' | 'border-b-w:big-2x' | 'border-b-w:big-3x'
  | 'border-b-w:big-4x' | 'border-b-w:giant' | 'border-b-w:giant-2x' | 'border-b-w:giant-3x' | 'border-b-w:giant-4x' | 'border-b-w:large' | 'border-b-w:large-2x' | 'border-b-w:large-3x'
  | 'border-b-w:large-4x' | 'border-b-w:medium' | 'border-b-w:medium-2x' | 'border-b-w:medium-3x' | 'border-b-w:medium-4x' | 'border-b-w:none' | 'border-b-w:regular' | 'border-b-w:small'
  | 'border-b-w:small-2x' | 'border-b-w:small-3x' | 'border-b-w:small-4x' | 'border-b-w:thick' | 'border-b-w:thin' | 'border-b-w:tiny' | 'border-b-w:tiny-2x' | 'border-b-w:vast'
  | 'border-b-w:vast-10x' | 'border-b-w:vast-2x' | 'border-b-w:vast-3x' | 'border-b-w:vast-4x' | 'border-b-w:vast-5x' | 'border-b-w:vast-6x' | 'border-b-w:vast-7x' | 'border-b-w:vast-8x'
  | 'border-b-w:vast-9x' | 'border-l-w:big' | 'border-l-w:big-2x' | 'border-l-w:big-3x' | 'border-l-w:big-4x' | 'border-l-w:giant' | 'border-l-w:giant-2x' | 'border-l-w:giant-3x'
  | 'border-l-w:giant-4x' | 'border-l-w:large' | 'border-l-w:large-2x' | 'border-l-w:large-3x' | 'border-l-w:large-4x' | 'border-l-w:medium' | 'border-l-w:medium-2x' | 'border-l-w:medium-3x'
  | 'border-l-w:medium-4x' | 'border-l-w:none' | 'border-l-w:regular' | 'border-l-w:small' | 'border-l-w:small-2x' | 'border-l-w:small-3x' | 'border-l-w:small-4x' | 'border-l-w:thick'
  | 'border-l-w:thin' | 'border-l-w:tiny' | 'border-l-w:tiny-2x' | 'border-l-w:vast' | 'border-l-w:vast-10x' | 'border-l-w:vast-2x' | 'border-l-w:vast-3x' | 'border-l-w:vast-4x'
  | 'border-l-w:vast-5x' | 'border-l-w:vast-6x' | 'border-l-w:vast-7x' | 'border-l-w:vast-8x' | 'border-l-w:vast-9x' | 'border-r-w:big' | 'border-r-w:big-2x' | 'border-r-w:big-3x'
  | 'border-r-w:big-4x' | 'border-r-w:giant' | 'border-r-w:giant-2x' | 'border-r-w:giant-3x' | 'border-r-w:giant-4x' | 'border-r-w:large' | 'border-r-w:large-2x' | 'border-r-w:large-3x'
  | 'border-r-w:large-4x' | 'border-r-w:medium' | 'border-r-w:medium-2x' | 'border-r-w:medium-3x' | 'border-r-w:medium-4x' | 'border-r-w:none' | 'border-r-w:regular' | 'border-r-w:small'
  | 'border-r-w:small-2x' | 'border-r-w:small-3x' | 'border-r-w:small-4x' | 'border-r-w:thick' | 'border-r-w:thin' | 'border-r-w:tiny' | 'border-r-w:tiny-2x' | 'border-r-w:vast'
  | 'border-r-w:vast-10x' | 'border-r-w:vast-2x' | 'border-r-w:vast-3x' | 'border-r-w:vast-4x' | 'border-r-w:vast-5x' | 'border-r-w:vast-6x' | 'border-r-w:vast-7x' | 'border-r-w:vast-8x'
  | 'border-r-w:vast-9x' | 'border-style:dashed' | 'border-style:dotted' | 'border-style:double' | 'border-style:none' | 'border-style:solid' | 'border-t-w:big' | 'border-t-w:big-2x'
  | 'border-t-w:big-3x' | 'border-t-w:big-4x' | 'border-t-w:giant' | 'border-t-w:giant-2x' | 'border-t-w:giant-3x' | 'border-t-w:giant-4x' | 'border-t-w:large' | 'border-t-w:large-2x'
  | 'border-t-w:large-3x' | 'border-t-w:large-4x' | 'border-t-w:medium' | 'border-t-w:medium-2x' | 'border-t-w:medium-3x' | 'border-t-w:medium-4x' | 'border-t-w:none' | 'border-t-w:regular'
  | 'border-t-w:small' | 'border-t-w:small-2x' | 'border-t-w:small-3x' | 'border-t-w:small-4x' | 'border-t-w:thick' | 'border-t-w:thin' | 'border-t-w:tiny' | 'border-t-w:tiny-2x'
  | 'border-t-w:vast' | 'border-t-w:vast-10x' | 'border-t-w:vast-2x' | 'border-t-w:vast-3x' | 'border-t-w:vast-4x' | 'border-t-w:vast-5x' | 'border-t-w:vast-6x' | 'border-t-w:vast-7x'
  | 'border-t-w:vast-8x' | 'border-t-w:vast-9x' | 'border-w:big' | 'border-w:big-2x' | 'border-w:big-3x' | 'border-w:big-4x' | 'border-w:giant' | 'border-w:giant-2x'
  | 'border-w:giant-3x' | 'border-w:giant-4x' | 'border-w:large' | 'border-w:large-2x' | 'border-w:large-3x' | 'border-w:large-4x' | 'border-w:medium' | 'border-w:medium-2x'
  | 'border-w:medium-3x' | 'border-w:medium-4x' | 'border-w:none' | 'border-w:regular' | 'border-w:small' | 'border-w:small-2x' | 'border-w:small-3x' | 'border-w:small-4x'
  | 'border-w:thick' | 'border-w:thin' | 'border-w:tiny' | 'border-w:tiny-2x' | 'border-w:vast' | 'border-w:vast-10x' | 'border-w:vast-2x' | 'border-w:vast-3x'
  | 'border-w:vast-4x' | 'border-w:vast-5x' | 'border-w:vast-6x' | 'border-w:vast-7x' | 'border-w:vast-8x' | 'border-w:vast-9x' | 'border-x-w:big' | 'border-x-w:big-2x'
  | 'border-x-w:big-3x' | 'border-x-w:big-4x' | 'border-x-w:giant' | 'border-x-w:giant-2x' | 'border-x-w:giant-3x' | 'border-x-w:giant-4x' | 'border-x-w:large' | 'border-x-w:large-2x'
  | 'border-x-w:large-3x' | 'border-x-w:large-4x' | 'border-x-w:medium' | 'border-x-w:medium-2x' | 'border-x-w:medium-3x' | 'border-x-w:medium-4x' | 'border-x-w:none' | 'border-x-w:regular'
  | 'border-x-w:small' | 'border-x-w:small-2x' | 'border-x-w:small-3x' | 'border-x-w:small-4x' | 'border-x-w:thick' | 'border-x-w:thin' | 'border-x-w:tiny' | 'border-x-w:tiny-2x'
  | 'border-x-w:vast' | 'border-x-w:vast-10x' | 'border-x-w:vast-2x' | 'border-x-w:vast-3x' | 'border-x-w:vast-4x' | 'border-x-w:vast-5x' | 'border-x-w:vast-6x' | 'border-x-w:vast-7x'
  | 'border-x-w:vast-8x' | 'border-x-w:vast-9x' | 'border-y-w:big' | 'border-y-w:big-2x' | 'border-y-w:big-3x' | 'border-y-w:big-4x' | 'border-y-w:giant' | 'border-y-w:giant-2x'
  | 'border-y-w:giant-3x' | 'border-y-w:giant-4x' | 'border-y-w:large' | 'border-y-w:large-2x' | 'border-y-w:large-3x' | 'border-y-w:large-4x' | 'border-y-w:medium' | 'border-y-w:medium-2x'
  | 'border-y-w:medium-3x' | 'border-y-w:medium-4x' | 'border-y-w:none' | 'border-y-w:regular' | 'border-y-w:small' | 'border-y-w:small-2x' | 'border-y-w:small-3x' | 'border-y-w:small-4x'
  | 'border-y-w:thick' | 'border-y-w:thin' | 'border-y-w:tiny' | 'border-y-w:tiny-2x' | 'border-y-w:vast' | 'border-y-w:vast-10x' | 'border-y-w:vast-2x' | 'border-y-w:vast-3x'
  | 'border-y-w:vast-4x' | 'border-y-w:vast-5x' | 'border-y-w:vast-6x' | 'border-y-w:vast-7x' | 'border-y-w:vast-8x' | 'border-y-w:vast-9x' | 'break-all' | 'break-keep'
  | 'break-normal' | 'break-words' | 'brightness:bright' | 'brightness:dark' | 'brightness:dim' | 'brightness:normal' | 'brightness:vivid' | 'capitalize'
  | 'color-scheme:dark' | 'color-scheme:light' | 'color-scheme:normal' | 'contain:content' | 'contain:layout' | 'contain:none' | 'contain:paint' | 'contain:size'
  | 'contain:strict' | 'contain:style' | 'content-visibility:auto' | 'content-visibility:hidden' | 'content-visibility:visible' | 'contrast:high' | 'contrast:low' | 'contrast:max'
  | 'contrast:normal' | 'contrast:reduced' | 'cursor:auto' | 'cursor:default' | 'cursor:grab' | 'cursor:grabbing' | 'cursor:move' | 'cursor:not-allowed'
  | 'cursor:pointer' | 'cursor:text' | 'cursor:wait' | 'decoration-dashed' | 'decoration-dotted' | 'decoration-double' | 'decoration-solid' | 'decoration-thickness:auto'
  | 'decoration-thickness:from-font' | 'decoration-wavy' | 'delay:fast' | 'delay:instant' | 'delay:normal' | 'delay:quick' | 'delay:slow' | 'divide-style:dashed'
  | 'divide-style:dotted' | 'divide-style:double' | 'divide-style:none' | 'divide-style:solid' | 'divide-w:big' | 'divide-w:big-2x' | 'divide-w:big-3x' | 'divide-w:big-4x'
  | 'divide-w:giant' | 'divide-w:giant-2x' | 'divide-w:giant-3x' | 'divide-w:giant-4x' | 'divide-w:large' | 'divide-w:large-2x' | 'divide-w:large-3x' | 'divide-w:large-4x'
  | 'divide-w:medium' | 'divide-w:medium-2x' | 'divide-w:medium-3x' | 'divide-w:medium-4x' | 'divide-w:none' | 'divide-w:regular' | 'divide-w:small' | 'divide-w:small-2x'
  | 'divide-w:small-3x' | 'divide-w:small-4x' | 'divide-w:thick' | 'divide-w:thin' | 'divide-w:tiny' | 'divide-w:tiny-2x' | 'divide-w:vast' | 'divide-w:vast-10x'
  | 'divide-w:vast-2x' | 'divide-w:vast-3x' | 'divide-w:vast-4x' | 'divide-w:vast-5x' | 'divide-w:vast-6x' | 'divide-w:vast-7x' | 'divide-w:vast-8x' | 'divide-w:vast-9x'
  | 'divide-x-w:big' | 'divide-x-w:big-2x' | 'divide-x-w:big-3x' | 'divide-x-w:big-4x' | 'divide-x-w:giant' | 'divide-x-w:giant-2x' | 'divide-x-w:giant-3x' | 'divide-x-w:giant-4x'
  | 'divide-x-w:large' | 'divide-x-w:large-2x' | 'divide-x-w:large-3x' | 'divide-x-w:large-4x' | 'divide-x-w:medium' | 'divide-x-w:medium-2x' | 'divide-x-w:medium-3x' | 'divide-x-w:medium-4x'
  | 'divide-x-w:none' | 'divide-x-w:regular' | 'divide-x-w:small' | 'divide-x-w:small-2x' | 'divide-x-w:small-3x' | 'divide-x-w:small-4x' | 'divide-x-w:thick' | 'divide-x-w:thin'
  | 'divide-x-w:tiny' | 'divide-x-w:tiny-2x' | 'divide-x-w:vast' | 'divide-x-w:vast-10x' | 'divide-x-w:vast-2x' | 'divide-x-w:vast-3x' | 'divide-x-w:vast-4x' | 'divide-x-w:vast-5x'
  | 'divide-x-w:vast-6x' | 'divide-x-w:vast-7x' | 'divide-x-w:vast-8x' | 'divide-x-w:vast-9x' | 'divide-x:reverse' | 'divide-y-w:big' | 'divide-y-w:big-2x' | 'divide-y-w:big-3x'
  | 'divide-y-w:big-4x' | 'divide-y-w:giant' | 'divide-y-w:giant-2x' | 'divide-y-w:giant-3x' | 'divide-y-w:giant-4x' | 'divide-y-w:large' | 'divide-y-w:large-2x' | 'divide-y-w:large-3x'
  | 'divide-y-w:large-4x' | 'divide-y-w:medium' | 'divide-y-w:medium-2x' | 'divide-y-w:medium-3x' | 'divide-y-w:medium-4x' | 'divide-y-w:none' | 'divide-y-w:regular' | 'divide-y-w:small'
  | 'divide-y-w:small-2x' | 'divide-y-w:small-3x' | 'divide-y-w:small-4x' | 'divide-y-w:thick' | 'divide-y-w:thin' | 'divide-y-w:tiny' | 'divide-y-w:tiny-2x' | 'divide-y-w:vast'
  | 'divide-y-w:vast-10x' | 'divide-y-w:vast-2x' | 'divide-y-w:vast-3x' | 'divide-y-w:vast-4x' | 'divide-y-w:vast-5x' | 'divide-y-w:vast-6x' | 'divide-y-w:vast-7x' | 'divide-y-w:vast-8x'
  | 'divide-y-w:vast-9x' | 'divide-y:reverse' | 'drop-shadow:big' | 'drop-shadow:giant' | 'drop-shadow:medium' | 'drop-shadow:none' | 'drop-shadow:small' | 'drop-shadow:tiny'
  | 'duration:fast' | 'duration:instant' | 'duration:lazy' | 'duration:normal' | 'duration:quick' | 'duration:slow' | 'duration:slower' | 'ease:in'
  | 'ease:in-out' | 'ease:linear' | 'ease:out' | 'field-sizing:content' | 'field-sizing:fixed' | 'fill:current' | 'fill:none' | 'font:bold'
  | 'font:medium' | 'font:mono' | 'font:normal' | 'font:sans' | 'font:serif' | 'forced-color:auto' | 'forced-color:none' | 'grayscale:full'
  | 'grayscale:none' | 'grayscale:partial' | 'hue-rotate:0' | 'hue-rotate:180' | 'hue-rotate:90' | 'hyphens:auto' | 'hyphens:manual' | 'hyphens:none'
  | 'indent:0' | 'indent:big' | 'indent:big-2x' | 'indent:big-3x' | 'indent:big-4x' | 'indent:giant' | 'indent:giant-2x' | 'indent:giant-3x'
  | 'indent:giant-4x' | 'indent:large' | 'indent:large-2x' | 'indent:large-3x' | 'indent:large-4x' | 'indent:medium' | 'indent:medium-2x' | 'indent:medium-3x'
  | 'indent:medium-4x' | 'indent:none' | 'indent:regular' | 'indent:small' | 'indent:small-2x' | 'indent:small-3x' | 'indent:small-4x' | 'indent:thick'
  | 'indent:thin' | 'indent:tiny' | 'indent:tiny-2x' | 'indent:vast' | 'indent:vast-10x' | 'indent:vast-2x' | 'indent:vast-3x' | 'indent:vast-4x'
  | 'indent:vast-5x' | 'indent:vast-6x' | 'indent:vast-7x' | 'indent:vast-8x' | 'indent:vast-9x' | 'invert:full' | 'invert:none' | 'invert:partial'
  | 'italic' | 'leading:loose' | 'leading:none' | 'leading:normal' | 'leading:relaxed' | 'leading:snug' | 'leading:tight' | 'line-clamp:1'
  | 'line-clamp:2' | 'line-clamp:3' | 'line-clamp:none' | 'line-through' | 'lining-nums' | 'list:decimal' | 'list:disc' | 'list:inside'
  | 'list:none' | 'list:outside' | 'list:square' | 'lowercase' | 'mask:fade-x' | 'mask:fade-y' | 'mask:none' | 'mix-blend:darken'
  | 'mix-blend:lighten' | 'mix-blend:multiply' | 'mix-blend:normal' | 'mix-blend:overlay' | 'mix-blend:screen' | 'no-underline' | 'normal-case' | 'normal-nums'
  | 'not-italic' | 'oldstyle-nums' | 'opacity:0' | 'opacity:100' | 'opacity:25' | 'opacity:50' | 'opacity:75' | 'ordinal'
  | 'origin:bottom' | 'origin:bottom-left' | 'origin:bottom-right' | 'origin:center' | 'origin:left' | 'origin:right' | 'origin:top' | 'origin:top-left'
  | 'origin:top-right' | 'outline-offset:big' | 'outline-offset:big-2x' | 'outline-offset:big-3x' | 'outline-offset:big-4x' | 'outline-offset:giant' | 'outline-offset:giant-2x' | 'outline-offset:giant-3x'
  | 'outline-offset:giant-4x' | 'outline-offset:large' | 'outline-offset:large-2x' | 'outline-offset:large-3x' | 'outline-offset:large-4x' | 'outline-offset:medium' | 'outline-offset:medium-2x' | 'outline-offset:medium-3x'
  | 'outline-offset:medium-4x' | 'outline-offset:none' | 'outline-offset:regular' | 'outline-offset:small' | 'outline-offset:small-2x' | 'outline-offset:small-3x' | 'outline-offset:small-4x' | 'outline-offset:thick'
  | 'outline-offset:thin' | 'outline-offset:tiny' | 'outline-offset:tiny-2x' | 'outline-offset:vast' | 'outline-offset:vast-10x' | 'outline-offset:vast-2x' | 'outline-offset:vast-3x' | 'outline-offset:vast-4x'
  | 'outline-offset:vast-5x' | 'outline-offset:vast-6x' | 'outline-offset:vast-7x' | 'outline-offset:vast-8x' | 'outline-offset:vast-9x' | 'outline-style:dashed' | 'outline-style:dotted' | 'outline-style:double'
  | 'outline-style:none' | 'outline-style:solid' | 'outline-w:big' | 'outline-w:big-2x' | 'outline-w:big-3x' | 'outline-w:big-4x' | 'outline-w:giant' | 'outline-w:giant-2x'
  | 'outline-w:giant-3x' | 'outline-w:giant-4x' | 'outline-w:large' | 'outline-w:large-2x' | 'outline-w:large-3x' | 'outline-w:large-4x' | 'outline-w:medium' | 'outline-w:medium-2x'
  | 'outline-w:medium-3x' | 'outline-w:medium-4x' | 'outline-w:none' | 'outline-w:regular' | 'outline-w:small' | 'outline-w:small-2x' | 'outline-w:small-3x' | 'outline-w:small-4x'
  | 'outline-w:thick' | 'outline-w:thin' | 'outline-w:tiny' | 'outline-w:tiny-2x' | 'outline-w:vast' | 'outline-w:vast-10x' | 'outline-w:vast-2x' | 'outline-w:vast-3x'
  | 'outline-w:vast-4x' | 'outline-w:vast-5x' | 'outline-w:vast-6x' | 'outline-w:vast-7x' | 'outline-w:vast-8x' | 'outline-w:vast-9x' | 'overline' | 'perspective-origin:bottom'
  | 'perspective-origin:bottom-left' | 'perspective-origin:bottom-right' | 'perspective-origin:center' | 'perspective-origin:left' | 'perspective-origin:right' | 'perspective-origin:top' | 'perspective-origin:top-left' | 'perspective-origin:top-right'
  | 'perspective:distant' | 'perspective:dramatic' | 'perspective:far' | 'perspective:midrange' | 'perspective:near' | 'perspective:none' | 'perspective:normal' | 'pointer-events:auto'
  | 'pointer-events:none' | 'proportional-nums' | 'resize:both' | 'resize:none' | 'resize:x' | 'resize:y' | 'ring-offset:0' | 'ring-offset:2'
  | 'ring-offset:4' | 'ring:big' | 'ring:medium' | 'ring:none' | 'ring:regular' | 'ring:small' | 'ring:thin' | 'rotate-x:0'
  | 'rotate-x:180' | 'rotate-x:45' | 'rotate-x:90' | 'rotate-y:0' | 'rotate-y:180' | 'rotate-y:45' | 'rotate-y:90' | 'rotate-z:0'
  | 'rotate-z:180' | 'rotate-z:45' | 'rotate-z:90' | 'rotate:0' | 'rotate:180' | 'rotate:45' | 'rotate:90' | 'rounded-b:big'
  | 'rounded-b:medium' | 'rounded-b:none' | 'rounded-b:round' | 'rounded-b:small' | 'rounded-bl:big' | 'rounded-bl:medium' | 'rounded-bl:none' | 'rounded-bl:round'
  | 'rounded-bl:small' | 'rounded-br:big' | 'rounded-br:medium' | 'rounded-br:none' | 'rounded-br:round' | 'rounded-br:small' | 'rounded-l:big' | 'rounded-l:medium'
  | 'rounded-l:none' | 'rounded-l:round' | 'rounded-l:small' | 'rounded-r:big' | 'rounded-r:medium' | 'rounded-r:none' | 'rounded-r:round' | 'rounded-r:small'
  | 'rounded-t:big' | 'rounded-t:medium' | 'rounded-t:none' | 'rounded-t:round' | 'rounded-t:small' | 'rounded-tl:big' | 'rounded-tl:medium' | 'rounded-tl:none'
  | 'rounded-tl:round' | 'rounded-tl:small' | 'rounded-tr:big' | 'rounded-tr:medium' | 'rounded-tr:none' | 'rounded-tr:round' | 'rounded-tr:small' | 'rounded:big'
  | 'rounded:medium' | 'rounded:none' | 'rounded:round' | 'rounded:small' | 'saturate:high' | 'saturate:low' | 'saturate:none' | 'saturate:normal'
  | 'saturate:vivid' | 'scale:0' | 'scale:100' | 'scale:110' | 'scale:125' | 'scale:150' | 'scale:50' | 'scale:75'
  | 'scroll-behavior:auto' | 'scroll-behavior:smooth' | 'scroll-m-b:big' | 'scroll-m-b:big-2x' | 'scroll-m-b:big-3x' | 'scroll-m-b:big-4x' | 'scroll-m-b:giant' | 'scroll-m-b:giant-2x'
  | 'scroll-m-b:giant-3x' | 'scroll-m-b:giant-4x' | 'scroll-m-b:large' | 'scroll-m-b:large-2x' | 'scroll-m-b:large-3x' | 'scroll-m-b:large-4x' | 'scroll-m-b:medium' | 'scroll-m-b:medium-2x'
  | 'scroll-m-b:medium-3x' | 'scroll-m-b:medium-4x' | 'scroll-m-b:none' | 'scroll-m-b:regular' | 'scroll-m-b:small' | 'scroll-m-b:small-2x' | 'scroll-m-b:small-3x' | 'scroll-m-b:small-4x'
  | 'scroll-m-b:thick' | 'scroll-m-b:thin' | 'scroll-m-b:tiny' | 'scroll-m-b:tiny-2x' | 'scroll-m-b:vast' | 'scroll-m-b:vast-10x' | 'scroll-m-b:vast-2x' | 'scroll-m-b:vast-3x'
  | 'scroll-m-b:vast-4x' | 'scroll-m-b:vast-5x' | 'scroll-m-b:vast-6x' | 'scroll-m-b:vast-7x' | 'scroll-m-b:vast-8x' | 'scroll-m-b:vast-9x' | 'scroll-m-l:big' | 'scroll-m-l:big-2x'
  | 'scroll-m-l:big-3x' | 'scroll-m-l:big-4x' | 'scroll-m-l:giant' | 'scroll-m-l:giant-2x' | 'scroll-m-l:giant-3x' | 'scroll-m-l:giant-4x' | 'scroll-m-l:large' | 'scroll-m-l:large-2x'
  | 'scroll-m-l:large-3x' | 'scroll-m-l:large-4x' | 'scroll-m-l:medium' | 'scroll-m-l:medium-2x' | 'scroll-m-l:medium-3x' | 'scroll-m-l:medium-4x' | 'scroll-m-l:none' | 'scroll-m-l:regular'
  | 'scroll-m-l:small' | 'scroll-m-l:small-2x' | 'scroll-m-l:small-3x' | 'scroll-m-l:small-4x' | 'scroll-m-l:thick' | 'scroll-m-l:thin' | 'scroll-m-l:tiny' | 'scroll-m-l:tiny-2x'
  | 'scroll-m-l:vast' | 'scroll-m-l:vast-10x' | 'scroll-m-l:vast-2x' | 'scroll-m-l:vast-3x' | 'scroll-m-l:vast-4x' | 'scroll-m-l:vast-5x' | 'scroll-m-l:vast-6x' | 'scroll-m-l:vast-7x'
  | 'scroll-m-l:vast-8x' | 'scroll-m-l:vast-9x' | 'scroll-m-r:big' | 'scroll-m-r:big-2x' | 'scroll-m-r:big-3x' | 'scroll-m-r:big-4x' | 'scroll-m-r:giant' | 'scroll-m-r:giant-2x'
  | 'scroll-m-r:giant-3x' | 'scroll-m-r:giant-4x' | 'scroll-m-r:large' | 'scroll-m-r:large-2x' | 'scroll-m-r:large-3x' | 'scroll-m-r:large-4x' | 'scroll-m-r:medium' | 'scroll-m-r:medium-2x'
  | 'scroll-m-r:medium-3x' | 'scroll-m-r:medium-4x' | 'scroll-m-r:none' | 'scroll-m-r:regular' | 'scroll-m-r:small' | 'scroll-m-r:small-2x' | 'scroll-m-r:small-3x' | 'scroll-m-r:small-4x'
  | 'scroll-m-r:thick' | 'scroll-m-r:thin' | 'scroll-m-r:tiny' | 'scroll-m-r:tiny-2x' | 'scroll-m-r:vast' | 'scroll-m-r:vast-10x' | 'scroll-m-r:vast-2x' | 'scroll-m-r:vast-3x'
  | 'scroll-m-r:vast-4x' | 'scroll-m-r:vast-5x' | 'scroll-m-r:vast-6x' | 'scroll-m-r:vast-7x' | 'scroll-m-r:vast-8x' | 'scroll-m-r:vast-9x' | 'scroll-m-t:big' | 'scroll-m-t:big-2x'
  | 'scroll-m-t:big-3x' | 'scroll-m-t:big-4x' | 'scroll-m-t:giant' | 'scroll-m-t:giant-2x' | 'scroll-m-t:giant-3x' | 'scroll-m-t:giant-4x' | 'scroll-m-t:large' | 'scroll-m-t:large-2x'
  | 'scroll-m-t:large-3x' | 'scroll-m-t:large-4x' | 'scroll-m-t:medium' | 'scroll-m-t:medium-2x' | 'scroll-m-t:medium-3x' | 'scroll-m-t:medium-4x' | 'scroll-m-t:none' | 'scroll-m-t:regular'
  | 'scroll-m-t:small' | 'scroll-m-t:small-2x' | 'scroll-m-t:small-3x' | 'scroll-m-t:small-4x' | 'scroll-m-t:thick' | 'scroll-m-t:thin' | 'scroll-m-t:tiny' | 'scroll-m-t:tiny-2x'
  | 'scroll-m-t:vast' | 'scroll-m-t:vast-10x' | 'scroll-m-t:vast-2x' | 'scroll-m-t:vast-3x' | 'scroll-m-t:vast-4x' | 'scroll-m-t:vast-5x' | 'scroll-m-t:vast-6x' | 'scroll-m-t:vast-7x'
  | 'scroll-m-t:vast-8x' | 'scroll-m-t:vast-9x' | 'scroll-m:big' | 'scroll-m:big-2x' | 'scroll-m:big-3x' | 'scroll-m:big-4x' | 'scroll-m:giant' | 'scroll-m:giant-2x'
  | 'scroll-m:giant-3x' | 'scroll-m:giant-4x' | 'scroll-m:large' | 'scroll-m:large-2x' | 'scroll-m:large-3x' | 'scroll-m:large-4x' | 'scroll-m:medium' | 'scroll-m:medium-2x'
  | 'scroll-m:medium-3x' | 'scroll-m:medium-4x' | 'scroll-m:none' | 'scroll-m:regular' | 'scroll-m:small' | 'scroll-m:small-2x' | 'scroll-m:small-3x' | 'scroll-m:small-4x'
  | 'scroll-m:thick' | 'scroll-m:thin' | 'scroll-m:tiny' | 'scroll-m:tiny-2x' | 'scroll-m:vast' | 'scroll-m:vast-10x' | 'scroll-m:vast-2x' | 'scroll-m:vast-3x'
  | 'scroll-m:vast-4x' | 'scroll-m:vast-5x' | 'scroll-m:vast-6x' | 'scroll-m:vast-7x' | 'scroll-m:vast-8x' | 'scroll-m:vast-9x' | 'scroll-p-b:big' | 'scroll-p-b:big-2x'
  | 'scroll-p-b:big-3x' | 'scroll-p-b:big-4x' | 'scroll-p-b:giant' | 'scroll-p-b:giant-2x' | 'scroll-p-b:giant-3x' | 'scroll-p-b:giant-4x' | 'scroll-p-b:large' | 'scroll-p-b:large-2x'
  | 'scroll-p-b:large-3x' | 'scroll-p-b:large-4x' | 'scroll-p-b:medium' | 'scroll-p-b:medium-2x' | 'scroll-p-b:medium-3x' | 'scroll-p-b:medium-4x' | 'scroll-p-b:none' | 'scroll-p-b:regular'
  | 'scroll-p-b:small' | 'scroll-p-b:small-2x' | 'scroll-p-b:small-3x' | 'scroll-p-b:small-4x' | 'scroll-p-b:thick' | 'scroll-p-b:thin' | 'scroll-p-b:tiny' | 'scroll-p-b:tiny-2x'
  | 'scroll-p-b:vast' | 'scroll-p-b:vast-10x' | 'scroll-p-b:vast-2x' | 'scroll-p-b:vast-3x' | 'scroll-p-b:vast-4x' | 'scroll-p-b:vast-5x' | 'scroll-p-b:vast-6x' | 'scroll-p-b:vast-7x'
  | 'scroll-p-b:vast-8x' | 'scroll-p-b:vast-9x' | 'scroll-p-l:big' | 'scroll-p-l:big-2x' | 'scroll-p-l:big-3x' | 'scroll-p-l:big-4x' | 'scroll-p-l:giant' | 'scroll-p-l:giant-2x'
  | 'scroll-p-l:giant-3x' | 'scroll-p-l:giant-4x' | 'scroll-p-l:large' | 'scroll-p-l:large-2x' | 'scroll-p-l:large-3x' | 'scroll-p-l:large-4x' | 'scroll-p-l:medium' | 'scroll-p-l:medium-2x'
  | 'scroll-p-l:medium-3x' | 'scroll-p-l:medium-4x' | 'scroll-p-l:none' | 'scroll-p-l:regular' | 'scroll-p-l:small' | 'scroll-p-l:small-2x' | 'scroll-p-l:small-3x' | 'scroll-p-l:small-4x'
  | 'scroll-p-l:thick' | 'scroll-p-l:thin' | 'scroll-p-l:tiny' | 'scroll-p-l:tiny-2x' | 'scroll-p-l:vast' | 'scroll-p-l:vast-10x' | 'scroll-p-l:vast-2x' | 'scroll-p-l:vast-3x'
  | 'scroll-p-l:vast-4x' | 'scroll-p-l:vast-5x' | 'scroll-p-l:vast-6x' | 'scroll-p-l:vast-7x' | 'scroll-p-l:vast-8x' | 'scroll-p-l:vast-9x' | 'scroll-p-r:big' | 'scroll-p-r:big-2x'
  | 'scroll-p-r:big-3x' | 'scroll-p-r:big-4x' | 'scroll-p-r:giant' | 'scroll-p-r:giant-2x' | 'scroll-p-r:giant-3x' | 'scroll-p-r:giant-4x' | 'scroll-p-r:large' | 'scroll-p-r:large-2x'
  | 'scroll-p-r:large-3x' | 'scroll-p-r:large-4x' | 'scroll-p-r:medium' | 'scroll-p-r:medium-2x' | 'scroll-p-r:medium-3x' | 'scroll-p-r:medium-4x' | 'scroll-p-r:none' | 'scroll-p-r:regular'
  | 'scroll-p-r:small' | 'scroll-p-r:small-2x' | 'scroll-p-r:small-3x' | 'scroll-p-r:small-4x' | 'scroll-p-r:thick' | 'scroll-p-r:thin' | 'scroll-p-r:tiny' | 'scroll-p-r:tiny-2x'
  | 'scroll-p-r:vast' | 'scroll-p-r:vast-10x' | 'scroll-p-r:vast-2x' | 'scroll-p-r:vast-3x' | 'scroll-p-r:vast-4x' | 'scroll-p-r:vast-5x' | 'scroll-p-r:vast-6x' | 'scroll-p-r:vast-7x'
  | 'scroll-p-r:vast-8x' | 'scroll-p-r:vast-9x' | 'scroll-p-t:big' | 'scroll-p-t:big-2x' | 'scroll-p-t:big-3x' | 'scroll-p-t:big-4x' | 'scroll-p-t:giant' | 'scroll-p-t:giant-2x'
  | 'scroll-p-t:giant-3x' | 'scroll-p-t:giant-4x' | 'scroll-p-t:large' | 'scroll-p-t:large-2x' | 'scroll-p-t:large-3x' | 'scroll-p-t:large-4x' | 'scroll-p-t:medium' | 'scroll-p-t:medium-2x'
  | 'scroll-p-t:medium-3x' | 'scroll-p-t:medium-4x' | 'scroll-p-t:none' | 'scroll-p-t:regular' | 'scroll-p-t:small' | 'scroll-p-t:small-2x' | 'scroll-p-t:small-3x' | 'scroll-p-t:small-4x'
  | 'scroll-p-t:thick' | 'scroll-p-t:thin' | 'scroll-p-t:tiny' | 'scroll-p-t:tiny-2x' | 'scroll-p-t:vast' | 'scroll-p-t:vast-10x' | 'scroll-p-t:vast-2x' | 'scroll-p-t:vast-3x'
  | 'scroll-p-t:vast-4x' | 'scroll-p-t:vast-5x' | 'scroll-p-t:vast-6x' | 'scroll-p-t:vast-7x' | 'scroll-p-t:vast-8x' | 'scroll-p-t:vast-9x' | 'scroll-p:big' | 'scroll-p:big-2x'
  | 'scroll-p:big-3x' | 'scroll-p:big-4x' | 'scroll-p:giant' | 'scroll-p:giant-2x' | 'scroll-p:giant-3x' | 'scroll-p:giant-4x' | 'scroll-p:large' | 'scroll-p:large-2x'
  | 'scroll-p:large-3x' | 'scroll-p:large-4x' | 'scroll-p:medium' | 'scroll-p:medium-2x' | 'scroll-p:medium-3x' | 'scroll-p:medium-4x' | 'scroll-p:none' | 'scroll-p:regular'
  | 'scroll-p:small' | 'scroll-p:small-2x' | 'scroll-p:small-3x' | 'scroll-p:small-4x' | 'scroll-p:thick' | 'scroll-p:thin' | 'scroll-p:tiny' | 'scroll-p:tiny-2x'
  | 'scroll-p:vast' | 'scroll-p:vast-10x' | 'scroll-p:vast-2x' | 'scroll-p:vast-3x' | 'scroll-p:vast-4x' | 'scroll-p:vast-5x' | 'scroll-p:vast-6x' | 'scroll-p:vast-7x'
  | 'scroll-p:vast-8x' | 'scroll-p:vast-9x' | 'select:all' | 'select:auto' | 'select:none' | 'select:text' | 'sepia:full' | 'sepia:none'
  | 'sepia:partial' | 'shadow:big' | 'shadow:giant' | 'shadow:medium' | 'shadow:none' | 'shadow:small' | 'skew-x:0' | 'skew-x:12'
  | 'skew-x:3' | 'skew-x:6' | 'skew-y:0' | 'skew-y:12' | 'skew-y:3' | 'skew-y:6' | 'slashed-zero' | 'snap-align:center'
  | 'snap-align:end' | 'snap-align:none' | 'snap-align:start' | 'snap-stop:always' | 'snap-stop:normal' | 'snap-type:both' | 'snap-type:none' | 'snap-type:x'
  | 'snap-type:x-proximity' | 'snap-type:y' | 'snap-type:y-proximity' | 'space-x:big' | 'space-x:giant' | 'space-x:large' | 'space-x:medium' | 'space-x:none'
  | 'space-x:small' | 'space-x:tiny' | 'space-y:big' | 'space-y:giant' | 'space-y:large' | 'space-y:medium' | 'space-y:none' | 'space-y:small'
  | 'space-y:tiny' | 'stroke-w:0' | 'stroke-w:1' | 'stroke-w:2' | 'stroke:current' | 'stroke:none' | 'subpixel-antialiased' | 'tabular-nums'
  | 'text-balance' | 'text-clip' | 'text-ellipsis' | 'text-nowrap' | 'text-pretty' | 'text-shadow:big' | 'text-shadow:medium' | 'text-shadow:none'
  | 'text-shadow:small' | 'text-size:base' | 'text-size:big' | 'text-size:giant' | 'text-size:giga' | 'text-size:grand' | 'text-size:hero' | 'text-size:huge'
  | 'text-size:large' | 'text-size:mega' | 'text-size:mini' | 'text-size:mount' | 'text-size:small' | 'text-size:tera' | 'text-wrap' | 'text:center'
  | 'text:justify' | 'text:left' | 'text:right' | 'touch:auto' | 'touch:manipulation' | 'touch:none' | 'touch:pan-left' | 'touch:pan-right'
  | 'touch:pan-x' | 'touch:pan-y' | 'touch:pinch-zoom' | 'tracking:normal' | 'tracking:tight' | 'tracking:tighter' | 'tracking:wide' | 'tracking:wider'
  | 'tracking:widest' | 'transform-style:flat' | 'transform-style:preserve-3d' | 'transition:all' | 'transition:colors' | 'transition:none' | 'transition:opacity' | 'transition:shadow'
  | 'transition:transform' | 'translate-x:-1/2' | 'translate-x:-full' | 'translate-x:0' | 'translate-x:1/2' | 'translate-x:big' | 'translate-x:big-2x' | 'translate-x:big-3x'
  | 'translate-x:big-4x' | 'translate-x:full' | 'translate-x:giant' | 'translate-x:giant-2x' | 'translate-x:giant-3x' | 'translate-x:giant-4x' | 'translate-x:large' | 'translate-x:large-2x'
  | 'translate-x:large-3x' | 'translate-x:large-4x' | 'translate-x:medium' | 'translate-x:medium-2x' | 'translate-x:medium-3x' | 'translate-x:medium-4x' | 'translate-x:none' | 'translate-x:regular'
  | 'translate-x:small' | 'translate-x:small-2x' | 'translate-x:small-3x' | 'translate-x:small-4x' | 'translate-x:thick' | 'translate-x:thin' | 'translate-x:tiny' | 'translate-x:tiny-2x'
  | 'translate-x:vast' | 'translate-x:vast-10x' | 'translate-x:vast-2x' | 'translate-x:vast-3x' | 'translate-x:vast-4x' | 'translate-x:vast-5x' | 'translate-x:vast-6x' | 'translate-x:vast-7x'
  | 'translate-x:vast-8x' | 'translate-x:vast-9x' | 'translate-y:-1/2' | 'translate-y:-full' | 'translate-y:0' | 'translate-y:1/2' | 'translate-y:big' | 'translate-y:big-2x'
  | 'translate-y:big-3x' | 'translate-y:big-4x' | 'translate-y:full' | 'translate-y:giant' | 'translate-y:giant-2x' | 'translate-y:giant-3x' | 'translate-y:giant-4x' | 'translate-y:large'
  | 'translate-y:large-2x' | 'translate-y:large-3x' | 'translate-y:large-4x' | 'translate-y:medium' | 'translate-y:medium-2x' | 'translate-y:medium-3x' | 'translate-y:medium-4x' | 'translate-y:none'
  | 'translate-y:regular' | 'translate-y:small' | 'translate-y:small-2x' | 'translate-y:small-3x' | 'translate-y:small-4x' | 'translate-y:thick' | 'translate-y:thin' | 'translate-y:tiny'
  | 'translate-y:tiny-2x' | 'translate-y:vast' | 'translate-y:vast-10x' | 'translate-y:vast-2x' | 'translate-y:vast-3x' | 'translate-y:vast-4x' | 'translate-y:vast-5x' | 'translate-y:vast-6x'
  | 'translate-y:vast-7x' | 'translate-y:vast-8x' | 'translate-y:vast-9x' | 'translate-z:-1/2' | 'translate-z:-full' | 'translate-z:0' | 'translate-z:1/2' | 'translate-z:big'
  | 'translate-z:big-2x' | 'translate-z:big-3x' | 'translate-z:big-4x' | 'translate-z:far' | 'translate-z:full' | 'translate-z:giant' | 'translate-z:giant-2x' | 'translate-z:giant-3x'
  | 'translate-z:giant-4x' | 'translate-z:large' | 'translate-z:large-2x' | 'translate-z:large-3x' | 'translate-z:large-4x' | 'translate-z:medium' | 'translate-z:medium-2x' | 'translate-z:medium-3x'
  | 'translate-z:medium-4x' | 'translate-z:near' | 'translate-z:none' | 'translate-z:regular' | 'translate-z:small' | 'translate-z:small-2x' | 'translate-z:small-3x' | 'translate-z:small-4x'
  | 'translate-z:thick' | 'translate-z:thin' | 'translate-z:tiny' | 'translate-z:tiny-2x' | 'translate-z:vast' | 'translate-z:vast-10x' | 'translate-z:vast-2x' | 'translate-z:vast-3x'
  | 'translate-z:vast-4x' | 'translate-z:vast-5x' | 'translate-z:vast-6x' | 'translate-z:vast-7x' | 'translate-z:vast-8x' | 'translate-z:vast-9x' | 'truncate' | 'underline'
  | 'uppercase' | 'whitespace:break-spaces' | 'whitespace:normal' | 'whitespace:nowrap' | 'whitespace:pre' | 'whitespace:pre-line' | 'whitespace:pre-wrap' | 'will-change:auto'
  | 'will-change:contents' | 'will-change:opacity' | 'will-change:scroll' | 'will-change:transform' | 'writing-mode:horizontal-tb' | 'writing-mode:sideways-lr' | 'writing-mode:sideways-rl' | 'writing-mode:vertical-lr'
  | 'writing-mode:vertical-rl';
type KnownVisualToken = VisualScaleToken | VisualColorToken | ArbitraryVisualToken;

// ----------------------------------------------------------------------
// Attribute prop types (accept multi-token strings, autocomplete known tokens)
// ----------------------------------------------------------------------
type AnyString = string & {};
// NOTE: the prop types use the single `ArbitraryToken` template rather than the
// per-property Arbitrary*Token unions: TypeScript cross-multiplies template
// members when it contextually types ``bg:white ${props.visual ?? ''}``, and
// 100+ template members would trip "union type too complex" (TS2590).
type LayoutAttr = LayoutScaleToken | LayoutColorToken | ArbitraryToken | AnyString;
type SpaceAttr = SpaceScaleToken | SpaceColorToken | ArbitraryToken | AnyString;
type VisualAttr = VisualScaleToken | VisualColorToken | ArbitraryToken | AnyString;
type Variant = `${VariantName}:`;

// Legacy aliases kept for older consumers of this file
type LayoutValue = LayoutAttr;
type SpaceValue = SpaceAttr;
type VisualValue = VisualAttr;

interface SenangAttributes {
  /** Structure & position: display, flex/grid, alignment, position, z-index. Space-separated tokens, e.g. layout="flex col center". */
  layout?: LayoutAttr;
  /** Sizing & spacing: padding, margin, gap, width, height. Space-separated tokens, e.g. space="p:big m-t:small g:medium". */
  space?: SpaceAttr;
  /** Colors & appearance: background, text, borders, shadows, typography, effects. Space-separated tokens, e.g. visual="bg:primary text:white rounded:big hover:bg:blue-500". */
  visual?: VisualAttr;
  /** Peer-interaction trigger id. Elements with listens="<id>" react to this element's state. */
  interact?: string;
  /** Peer-interaction listener id. Matches an interact="<id>" trigger. */
  listens?: string;
}

// React JSX attribute extensions
declare module 'react' {
  interface HTMLAttributes<T> extends SenangAttributes {}
  interface SVGAttributes<T> extends SenangAttributes {}
}

// Vue attribute extensions
declare module 'vue' {
  interface HTMLAttributes extends SenangAttributes {}
}
declare module '@vue/runtime-dom' {
  interface HTMLAttributes extends SenangAttributes {}
}

// Svelte attribute extensions
declare namespace svelteHTML {
  interface HTMLAttributes<T> extends SenangAttributes {}
}

// Solid attribute extensions
declare module 'solid-js' {
  namespace JSX {
    interface HTMLAttributes<T> extends SenangAttributes {}
  }
}

// Preact attribute extensions
declare module 'preact' {
  namespace JSX {
    interface HTMLAttributes<RefType extends EventTarget = EventTarget> extends SenangAttributes {}
  }
}

// Astro attribute extensions
declare namespace astroHTML.JSX {
  interface HTMLAttributes extends SenangAttributes {}
}

export {};

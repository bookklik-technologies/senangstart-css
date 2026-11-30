/* SenangStart CSS - Tailwind Converter v0.5.0 | MIT License */
(() => {
  // src/converter/base.js
  var spacingScale = {
    0: "none",
    // 0px → none
    px: "thin",
    // 1px → thin
    0.5: "regular",
    // 2px → regular
    1: "tiny",
    // 4px → tiny
    1.5: "tiny-2x",
    // 6px → tiny-2x
    2: "small",
    // 8px → small
    2.5: "small-2x",
    // 10px → small-2x
    3: "small-3x",
    // 12px → small-3x
    3.5: "small-4x",
    // 14px → small-4x
    4: "medium",
    // 16px → medium
    5: "medium-2x",
    // 20px → medium-2x
    6: "medium-3x",
    // 24px → medium-3x
    7: "medium-4x",
    // 28px → medium-4x
    8: "large",
    // 32px → large
    9: "large-2x",
    // 36px → large-2x
    10: "large-3x",
    // 40px → large-3x
    11: "large-4x",
    // 44px → large-4x
    12: "big",
    // 48px → big
    14: "big-2x",
    // 56px → big-2x
    16: "big-3x",
    // 64px → big-3x
    20: "big-4x",
    // 80px → big-4x
    24: "giant",
    // 96px → giant
    28: "giant-2x",
    // 112px → giant-2x
    32: "giant-3x",
    // 128px → giant-3x
    36: "giant-4x",
    // 144px → giant-4x
    40: "vast",
    // 160px → vast
    44: "vast-2x",
    // 176px → vast-2x
    48: "vast-3x",
    // 192px → vast-3x
    52: "vast-4x",
    // 208px → vast-4x
    56: "vast-5x",
    // 224px → vast-5x
    60: "vast-6x",
    // 240px → vast-6x
    64: "vast-7x",
    // 256px → vast-7x
    72: "vast-8x",
    // 288px → vast-8x
    80: "vast-9x",
    // 320px → vast-9x
    96: "vast-10x",
    // 384px → vast-10x
    full: "[100%]",
    screen: "[100vw]",
    auto: "auto"
  };
  var radiusScale = {
    none: "none",
    // 0px → none
    xs: "[0.125rem]",
    sm: "small",
    // 4px → small
    "": "small",
    // 4px → small (Tailwind DEFAULT)
    md: "small",
    // 6px → small (closest to 4px)
    lg: "medium",
    // 8px → medium
    xl: "medium",
    // 12px → medium (closest to 8px)
    "2xl": "big",
    // 16px → big
    "3xl": "big",
    // 24px → big (closest to 16px)
    "4xl": "[2rem]",
    full: "round"
    // 9999px → round
  };
  var exactRadiusOverrides = { "": "tw-DEFAULT", xs: "tw-sm", sm: "tw-DEFAULT", "4xl": "[2rem]" };
  var logicalCorners = {
    s: ["start-start", "end-start"],
    e: ["start-end", "end-end"],
    ss: ["start-start"],
    se: ["start-end"],
    es: ["end-start"],
    ee: ["end-end"]
  };
  function convertRadius(base, exact) {
    const m = /^rounded(?:-(tl|tr|bl|br|t|b|l|r|ss|se|es|ee|s|e))?(?:-(none|xs|sm|md|lg|xl|2xl|3xl|4xl|full|\[.+\]))?$/.exec(base);
    if (!m) return null;
    const [, side, size = ""] = m;
    if (size.startsWith("[") && (/^\[[a-z-]+:/i.test(size) || size.includes("\\") || /--[\w-]*_/.test(size))) return null;
    const token = size.startsWith("[") ? size : exact ? exactRadiusOverrides[size] ?? `tw-${size}` : radiusScale[size];
    if (logicalCorners[side]) {
      const css = token.startsWith("[") ? token.slice(1, -1) : `var(--r-${token})`;
      return { cat: "visual", val: logicalCorners[side].map((c) => `[border-${c}-radius:${css}]`).join(" ") };
    }
    return { cat: "visual", val: `${side ? `rounded-${side}` : "rounded"}:${token}` };
  }
  var shadowScale = {
    none: "none",
    // none → none
    sm: "small",
    // small shadow → small
    "": "small",
    // DEFAULT shadow → small
    md: "medium",
    // medium shadow → medium
    lg: "big",
    // large shadow → big
    xl: "giant",
    // xl shadow → giant
    "2xl": "giant",
    // 2xl shadow → giant
    inner: "none"
    // inner shadow not directly supported
  };
  var fontSizeScale = {
    xs: "mini",
    // 0.75rem → mini
    sm: "small",
    // 0.875rem → small
    base: "base",
    // 1rem → base
    lg: "large",
    // 1.125rem → large
    xl: "big",
    // 1.25rem → big
    "2xl": "huge",
    // 1.5rem → huge
    "3xl": "grand",
    // 1.875rem → grand
    "4xl": "giant",
    // 2.25rem → giant
    "5xl": "mount",
    // 3rem → mount
    "6xl": "mega",
    // 3.75rem → mega
    "7xl": "giga",
    // 4.5rem → giga
    "8xl": "tera",
    // 6rem → tera
    "9xl": "hero"
    // 8rem → hero
  };
  var lineHeightScale = {
    none: "none",
    // line-height: 1
    tight: "tight",
    // line-height: 1.25
    snug: "snug",
    // line-height: 1.375
    normal: "normal",
    // line-height: 1.5
    relaxed: "relaxed",
    // line-height: 1.625
    loose: "loose"
    // line-height: 2
  };
  var letterSpacingScale = {
    tighter: "tighter",
    // letter-spacing: -0.05em
    tight: "tight",
    // letter-spacing: -0.025em
    normal: "normal",
    // letter-spacing: 0
    wide: "wide",
    // letter-spacing: 0.025em
    wider: "wider",
    // letter-spacing: 0.05em
    widest: "widest"
    // letter-spacing: 0.1em
  };
  var zIndexScale = {
    0: "base",
    // z-index: 0
    10: "low",
    // z-index: 10
    20: "low",
    // z-index: 20
    30: "low",
    // z-index: 30
    40: "low",
    // z-index: 40
    50: "mid",
    // z-index: 50
    60: "high",
    // z-index: 60
    70: "high",
    // z-index: 70
    80: "high",
    // z-index: 80
    90: "high",
    // z-index: 90
    100: "high",
    // z-index: 100
    auto: "auto"
    // z-index: auto
  };
  var fractionScale = {
    "1/2": "half",
    // 50%
    "1/3": "third",
    // 33.33%
    "2/3": "third-2x",
    // 66.67%
    "1/4": "quarter",
    // 25%
    "2/4": "half",
    // 50% (alias)
    "3/4": "quarter-3x",
    // 75%
    "full": "full"
    // 100%
  };
  var layoutMappings = {
    container: "container",
    flex: "flex",
    "inline-flex": "inline-flex",
    grid: "grid",
    "inline-grid": "inline-grid",
    block: "block",
    "inline-block": "inline",
    hidden: "hidden",
    "flex-row": "row",
    "flex-col": "col",
    "flex-row-reverse": "row-reverse",
    "flex-col-reverse": "col-reverse",
    "flex-wrap": "wrap",
    "flex-nowrap": "nowrap",
    "flex-wrap-reverse": "wrap-reverse",
    "flex-grow": "grow",
    "flex-grow-0": "grow-0",
    grow: "grow",
    "grow-0": "grow-0",
    "flex-shrink": "shrink",
    "flex-shrink-0": "shrink-0",
    shrink: "shrink",
    "shrink-0": "shrink-0",
    "flex-1": "flex:1",
    "flex-auto": "flex:auto",
    "flex-initial": "flex:initial",
    "flex-none": "flex:none",
    "justify-start": "justify:start",
    "justify-end": "justify:end",
    "justify-center": "justify:center",
    "justify-between": "justify:between",
    "justify-around": "justify:around",
    "justify-evenly": "justify:evenly",
    "items-start": "items:start",
    "items-end": "items:end",
    "items-center": "items:center",
    "items-baseline": "items:baseline",
    "items-stretch": "items:stretch",
    "self-auto": "self:auto",
    "self-start": "self:start",
    "self-end": "self:end",
    "self-center": "self:center",
    "self-stretch": "self:stretch",
    relative: "relative",
    absolute: "absolute",
    fixed: "fixed",
    sticky: "sticky",
    static: "static",
    "overflow-auto": "overflow:auto",
    "overflow-hidden": "overflow:hidden",
    "overflow-visible": "overflow:visible",
    "overflow-scroll": "overflow:scroll",
    "object-contain": "object:contain",
    "object-cover": "object:cover",
    "object-fill": "object:fill",
    "object-none": "object:none",
    "object-scale-down": "object:scale-down"
  };
  var visualKeywords = {
    // Font style
    italic: "italic",
    "not-italic": "not-italic",
    // Font smoothing
    antialiased: "antialiased",
    "subpixel-antialiased": "subpixel-antialiased",
    // Text transform
    uppercase: "uppercase",
    lowercase: "lowercase",
    capitalize: "capitalize",
    "normal-case": "normal-case",
    // Text decoration
    underline: "underline",
    overline: "overline",
    "line-through": "line-through",
    "no-underline": "no-underline",
    // Text decoration style
    "decoration-solid": "decoration-solid",
    "decoration-double": "decoration-double",
    "decoration-dotted": "decoration-dotted",
    "decoration-dashed": "decoration-dashed",
    "decoration-wavy": "decoration-wavy",
    // Text overflow
    truncate: "truncate",
    "text-ellipsis": "text-ellipsis",
    "text-clip": "text-clip",
    // Text wrap
    "text-wrap": "text-wrap",
    "text-nowrap": "text-nowrap",
    "text-balance": "text-balance",
    "text-pretty": "text-pretty",
    // Whitespace
    "whitespace-normal": "whitespace-normal",
    "whitespace-nowrap": "whitespace-nowrap",
    "whitespace-pre": "whitespace-pre",
    "whitespace-pre-line": "whitespace-pre-line",
    "whitespace-pre-wrap": "whitespace-pre-wrap",
    "whitespace-break-spaces": "whitespace-break-spaces",
    // Word break
    "break-normal": "break-normal",
    "break-words": "break-words",
    "break-all": "break-all",
    "break-keep": "break-keep",
    // Hyphens
    "hyphens-none": "hyphens-none",
    "hyphens-manual": "hyphens-manual",
    "hyphens-auto": "hyphens-auto",
    // List style
    "list-none": "list:none",
    "list-disc": "list:disc",
    "list-decimal": "list:decimal",
    "list-inside": "list:inside",
    "list-outside": "list:outside",
    // Cursor
    "cursor-auto": "cursor:auto",
    "cursor-default": "cursor:default",
    "cursor-pointer": "cursor:pointer",
    "cursor-wait": "cursor:wait",
    "cursor-text": "cursor:text",
    "cursor-move": "cursor:move",
    "cursor-not-allowed": "cursor:not-allowed",
    "cursor-grab": "cursor:grab",
    "cursor-grabbing": "cursor:grabbing",
    // User select
    "select-none": "select:none",
    "select-text": "select:text",
    "select-all": "select:all",
    "select-auto": "select:auto",
    // Pointer events
    "pointer-events-none": "pointer-events:none",
    "pointer-events-auto": "pointer-events:auto",
    // Appearance
    "appearance-none": "appearance:none",
    "appearance-auto": "appearance:auto",
    // 3D Transforms
    perspective: "perspective",
    "perspective-origin": "perspective-origin",
    "transform-style": "transform-style",
    "backface-visibility": "backface",
    mask: "mask",
    "mask-image": "mask-image",
    "mask-mode": "mask-mode",
    "mask-origin": "mask-origin",
    "mask-position": "mask-position",
    "mask-repeat": "mask-repeat",
    "mask-size": "mask-size",
    "mask-type": "mask-type"
  };
  function getSpacing(value, exact) {
    if (value && value.startsWith("[") && value.endsWith("]")) {
      return value;
    }
    if (exact) {
      if (["full", "screen", "auto"].includes(value)) {
        return spacingScale[value] || `[${value}]`;
      }
      return `tw-${value}`;
    }
    return spacingScale[value] || `[${value}]`;
  }
  var borderWidthScale = {
    0: "none",
    1: "thin",
    // 1px → thin (was [1px])
    2: "regular",
    // 2px → regular
    3: "thick",
    // 3px → thick
    4: "tiny",
    // 4px → tiny
    8: "small"
    // 8px → small
  };
  function getBorderWidth(value) {
    return borderWidthScale[value] || `[${value}px]`;
  }
  function convertBase(baseClass, exact) {
    const prefix = "";
    const extraAttr = null;
    if (/^(group|peer)(\/[A-Za-z][\w-]*)?$/.test(baseClass)) {
      return { cat: "layout", val: baseClass };
    }
    const attachExtra = (result) => {
      if (!result) return null;
      if (extraAttr) {
        return Array.isArray(result) ? [...result, extraAttr] : [result, extraAttr];
      }
      return result;
    };
    if (layoutMappings[baseClass]) {
      return attachExtra({ cat: "layout", val: prefix + layoutMappings[baseClass] });
    }
    if (visualKeywords[baseClass]) {
      return attachExtra({ cat: "visual", val: prefix + visualKeywords[baseClass] });
    }
    const textColorMatch = baseClass.match(
      /^text-((?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d+)?)$/
    );
    if (textColorMatch) {
      return attachExtra({ cat: "visual", val: prefix + "text:" + textColorMatch[1] });
    }
    if (["text-left", "text-center", "text-right", "text-justify"].includes(
      baseClass
    )) {
      return attachExtra({
        cat: "visual",
        val: prefix + "text:" + baseClass.replace("text-", "")
      });
    }
    const textSizeMatch = baseClass.match(
      /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)$/
    );
    if (textSizeMatch) {
      const size = exact ? `tw-${textSizeMatch[1]}` : fontSizeScale[textSizeMatch[1]] || textSizeMatch[1];
      return attachExtra({ cat: "visual", val: prefix + "text-size:" + size });
    }
    const leadingMatch = baseClass.match(/^leading-(\[.+\]|none|tight|snug|normal|relaxed|loose)$/);
    if (leadingMatch) {
      const val = leadingMatch[1];
      return attachExtra({ cat: "visual", val: prefix + "leading:" + (lineHeightScale[val] || val) });
    }
    const trackingMatch = baseClass.match(/^tracking-(\[.+\]|tighter|tight|normal|wide|wider|widest)$/);
    if (trackingMatch) {
      const val = trackingMatch[1];
      return attachExtra({ cat: "visual", val: prefix + "tracking:" + (letterSpacingScale[val] || val) });
    }
    const bgMatch = baseClass.match(
      /^bg-((?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d+)?|transparent|current|inherit)$/
    );
    if (bgMatch) {
      const colorVal = bgMatch[1];
      if (colorVal === "transparent") {
        return attachExtra({ cat: "visual", val: prefix + "bg:transparent" });
      }
      if (colorVal === "current") {
        return attachExtra({ cat: "visual", val: prefix + "bg:currentColor" });
      }
      if (colorVal === "inherit") {
        return attachExtra({ cat: "visual", val: prefix + "bg:inherit" });
      }
      return attachExtra({ cat: "visual", val: prefix + "bg:" + colorVal });
    }
    const borderColorMatch = baseClass.match(
      /^border-((?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black|transparent|current|inherit)(?:-\d+)?)$/
    );
    if (borderColorMatch) {
      let colorVal = borderColorMatch[1];
      if (colorVal === "current") colorVal = "currentColor";
      return attachExtra({
        cat: "visual",
        val: prefix + "border:" + colorVal
      });
    }
    const borderSideColorMatch = baseClass.match(
      /^border-([trbl])-((?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black|transparent|current|inherit)(?:-\d+)?)$/
    );
    if (borderSideColorMatch) {
      const side = borderSideColorMatch[1];
      let colorVal = borderSideColorMatch[2];
      if (colorVal === "current") colorVal = "currentColor";
      return attachExtra({
        cat: "visual",
        val: prefix + `border-${side}:${colorVal}`
      });
    }
    const paddingMatch = baseClass.match(/^p([trblxy])?-(.+)$/);
    if (paddingMatch) {
      const side = paddingMatch[1] ? "-" + paddingMatch[1] : "";
      return attachExtra({
        cat: "space",
        val: prefix + "p" + side + ":" + getSpacing(paddingMatch[2], exact)
      });
    }
    const marginMatch = baseClass.match(
      /^-?m([trblxy])?-(\[.+\]|\d+\.?\d*|px|auto|full|screen)$/
    );
    if (marginMatch) {
      const isNeg = baseClass.startsWith("-");
      const side = marginMatch[1] ? "-" + marginMatch[1] : "";
      let val = getSpacing(marginMatch[2], exact);
      if (isNeg && val) {
        if (val.startsWith("[") && val.endsWith("]")) {
          const inner = val.slice(1, -1);
          val = `[-${inner}]`;
        } else {
          val = `-${val}`;
        }
      }
      return attachExtra({ cat: "space", val: prefix + "m" + side + ":" + val });
    }
    const gapMatch = baseClass.match(/^gap-([xy])?-?(.+)$/);
    if (gapMatch) {
      const axis = gapMatch[1] ? "-" + gapMatch[1] : "";
      return attachExtra({
        cat: "space",
        val: prefix + "g" + axis + ":" + getSpacing(gapMatch[2], exact)
      });
    }
    const widthMatch = baseClass.match(/^(min-w|max-w|w)-(.+)$/);
    if (widthMatch) {
      const prop = widthMatch[1];
      const rawVal = widthMatch[2];
      const specialWidthVals = { "max": "[max-content]", "min": "[min-content]", "fit": "[fit-content]", "prose": "[65ch]" };
      const val = specialWidthVals[rawVal] || getSpacing(rawVal, exact);
      return attachExtra({ cat: "space", val: prefix + prop + ":" + val });
    }
    const heightMatch = baseClass.match(/^(min-h|max-h|h)-(.+)$/);
    if (heightMatch) {
      const prop = heightMatch[1];
      const rawVal = heightMatch[2];
      const specialHeightVals = { "screen": "[100vh]", "svh": "[100svh]", "lvh": "[100lvh]", "dvh": "[100dvh]", "max": "[max-content]", "min": "[min-content]", "fit": "[fit-content]" };
      const val = specialHeightVals[rawVal] || getSpacing(rawVal, exact);
      return attachExtra({ cat: "space", val: prefix + prop + ":" + val });
    }
    const sizeMatch = baseClass.match(/^size-(.+)$/);
    if (sizeMatch) {
      const rawVal = sizeMatch[1];
      const specialSizeVals = { "max": "[max-content]", "min": "[min-content]", "fit": "[fit-content]" };
      const val = specialSizeVals[rawVal] || getSpacing(rawVal, exact);
      return attachExtra({ cat: "space", val: prefix + "size:" + val });
    }
    if (baseClass === "rounded" || baseClass.startsWith("rounded-")) return convertRadius(baseClass, exact);
    const shadowMatch = baseClass.match(/^shadow(?:-(.+))?$/);
    if (shadowMatch) {
      const size = shadowMatch[1] || "";
      const scale = exact ? size === "" ? "tw-DEFAULT" : `tw-${size}` : shadowScale[size] || "medium";
      return attachExtra({ cat: "visual", val: prefix + "shadow:" + scale });
    }
    const fontWeightMatch = baseClass.match(
      /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/
    );
    if (fontWeightMatch) {
      return attachExtra({ cat: "visual", val: prefix + "font:tw-" + fontWeightMatch[1] });
    }
    const borderWidthMatch = baseClass.match(
      /^border(?:-([trblxy]))?(?:-(\d+))?$/
    );
    if (borderWidthMatch && (borderWidthMatch[2] || !borderWidthMatch[1] && baseClass === "border")) {
      const side = borderWidthMatch[1] ? "-" + borderWidthMatch[1] + "-w" : "-w";
      const width = borderWidthMatch[2] || "1";
      return attachExtra({
        cat: "visual",
        val: prefix + "border" + side + ":" + getBorderWidth(width, exact)
      });
    }
    const positionMatch = baseClass.match(/^(top|right|bottom|left|inset|inset-x|inset-y)-(\d+|px|auto|full|1\/2|1\/3|2\/3|1\/4|2\/4|3\/4|\[.+\])$/);
    if (positionMatch) {
      const prop = positionMatch[1];
      let val = positionMatch[2];
      if (val && val.startsWith("[") && val.endsWith("]")) {
      } else if (fractionScale[val]) {
        val = fractionScale[val];
      } else if (val === "0") {
        val = "0";
      } else {
        val = getSpacing(val, exact);
      }
      return attachExtra({ cat: "layout", val: prefix + prop + ":" + val });
    }
    const translateMatch = baseClass.match(/^(-?)translate-([xy])-(\d+|px|full|1\/2|1\/3|2\/3|1\/4|2\/4|3\/4|\[.+\])$/);
    if (translateMatch) {
      const isNeg = translateMatch[1] === "-";
      const axis = translateMatch[2];
      let val = translateMatch[3];
      if (val && val.startsWith("[") && val.endsWith("]")) {
        if (isNeg) {
          const inner = val.slice(1, -1);
          val = `[-${inner}]`;
        }
      } else if (fractionScale[val]) {
        val = fractionScale[val];
        if (isNeg) val = `-${val}`;
      } else if (val === "0") {
        val = "0";
      } else {
        val = getSpacing(val, exact);
        if (isNeg) val = `-${val}`;
      }
      return attachExtra({ cat: "visual", val: prefix + `translate-${axis}:${val}` });
    }
    if (baseClass === "outline-none") {
      return attachExtra({ cat: "visual", val: prefix + "outline:none" });
    }
    const orderMatch = baseClass.match(/^order-(\d+|first|last|none)$/);
    if (orderMatch) {
      return attachExtra({ cat: "layout", val: prefix + "order:" + orderMatch[1] });
    }
    const zIndexMatch = baseClass.match(/^-?z-(\d+|auto)$/);
    if (zIndexMatch) {
      const isNeg = baseClass.startsWith("-");
      const val = zIndexMatch[1];
      let zIndexVal = zIndexScale[val] || val;
      if (isNeg) {
        zIndexVal = `-${zIndexVal}`;
      }
      return attachExtra({ cat: "layout", val: prefix + "z:" + zIndexVal });
    }
    const basisMatch = baseClass.match(/^basis-(\[.+\]|\d+\.?\d*|auto|full|1\/2|1\/3|2\/3|1\/4|2\/4|3\/4)$/);
    if (basisMatch) {
      let val = basisMatch[1];
      if (val.startsWith("[") && val.endsWith("]")) {
      } else if (fractionScale[val]) {
        val = fractionScale[val];
      } else if (val === "0") {
        val = "0";
      }
      return attachExtra({ cat: "layout", val: prefix + "basis:" + val });
    }
    const gridColsMatch = baseClass.match(/^grid-cols-(\d+|none)$/);
    if (gridColsMatch) {
      return attachExtra({ cat: "layout", val: prefix + "grid-cols:" + gridColsMatch[1] });
    }
    const colSpanMatch = baseClass.match(/^col-span-(\d+|full)$/);
    if (colSpanMatch) {
      return attachExtra({ cat: "layout", val: prefix + "col-span:" + colSpanMatch[1] });
    }
    const gridRowsMatch = baseClass.match(/^grid-rows-(\d+|none)$/);
    if (gridRowsMatch) {
      return attachExtra({ cat: "layout", val: prefix + "grid-rows:" + gridRowsMatch[1] });
    }
    const rowSpanMatch = baseClass.match(/^row-span-(\d+|full)$/);
    if (rowSpanMatch) {
      return attachExtra({ cat: "layout", val: prefix + "row-span:" + rowSpanMatch[1] });
    }
    const opacityMatch = baseClass.match(/^opacity-(\d+)$/);
    if (opacityMatch) {
      return attachExtra({ cat: "visual", val: prefix + "opacity:" + opacityMatch[1] });
    }
    const bgGradientMatch = baseClass.match(/^bg-gradient-to-(t|tr|r|br|b|bl|l|tl)$/);
    if (bgGradientMatch) {
      return attachExtra({ cat: "visual", val: prefix + "bg-image:gradient-to-" + bgGradientMatch[1] });
    }
    const fromMatch = baseClass.match(/^from-(.+)$/);
    if (fromMatch) {
      return attachExtra({ cat: "visual", val: prefix + "from:" + fromMatch[1] });
    }
    const viaMatch = baseClass.match(/^via-(.+)$/);
    if (viaMatch) {
      return attachExtra({ cat: "visual", val: prefix + "via:" + viaMatch[1] });
    }
    const toMatch = baseClass.match(/^to-(.+)$/);
    if (toMatch) {
      return attachExtra({ cat: "visual", val: prefix + "to:" + toMatch[1] });
    }
    const transitionMatch = baseClass.match(/^transition(?:-(all|colors|opacity|shadow|transform|none))?$/);
    if (transitionMatch) {
      const type = transitionMatch[1] || "all";
      return attachExtra({ cat: "visual", val: prefix + "transition:" + type });
    }
    const durationMatch = baseClass.match(/^duration-(\d+)$/);
    if (durationMatch) {
      const ms = parseInt(durationMatch[1]);
      let durationVal;
      if (ms <= 75) durationVal = "instant";
      else if (ms <= 100) durationVal = "quick";
      else if (ms <= 150) durationVal = "fast";
      else if (ms <= 200) durationVal = "normal";
      else if (ms <= 300) durationVal = "slow";
      else if (ms <= 500) durationVal = "slower";
      else durationVal = "lazy";
      return attachExtra({ cat: "visual", val: prefix + "duration:" + durationVal });
    }
    const easeMatch = baseClass.match(/^ease-(linear|in|out|in-out)$/);
    if (easeMatch) {
      return attachExtra({ cat: "visual", val: prefix + "ease:" + easeMatch[1] });
    }
    const ringMatch = baseClass.match(/^ring(?:-(\d+))?$/);
    if (ringMatch) {
      const width = ringMatch[1] || "3";
      if (width === "0") {
        return attachExtra({ cat: "visual", val: prefix + "ring:none" });
      }
      const ringScale = {
        "1": "thin",
        "2": "regular",
        "3": "small",
        "4": "medium",
        "8": "big"
      };
      const scale = ringScale[width] || `[${width}px]`;
      return attachExtra({ cat: "visual", val: prefix + "ring:" + scale });
    }
    const ringOffsetMatch = baseClass.match(/^ring-offset-(\d+)$/);
    if (ringOffsetMatch) {
      return attachExtra({ cat: "visual", val: prefix + "ring-offset:" + ringOffsetMatch[1] });
    }
    const ringColorMatch = baseClass.match(/^ring-((?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d+)?)$/);
    if (ringColorMatch) {
      return attachExtra({ cat: "visual", val: prefix + "ring-color:" + ringColorMatch[1] });
    }
    const divideXMatch = baseClass.match(/^divide-x-((?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d+)?)$/);
    if (divideXMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "divide-x:" + divideXMatch[1]
      });
    }
    const divideYMatch = baseClass.match(/^divide-y-((?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d+)?)$/);
    if (divideYMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "divide-y:" + divideYMatch[1]
      });
    }
    const divideColorMatch = baseClass.match(/^divide-((?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d+)?)$/);
    if (divideColorMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "divide:" + divideColorMatch[1]
      });
    }
    const divideWidthMatch = baseClass.match(/^divide-(\d+)$/);
    if (divideWidthMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "divide-w:" + getBorderWidth(divideWidthMatch[1], exact)
      });
    }
    if (baseClass === "divide-x-reverse") {
      return attachExtra({ cat: "visual", val: prefix + "divide-x:reverse" });
    }
    if (baseClass === "divide-y-reverse") {
      return attachExtra({ cat: "visual", val: prefix + "divide-y:reverse" });
    }
    const divideXWidthMatch = baseClass.match(/^divide-x-(\d+)$/);
    if (divideXWidthMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "divide-x-w:" + getBorderWidth(divideXWidthMatch[1], exact)
      });
    }
    if (baseClass === "divide-x") {
      return attachExtra({ cat: "visual", val: prefix + "divide-x-w:thin" });
    }
    if (baseClass === "divide-y") {
      return attachExtra({ cat: "visual", val: prefix + "divide-y-w:thin" });
    }
    const divideYWidthMatch = baseClass.match(/^divide-y-(\d+)$/);
    if (divideYWidthMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "divide-y-w:" + getBorderWidth(divideYWidthMatch[1], exact)
      });
    }
    const divideStyleMatch = baseClass.match(/^divide-(solid|dashed|dotted|double|none)$/);
    if (divideStyleMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "divide-style:" + divideStyleMatch[1]
        // Fixed category from 'color' to 'visual'
      });
    }
    const borderStyleMatch = baseClass.match(/^border-(solid|dashed|dotted|double|none)$/);
    if (borderStyleMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "border-style:" + borderStyleMatch[1]
      });
    }
    const blurMatch = baseClass.match(/^blur-(0|sm|md|lg|xl|2xl|3xl)$/);
    if (blurMatch) {
      const blurScale = {
        "0": "none",
        "sm": "tiny",
        "md": "small",
        "lg": "medium",
        "xl": "big",
        "2xl": "giant",
        "3xl": "vast"
      };
      return attachExtra({
        cat: "visual",
        val: prefix + "blur:" + blurScale[blurMatch[1]]
      });
    }
    const brightnessMatch = baseClass.match(/^brightness-(0|50|75|90|95|100|105|110|125|150|200)$/);
    if (brightnessMatch) {
      const brightnessScale = {
        "0": "dim",
        "50": "dim",
        "75": "dark",
        "90": "dark",
        "95": "dark",
        "100": "normal",
        "105": "bright",
        "110": "bright",
        "125": "vivid",
        "150": "vivid",
        "200": "vivid"
      };
      return attachExtra({
        cat: "visual",
        val: prefix + "brightness:" + brightnessScale[brightnessMatch[1]]
      });
    }
    const contrastMatch = baseClass.match(/^contrast-(0|50|75|100|125|150|200)$/);
    if (contrastMatch) {
      const contrastScale = {
        "0": "low",
        "50": "low",
        "75": "reduced",
        "100": "normal",
        "125": "high",
        "150": "high",
        "200": "max"
      };
      return attachExtra({
        cat: "visual",
        val: prefix + "contrast:" + contrastScale[contrastMatch[1]]
      });
    }
    const grayscaleMatch = baseClass.match(/^grayscale(0)?$/);
    if (grayscaleMatch) {
      const val = grayscaleMatch[1] === "0" ? "none" : "full";
      return attachExtra({
        cat: "visual",
        val: prefix + "grayscale:" + val
      });
    }
    const hueRotateMatch = baseClass.match(/^hue-rotate-(0|15|30|60|90|180)$/);
    if (hueRotateMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "hue-rotate:" + hueRotateMatch[1]
      });
    }
    const invertMatch = baseClass.match(/^invert(0)?$/);
    if (invertMatch) {
      const val = invertMatch[1] === "0" ? "none" : "full";
      return attachExtra({
        cat: "visual",
        val: prefix + "invert:" + val
      });
    }
    const saturateMatch = baseClass.match(/^saturate-(0|50|100|150|200)$/);
    if (saturateMatch) {
      const saturateScale = {
        "0": "none",
        "50": "low",
        "100": "normal",
        "150": "high",
        "200": "vivid"
      };
      return attachExtra({
        cat: "visual",
        val: prefix + "saturate:" + saturateScale[saturateMatch[1]]
      });
    }
    const sepiaMatch = baseClass.match(/^sepia(0)?$/);
    if (sepiaMatch) {
      const val = sepiaMatch[1] === "0" ? "none" : "full";
      return attachExtra({
        cat: "visual",
        val: prefix + "sepia:" + val
      });
    }
    const animateMatch = baseClass.match(/^animate-(none|spin|ping|pulse|bounce)$/);
    if (animateMatch) {
      return attachExtra({
        cat: "visual",
        val: prefix + "animate:" + animateMatch[1]
      });
    }
    return null;
  }

  // src/converter/variants.js
  var SCREENS = /* @__PURE__ */ new Set(["sm", "md", "lg", "xl", "2xl"]);
  var CONTAINERS = /* @__PURE__ */ new Set(["3xs", "2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl"]);
  var SAME = /* @__PURE__ */ new Set([
    "hover",
    "focus",
    "focus-visible",
    "focus-within",
    "active",
    "visited",
    "target",
    "checked",
    "indeterminate",
    "default",
    "required",
    "optional",
    "valid",
    "invalid",
    "user-valid",
    "user-invalid",
    "in-range",
    "out-of-range",
    "placeholder-shown",
    "autofill",
    "read-only",
    "disabled",
    "enabled",
    "empty",
    "open",
    "first",
    "last",
    "only",
    "odd",
    "even",
    "first-of-type",
    "last-of-type",
    "only-of-type",
    "inert",
    "before",
    "after",
    "first-letter",
    "first-line",
    "marker",
    "selection",
    "file",
    "backdrop",
    "placeholder",
    "details-content",
    "dark",
    "rtl",
    "ltr",
    "print",
    "portrait",
    "landscape",
    "motion-safe",
    "motion-reduce",
    "contrast-more",
    "contrast-less",
    "forced-colors",
    "inverted-colors",
    "pointer-fine",
    "pointer-coarse",
    "pointer-none",
    "any-pointer-fine",
    "any-pointer-coarse",
    "any-pointer-none",
    "noscript",
    "starting",
    "*",
    "**"
  ]);
  var ARB = /^\[[^\s]+\]$/;
  var LENGTH_ARB = /^\[\d*\.?\d+(px|r?em|vw|vh|ch|%)\]$/;
  function innerState(v) {
    if (SAME.has(v) && !["dark", "print", "portrait", "landscape", "rtl", "ltr", "starting", "*", "**", "noscript"].includes(v) && !/^(motion|contrast|forced|inverted|pointer|any-pointer)/.test(v)) return v;
    if (/^aria-(\[.+\]|[a-z]+)$/.test(v) || /^data-(\[.+\]|[a-z][a-z0-9-]*)$/.test(v)) return v;
    if (/^nth-(last-)?(of-type-)?(\d+|\[.+\])$/.test(v)) return v;
    if (ARB.test(v)) return v;
    return null;
  }
  function convertVariant(variant) {
    if (SAME.has(variant)) return { prefix: variant };
    if (SCREENS.has(variant)) return { prefix: `tw-${variant}` };
    if (variant.startsWith("max-") && SCREENS.has(variant.slice(4))) return { prefix: `max-tw-${variant.slice(4)}` };
    if (variant.startsWith("min-") && SCREENS.has(variant.slice(4))) return { prefix: `tw-${variant.slice(4)}` };
    if (/^(min|max)-\[.+\]$/.test(variant)) return LENGTH_ARB.test(variant.slice(4)) ? { prefix: variant } : null;
    if (variant.startsWith("@")) {
      const [size, name] = variant.slice(1).split("/");
      if (name !== void 0 && !/^[a-zA-Z][\w-]*$/.test(name)) return null;
      const isMax = size.startsWith("max-");
      let key = isMax ? size.slice(4) : size;
      if (key.startsWith("min-")) key = key.slice(4);
      let ss;
      if (CONTAINERS.has(key)) ss = `tw-${key}`;
      else if (LENGTH_ARB.test(key)) ss = key;
      else return null;
      return { prefix: `@${isMax ? "max-" : ""}${ss}${name ? `/${name}` : ""}` };
    }
    const rel = /^(group|peer|in)-(.+?)(?:\/([\w-]+))?$/.exec(variant);
    if (rel) {
      const inner = innerState(rel[2]);
      if (!inner || rel[1] === "in" && rel[3]) return null;
      return { prefix: `${rel[1]}-${inner}${rel[3] ? `/${rel[3]}` : ""}` };
    }
    if (/^aria-(\[.+\]|[a-z]+)$/.test(variant)) return { prefix: variant };
    if (/^data-(\[.+\]|[a-z][a-z0-9-]*)$/.test(variant)) return { prefix: variant };
    if (/^nth-(last-)?(of-type-)?(\d+|\[[0-9n+\-_]+\])$/.test(variant)) return { prefix: variant };
    if (/^has-\[.+\]$/.test(variant)) return { prefix: variant };
    if (variant.startsWith("has-") && innerState(variant.slice(4)) && SAME.has(variant.slice(4))) return { prefix: variant };
    if (/^(not-)?supports-(\[.+\]|[a-z][a-z-]*)$/.test(variant)) return { prefix: variant };
    if (variant.startsWith("not-")) {
      const inner = variant.slice(4);
      if (SAME.has(inner) || /^\[.+\]$/.test(inner)) return { prefix: variant };
      return null;
    }
    return null;
  }
  function splitClass(cls) {
    const parts = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < cls.length; i++) {
      const ch = cls[i];
      if (ch === "[" || ch === "(") depth++;
      else if (ch === "]" || ch === ")") depth = Math.max(0, depth - 1);
      else if (ch === ":" && depth === 0) {
        parts.push(cls.slice(start, i));
        start = i + 1;
      }
    }
    parts.push(cls.slice(start));
    let base = parts.pop();
    let important = false;
    if (base.startsWith("!")) {
      important = true;
      base = base.slice(1);
    }
    if (base.endsWith("!") && !base.endsWith("]!")) {
      important = true;
      base = base.slice(0, -1);
    } else if (base.endsWith("]!")) {
      important = true;
      base = base.slice(0, -1);
    }
    return { variants: parts, base, important };
  }

  // src/converter/extra.js
  var NUM = /^\d+(\.\d+)?$/;
  var FRACTIONS = { "1/2": "half", "2/4": "half", "1/3": "third", "2/3": "third-2x", "1/4": "quarter", "3/4": "quarter-3x" };
  var asArb = (v) => /^\[.+\]$/.test(v) ? v : null;
  function convertExtra(base, exact) {
    if (/^\[(?:--)?[a-zA-Z][\w-]*:.+\]$/.test(base)) return { cat: "visual", val: base };
    let m;
    if (m = /^(-?)rotate(?:-([xyz]))?-(\d+|\[.+\])$/.exec(base)) {
      const prop = m[2] ? `rotate-${m[2]}` : "rotate";
      return { cat: "visual", val: `${prop}:${m[1]}${m[3]}` };
    }
    if (m = /^(-?)scale(?:-([xy]))?-(\d+|\[.+\])$/.exec(base)) {
      const prop = m[2] ? `scale-${m[2]}` : "scale";
      return { cat: "visual", val: `${prop}:${m[1]}${m[3]}` };
    }
    if (m = /^(-?)skew-([xy])-(\d+|\[.+\])$/.exec(base)) {
      return { cat: "visual", val: `skew-${m[2]}:${m[1]}${m[3]}` };
    }
    if (base === "transform-none") return { cat: "visual", val: "[transform:none]" };
    if (m = /^prose(?:-(sm|base|lg|xl|2xl|invert))?$/.exec(base)) {
      const size = m[1];
      if (!size || size === "base") return { cat: "visual", val: "prose" };
      if (size === "xl" || size === "2xl") return { cat: "visual", val: "prose prose-lg" };
      return { cat: "visual", val: `prose prose-${size}` };
    }
    if (m = /^bg-linear-to-(t|tr|r|br|b|bl|l|tl)$/.exec(base)) return { cat: "visual", val: `bg-image:gradient-to-${m[1]}` };
    if (m = /^bg-linear-(\d+)$/.exec(base)) return { cat: "visual", val: `bg-image:gradient-[${m[1]}deg]` };
    if (m = /^bg-linear-\[(.+)\]$/.exec(base)) return { cat: "visual", val: `bg-image:gradient-[${m[1]}]` };
    if (base === "bg-radial") return { cat: "visual", val: "bg-image:radial" };
    if (m = /^bg-radial-\[(.+)\]$/.exec(base)) return { cat: "visual", val: `bg-image:radial-[${m[1]}]` };
    if (base === "bg-conic") return { cat: "visual", val: "bg-image:conic" };
    if (m = /^bg-conic-(\d+)$/.exec(base)) return { cat: "visual", val: `bg-image:conic-[from_${m[1]}deg]` };
    if (m = /^bg-conic-\[(.+)\]$/.exec(base)) return { cat: "visual", val: `bg-image:conic-[${m[1]}]` };
    if (m = /^(from|via|to)-(\d+)%$/.exec(base)) return { cat: "visual", val: `${m[1]}-pos:${m[2]}` };
    if (m = /^(from|via|to)-\[(\d+(?:\.\d+)?%)\]$/.exec(base)) return { cat: "visual", val: `${m[1]}-pos:[${m[2]}]` };
    if (exact && (m = /^shadow(?:-(2xs|xs|sm|md|lg|xl|2xl|inner|none))?$/.exec(base))) {
      const v4 = m[1] || "sm";
      const key = { "2xs": null, xs: "tw-sm", sm: "tw-DEFAULT", md: "tw-md", lg: "tw-lg", xl: "tw-xl", "2xl": "tw-2xl", inner: "tw-inner", none: "tw-none" }[v4];
      if (key === null) return { cat: "visual", val: "shadow:[0_1px_rgb(0_0_0_/_0.05)]" };
      return { cat: "visual", val: `shadow:${key}` };
    }
    if (m = /^(w|h|min-w|max-w|min-h|max-h|size|basis)-(full|min|max|fit|\d\/\d)$/.exec(base)) {
      return { cat: m[1] === "basis" ? "layout" : "space", val: `${m[1]}:${FRACTIONS[m[2]] || m[2]}` };
    }
    if (m = /^(-?)translate-z-(\d+(?:\.\d+)?|px|\[.+\])$/.exec(base)) {
      const v = m[2].startsWith("[") ? m[2] : getSpacing(m[2], exact);
      return { cat: "visual", val: `translate-z:${m[1]}${v}` };
    }
    if (/^-?(?:[pm][trblxy]?|gap(?:-[xy])?)-\d+\/\d+$/.test(base)) return null;
    if (m = /^(-?)space-([xy])-(\d+(?:\.\d+)?|px|\[.+\])$/.exec(base)) {
      const v = m[3].startsWith("[") ? m[3] : getSpacing(m[3], exact);
      return { cat: "visual", val: `space-${m[2]}:${m[1]}${v}` };
    }
    if (/^space-[xy]-reverse$/.test(base)) return null;
    if (m = /^border-([tblr]|x|y)$/.exec(base)) {
      const sides = { x: ["l", "r"], y: ["t", "b"] }[m[1]] || [m[1]];
      return sides.map((side) => ({ cat: "visual", val: `border-${side}-w:thin` }));
    }
    if (m = /^max-w-(xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|prose|screen-(?:sm|md|lg|xl|2xl))$/.exec(base)) {
      const MAXW = { xs: "20rem", sm: "24rem", md: "28rem", lg: "32rem", xl: "36rem", "2xl": "42rem", "3xl": "48rem", "4xl": "56rem", "5xl": "64rem", "6xl": "72rem", "7xl": "80rem", prose: "65ch", "screen-sm": "640px", "screen-md": "768px", "screen-lg": "1024px", "screen-xl": "1280px", "screen-2xl": "1536px" };
      return { cat: "space", val: `max-w:[${MAXW[m[1]]}]` };
    }
    if (m = /^mask-(none|alpha|luminance|match)$/.exec(base)) return { cat: "visual", val: `mask:${m[1]}` };
    if (m = /^(mask-(?:image|mode|origin|clip|composite|position|repeat|size|type)|perspective-origin|transform-style)-([a-z0-9-]+|\[.+\])$/.exec(base)) return { cat: "visual", val: `${m[1]}:${m[2]}` };
    if (m = /^backface-(visible|hidden)$/.exec(base)) return { cat: "visual", val: `backface:${m[1]}` };
    if (m = /^origin-(center|top|top-right|right|bottom-right|bottom|bottom-left|left|top-left|\[.+\])$/.exec(base)) return { cat: "visual", val: `origin:${m[1]}` };
    if (m = /^perspective-(\d+|none|\[.+\])$/.exec(base)) return { cat: "visual", val: `perspective:${m[1]}` };
    if (m = /^place-(items|content|self)-([a-z-]+)$/.exec(base)) return { cat: "layout", val: `place-${m[1]}:${m[2]}` };
    if (m = /^justify-items-([a-z]+)$/.exec(base)) return { cat: "layout", val: `justify-items:${m[1]}` };
    if (m = /^content-(center|start|end|between|around|evenly|baseline|stretch)$/.exec(base)) return { cat: "layout", val: `content:${m[1]}` };
    if (m = /^aspect-(video|square|auto|\[.+\])$/.exec(base)) return { cat: "layout", val: `aspect:${m[1]}` };
    if (m = /^line-clamp-(\d+|none)$/.exec(base)) return { cat: "visual", val: `line-clamp:${m[1]}` };
    if (base === "sr-only") {
      return { cat: "visual", val: "[position:absolute] [width:1px] [height:1px] [padding:0] [margin:-1px] [overflow:hidden] [clip:rect(0,0,0,0)] [white-space:nowrap] [border-width:0]" };
    }
    if (m = /^columns-(\d+|\[.+\])$/.exec(base)) return { cat: "layout", val: `[columns:${m[1].replace(/^\[|\]$/g, "")}]` };
    return void 0;
  }
  var ARB_PREFIX = {
    p: ["space", "p"],
    px: ["space", "p-x"],
    py: ["space", "p-y"],
    pt: ["space", "p-t"],
    pr: ["space", "p-r"],
    pb: ["space", "p-b"],
    pl: ["space", "p-l"],
    m: ["space", "m"],
    mx: ["space", "m-x"],
    my: ["space", "m-y"],
    mt: ["space", "m-t"],
    mr: ["space", "m-r"],
    mb: ["space", "m-b"],
    ml: ["space", "m-l"],
    gap: ["space", "g"],
    "gap-x": ["space", "g-x"],
    "gap-y": ["space", "g-y"],
    w: ["space", "w"],
    h: ["space", "h"],
    "min-w": ["space", "min-w"],
    "max-w": ["space", "max-w"],
    "min-h": ["space", "min-h"],
    "max-h": ["space", "max-h"],
    size: ["space", "size"],
    top: ["layout", "top"],
    right: ["layout", "right"],
    bottom: ["layout", "bottom"],
    left: ["layout", "left"],
    inset: ["layout", "inset"],
    "inset-x": ["layout", "inset-x"],
    "inset-y": ["layout", "inset-y"],
    z: ["layout", "z"],
    order: ["layout", "order"],
    basis: ["layout", "basis"],
    flex: ["layout", "flex"],
    "grid-cols": ["layout", "grid-cols"],
    "grid-rows": ["layout", "grid-rows"],
    shadow: ["visual", "shadow"],
    opacity: ["visual", "opacity"],
    leading: ["visual", "leading"],
    tracking: ["visual", "tracking"],
    duration: ["visual", "duration"],
    delay: ["visual", "delay"],
    ring: ["visual", "ring"],
    "ring-offset": ["visual", "ring-offset"],
    outline: ["visual", "outline-w"],
    "translate-x": ["visual", "translate-x"],
    "translate-y": ["visual", "translate-y"],
    indent: ["visual", "indent"],
    content: ["visual", "content"],
    fill: ["visual", "fill"],
    stroke: ["visual", "stroke"],
    accent: ["visual", "accent"],
    caret: ["visual", "caret"],
    decoration: ["visual", "decoration"],
    from: ["visual", "from"],
    via: ["visual", "via"],
    to: ["visual", "to"],
    "border-t": ["visual", "border-t"],
    "border-b": ["visual", "border-b"],
    "border-l": ["visual", "border-l"],
    "border-r": ["visual", "border-r"]
  };
  var LENGTH = /^-?(\d*\.?\d+)(px|r?em|%|vh|vw|vmin|vmax|ch|ex|dvh|svh|lvh|cq[wh])$|^calc\(|^var\(|^clamp\(|^min\(|^max\(/;
  var COLOR = /^(#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\(|oklch\(|oklab\(|color-mix\(|var\(--|transparent$|currentColor$)/;
  function convertArbitrary(base) {
    const m = /^(-?)([a-z][a-z-]*?)-\[(.+)\]$/.exec(base);
    if (!m) return null;
    const [, neg, prefix, raw] = m;
    const value = neg ? `[-${raw}]` : `[${raw}]`;
    const plain2 = raw.replace(/_/g, " ");
    if (ARB_PREFIX[prefix]) {
      const [cat, prop] = ARB_PREFIX[prefix];
      return { cat, val: `${prop}:${value}` };
    }
    if (prefix === "text") {
      if (LENGTH.test(plain2)) return { cat: "visual", val: `text-size:${value}` };
      return { cat: "visual", val: `text:${value}` };
    }
    if (prefix === "bg") {
      if (/^(url\(|linear-gradient|radial-gradient|conic-gradient|repeating-)/.test(plain2)) return { cat: "visual", val: `bg-image:${value}` };
      if (COLOR.test(plain2) || !LENGTH.test(plain2)) return { cat: "visual", val: `bg:${value}` };
      return { cat: "visual", val: `bg-size:${value}` };
    }
    if (prefix === "border") {
      if (LENGTH.test(plain2) || NUM.test(plain2)) return { cat: "visual", val: `border-w:${value}` };
      return { cat: "visual", val: `border:${value}` };
    }
    if (prefix === "font") {
      if (NUM.test(plain2)) return { cat: "visual", val: `font:${value}` };
      return { cat: "visual", val: `font-family:${value}` };
    }
    if (prefix === "grid-cols" || prefix === "grid-rows") return { cat: "layout", val: `${prefix}:${value}` };
    if (asArb(value)) return null;
    return null;
  }

  // src/converter/tailwind.js
  var THEME = {};
  var inTheme = (key, v) => !!(THEME[key] && THEME[key].has(v));
  var L = (val) => ({ cat: "layout", val });
  var S = (val) => ({ cat: "space", val });
  var V = (val) => ({ cat: "visual", val });
  var NUM2 = /^\d+(\.\d+)?$/;
  var INT = /^\d+$/;
  var FRACTION = /^\d+\/\d+$/;
  var FAMILIES = "slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
  var COLOR_NAME = new RegExp(`^(?:(?:${FAMILIES})-(?:50|[1-9]00|950)|black|white|current|transparent|inherit)$`);
  var CONTAINER = /* @__PURE__ */ new Set(["3xs", "2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl"]);
  var BREAKPOINT = { sm: "40rem", md: "48rem", lg: "64rem", xl: "80rem", "2xl": "96rem" };
  var ARB_COLOR = /^(#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color|color-mix|light-dark)\(|transparent$|currentcolor$|currentColor$)/;
  var ARB_LENGTH = /^-?(\d*\.?\d+)(px|r?em|%|vh|vw|vmin|vmax|ch|ex|lh|rlh|dvh|svh|lvh|dvw|svw|lvw|cq[whib]|cqmin|cqmax|in|cm|mm|pt|pc|q)?$|^(calc|clamp|min|max)\(/;
  function parseValue(raw) {
    if (raw === void 0 || raw === null) return null;
    if (/--[\w-]*_/.test(raw) || raw.includes("\\")) return null;
    let m = /^\[(?:([a-z-]+):(?!:))?(.+)\]$/.exec(raw);
    if (m) {
      const hints = /* @__PURE__ */ new Set(["color", "length", "percentage", "number", "integer", "url", "image", "position", "bg-size", "line-width", "absolute-size", "relative-size", "shadow", "family-name", "angle", "ratio", "vector", "size"]);
      if (m[1] && !hints.has(m[1])) return { arb: `${m[1]}:${m[2]}` };
      return { arb: m[2], hint: m[1] || null };
    }
    m = /^\((?:([a-z-]+):)?(--[\w-]+)\)$/.exec(raw);
    if (m) return { arb: `var(${m[2]})`, hint: m[1] || null };
    return { name: raw };
  }
  var arbToken = (css) => `[${css.replace(/ /g, "_")}]`;
  var negArb = (css) => arbToken(`calc(${css} * -1)`);
  var plain = (css) => css.replace(/_/g, " ");
  var isColorArb = (p) => p.hint === "color" || !p.hint && ARB_COLOR.test(plain(p.arb)) || p.hint === null && /^var\(--(?:color|c)-/.test(p.arb);
  var isLengthArb = (p) => ["length", "percentage", "number", "line-width", "absolute-size", "relative-size"].includes(p.hint) || !p.hint && ARB_LENGTH.test(plain(p.arb));
  function splitModifier(value) {
    let depth = 0;
    for (let i = value.length - 1; i >= 0; i--) {
      const ch = value[i];
      if (ch === "]" || ch === ")") depth++;
      else if (ch === "[" || ch === "(") depth--;
      else if (ch === "/" && depth === 0) return [value.slice(0, i), value.slice(i + 1)];
    }
    return [value, null];
  }
  function color(value) {
    const [base, mod] = splitModifier(value);
    let out;
    const p = parseValue(base);
    if (!p) return null;
    if (p.arb !== void 0) {
      if (p.hint && p.hint !== "color") return null;
      if (!p.hint && !ARB_COLOR.test(plain(p.arb)) && !/^var\(/.test(p.arb)) return null;
      out = arbToken(p.arb);
    } else if (COLOR_NAME.test(p.name) || inTheme("colors", p.name)) {
      out = p.name;
    } else {
      return null;
    }
    if (mod === null) return out;
    if (/^\d+(\.\d+)?$/.test(mod)) return `${out}/${mod}`;
    const pm = parseValue(mod);
    if (pm && pm.arb !== void 0 && !pm.arb.startsWith("var(")) return `${out}/[${pm.arb}]`;
    return null;
  }
  function spacing(value, exact, o = {}) {
    const p = parseValue(value);
    if (!p) return null;
    if (p.arb !== void 0) return o.neg ? negArb(p.arb) : arbToken(p.arb);
    const v = p.name;
    const sign = o.neg ? "-" : "";
    if (o.keywords && Object.prototype.hasOwnProperty.call(o.keywords, v)) {
      const k = o.keywords[v];
      if (k === null) return null;
      return o.neg ? k === "0" ? "0" : `-${k}` : k;
    }
    if (NUM2.test(v)) {
      if (exact) return `${sign}tw-${v}`;
      const sem = spacingScale[v];
      return `${sign}${sem && !sem.startsWith("[") ? sem : `tw-${v}`}`;
    }
    if (v === "px") return `${sign}${exact ? "tw-px" : "thin"}`;
    if (o.fractions !== false && FRACTION.test(v)) return `${sign}${v}`;
    if (o.container && CONTAINER.has(v)) return `tw-${v}`;
    if (inTheme("spacing", v)) return `${sign}${v}`;
    return null;
  }
  function number(value, { neg = false, int = false } = {}) {
    const p = parseValue(value);
    if (!p) return null;
    if (p.arb !== void 0) return neg ? negArb(p.arb) : arbToken(p.arb);
    if (!(int ? INT : NUM2).test(p.name)) return null;
    return `${neg ? "-" : ""}${p.name}`;
  }
  var SIZE_KEYWORDS = { full: "full", auto: "auto", screen: "screen", svw: "svw", lvw: "lvw", dvw: "dvw", svh: "svh", lvh: "lvh", dvh: "dvh", min: "min", max: "max", fit: "fit", lh: "lh", none: "none" };
  var INSET_KEYWORDS = { full: "full", auto: "auto" };
  var RADIUS_EXACT = { "": "tw-DEFAULT", none: "tw-none", xs: "tw-sm", sm: "tw-DEFAULT", md: "tw-md", lg: "tw-lg", xl: "tw-xl", "2xl": "tw-2xl", "3xl": "tw-3xl", "4xl": "[2rem]", full: "tw-full" };
  var RADIUS_SEMANTIC = { "": "small", none: "none", xs: "[0.125rem]", sm: "small", md: "small", lg: "medium", xl: "medium", "2xl": "big", "3xl": "big", "4xl": "[2rem]", full: "round" };
  var SHADOW_EXACT = { "": "tw-DEFAULT", "2xs": "tw-2xs", xs: "tw-sm", sm: "tw-DEFAULT", md: "tw-md", lg: "tw-lg", xl: "tw-xl", "2xl": "tw-2xl", none: "none", inner: "tw-inner" };
  var SHADOW_SEMANTIC = { "": "small", "2xs": "small", xs: "small", sm: "small", md: "medium", lg: "big", xl: "giant", "2xl": "giant", none: "none" };
  var BLUR_SEMANTIC = { none: "none", xs: "small", sm: "medium", md: "big", lg: "big", xl: "giant", "2xl": "giant", "3xl": "vast" };
  var TEXT_SIZES = /* @__PURE__ */ new Set(["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl"]);
  var FONT_SIZE_SEMANTIC = { xs: "mini", sm: "small", base: "base", lg: "large", xl: "big", "2xl": "huge", "3xl": "grand", "4xl": "giant", "5xl": "mount", "6xl": "mega", "7xl": "giga", "8xl": "tera", "9xl": "hero" };
  var WEIGHTS = /* @__PURE__ */ new Set(["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"]);
  var LEADING = /* @__PURE__ */ new Set(["none", "tight", "snug", "normal", "relaxed", "loose"]);
  var TRACKING = /* @__PURE__ */ new Set(["tighter", "tight", "normal", "wide", "wider", "widest"]);
  var PERSPECTIVE = /* @__PURE__ */ new Set(["dramatic", "near", "normal", "midrange", "distant", "none"]);
  var POSITIONS = { center: "center", top: "top", bottom: "bottom", left: "left", right: "right", "top-left": "top-left", "top-right": "top-right", "bottom-left": "bottom-left", "bottom-right": "bottom-right", "left-top": "top-left", "right-top": "top-right", "left-bottom": "bottom-left", "right-bottom": "bottom-right" };
  var BLEND = ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity", "plus-darker", "plus-lighter"];
  var ALIGN_VALUES = ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "normal", "center-safe", "end-safe", "baseline-last"];
  var SIDES = { "": "", x: "-x", y: "-y", t: "-t", r: "-r", b: "-b", l: "-l", s: "-s", e: "-e", bs: "-bs", be: "-be" };
  var LINE_STYLES = ["solid", "dashed", "dotted", "double", "none", "hidden"];
  var STATIC = {
    // display
    block: L("block"),
    "inline-block": L("inline-block"),
    inline: L("inline"),
    flex: L("flex"),
    "inline-flex": L("inline-flex"),
    grid: L("grid"),
    "inline-grid": L("inline-grid"),
    table: L("table"),
    "inline-table": L("inline-table"),
    "table-caption": L("table-caption"),
    "table-cell": L("table-cell"),
    "table-column": L("table-column"),
    "table-column-group": L("table-column-group"),
    "table-footer-group": L("table-footer-group"),
    "table-header-group": L("table-header-group"),
    "table-row-group": L("table-row-group"),
    "table-row": L("table-row"),
    "flow-root": L("flow-root"),
    contents: L("contents"),
    "list-item": L("list-item"),
    hidden: L("hidden"),
    container: L("container"),
    "sr-only": L("sr-only"),
    "not-sr-only": L("not-sr-only"),
    // position & visibility
    static: L("static"),
    fixed: L("fixed"),
    absolute: L("absolute"),
    relative: L("relative"),
    sticky: L("sticky"),
    visible: L("visible"),
    invisible: L("invisible"),
    collapse: V("[visibility:collapse]"),
    isolate: L("isolation:isolate"),
    "isolation-auto": L("isolation:auto"),
    "box-border": L("box:border"),
    "box-content": L("box:content"),
    "box-decoration-slice": L("box-decoration:slice"),
    "box-decoration-clone": L("box-decoration:clone"),
    "decoration-slice": L("box-decoration:slice"),
    "decoration-clone": L("box-decoration:clone"),
    // flexbox & grid
    "flex-row": L("row"),
    "flex-row-reverse": L("row-reverse"),
    "flex-col": L("col"),
    "flex-col-reverse": L("col-reverse"),
    "flex-wrap": L("wrap"),
    "flex-nowrap": L("nowrap"),
    "flex-wrap-reverse": L("wrap-reverse"),
    "flex-auto": L("flex:auto"),
    "flex-initial": L("flex:initial"),
    "flex-none": L("flex:none"),
    grow: L("grow"),
    shrink: L("shrink"),
    "flex-grow": L("grow"),
    "flex-shrink": L("shrink"),
    "grid-flow-row": L("grid-flow:row"),
    "grid-flow-col": L("grid-flow:col"),
    "grid-flow-dense": L("grid-flow:dense"),
    "grid-flow-row-dense": L("grid-flow:row-dense"),
    "grid-flow-col-dense": L("grid-flow:col-dense"),
    "border-collapse": L("collapse"),
    "border-separate": L("separate"),
    "table-auto": L("table:auto"),
    "table-fixed": L("table:fixed"),
    "caption-top": L("caption:top"),
    "caption-bottom": L("caption:bottom"),
    // typography
    italic: V("italic"),
    "not-italic": V("not-italic"),
    antialiased: V("antialiased"),
    "subpixel-antialiased": V("subpixel-antialiased"),
    uppercase: V("uppercase"),
    lowercase: V("lowercase"),
    capitalize: V("capitalize"),
    "normal-case": V("normal-case"),
    underline: V("underline"),
    overline: V("overline"),
    "line-through": V("line-through"),
    "no-underline": V("no-underline"),
    truncate: V("truncate"),
    "text-ellipsis": V("text-ellipsis"),
    "overflow-ellipsis": V("text-ellipsis"),
    "text-clip": V("text-clip"),
    "text-wrap": V("text-wrap"),
    "text-nowrap": V("text-nowrap"),
    "text-balance": V("text-balance"),
    "text-pretty": V("text-pretty"),
    "break-normal": V("break-normal"),
    "break-words": V("wrap-break-word"),
    "break-all": V("break-all"),
    "break-keep": V("break-keep"),
    "wrap-anywhere": V("wrap-anywhere"),
    "wrap-break-word": V("wrap-break-word"),
    "wrap-normal": V("wrap-normal"),
    "normal-nums": V("normal-nums"),
    ordinal: V("ordinal"),
    "slashed-zero": V("slashed-zero"),
    "lining-nums": V("lining-nums"),
    "oldstyle-nums": V("oldstyle-nums"),
    "proportional-nums": V("proportional-nums"),
    "tabular-nums": V("tabular-nums"),
    "diagonal-fractions": V("diagonal-fractions"),
    "stacked-fractions": V("stacked-fractions"),
    "list-inside": V("list:inside"),
    "list-outside": V("list:outside"),
    // borders & effects
    "ring-inset": V("ring-inset"),
    "outline-hidden": V("outline:hidden"),
    "outline-none": V("outline:none"),
    "divide-x-reverse": V("divide-x:reverse"),
    "divide-y-reverse": V("divide-y:reverse"),
    "space-x-reverse": V("space-x:reverse"),
    "space-y-reverse": V("space-y:reverse"),
    "filter-none": V("filter:none"),
    "backdrop-filter-none": V("backdrop-filter:none"),
    "transform-none": V("transform-none"),
    "transform-gpu": V("transform-gpu"),
    "transform-cpu": V("transform-cpu"),
    "transform-flat": V("transform-style:flat"),
    "transform-3d": V("transform-style:preserve-3d"),
    "transform-content": V("transform-box:content"),
    "transform-border": V("transform-box:border"),
    "transform-fill": V("transform-box:fill"),
    "transform-stroke": V("transform-box:stroke"),
    "transform-view": V("transform-box:view"),
    "backface-visible": V("backface:visible"),
    "backface-hidden": V("backface:hidden"),
    "scale-3d": V("scale-3d"),
    "translate-3d": V("translate-z:0"),
    "transition-discrete": V("transition-behavior:allow-discrete"),
    "transition-normal": V("transition-behavior:normal"),
    // interactivity
    resize: V("resize:both"),
    "snap-mandatory": V("snap-mandatory"),
    "snap-proximity": V("snap-proximity"),
    "snap-start": V("snap-align:start"),
    "snap-end": V("snap-align:end"),
    "snap-center": V("snap-align:center"),
    "snap-align-none": V("snap-align:none"),
    "snap-normal": V("snap-stop:normal"),
    "snap-always": V("snap-stop:always"),
    "scroll-auto": V("scroll:auto"),
    "scroll-smooth": V("scroll:smooth"),
    "field-sizing-content": V("field-sizing:content"),
    "field-sizing-fixed": V("field-sizing:fixed"),
    "forced-color-adjust-auto": V("forced-color:auto"),
    "forced-color-adjust-none": V("forced-color:none"),
    "pointer-events-none": V("pointer-events:none"),
    "pointer-events-auto": V("pointer-events:auto"),
    "appearance-none": V("appearance:none"),
    "appearance-auto": V("appearance:auto"),
    "@container": L("container-type:inline"),
    "@container-normal": L("container-type:normal"),
    "bg-none": V("bg-image:none"),
    "bg-fixed": V("bg-attachment:fixed"),
    "bg-local": V("bg-attachment:local"),
    "bg-scroll": V("bg-attachment:scroll"),
    "bg-repeat": V("bg-repeat:repeat"),
    "bg-no-repeat": V("bg-repeat:no-repeat"),
    "bg-repeat-x": V("bg-repeat:repeat-x"),
    "bg-repeat-y": V("bg-repeat:repeat-y"),
    "bg-repeat-round": V("bg-repeat:round"),
    "bg-repeat-space": V("bg-repeat:space"),
    "bg-auto": V("bg-size:auto"),
    "bg-cover": V("bg-size:cover"),
    "bg-contain": V("bg-size:contain"),
    "bg-radial": V("bg-image:radial"),
    "bg-conic": V("bg-image:conic"),
    "via-none": V("via:transparent"),
    "mask-none": V("mask-image:none"),
    "mask-add": V("mask-composite:add"),
    "mask-subtract": V("mask-composite:subtract"),
    "mask-intersect": V("mask-composite:intersect"),
    "mask-exclude": V("mask-composite:exclude"),
    "mask-alpha": V("mask-mode:alpha"),
    "mask-luminance": V("mask-mode:luminance"),
    "mask-match": V("mask-mode:match-source"),
    "mask-type-alpha": V("mask-type:alpha"),
    "mask-type-luminance": V("mask-type:luminance"),
    "mask-auto": V("mask-size:auto"),
    "mask-cover": V("mask-size:cover"),
    "mask-contain": V("mask-size:contain"),
    "mask-repeat": V("mask-repeat:repeat"),
    "mask-no-repeat": V("mask-repeat:no-repeat"),
    "mask-repeat-x": V("mask-repeat:repeat-x"),
    "mask-repeat-y": V("mask-repeat:repeat-y"),
    "mask-repeat-round": V("mask-repeat:round"),
    "mask-repeat-space": V("mask-repeat:space"),
    "mask-no-clip": V("mask-clip:no-clip"),
    "mask-circle": V("mask-radial-shape:circle"),
    "mask-ellipse": V("mask-radial-shape:ellipse")
  };
  for (const box of ["border", "padding", "content", "fill", "stroke", "view"]) {
    STATIC[`mask-clip-${box}`] = V(`mask-clip:${box}`);
    STATIC[`mask-origin-${box}`] = V(`mask-origin:${box}`);
  }
  for (const [tw, ss] of Object.entries(POSITIONS)) {
    STATIC[`bg-${tw}`] = V(`bg-pos:${ss}`);
    STATIC[`object-${tw}`] = L(`object-pos:${ss}`);
    STATIC[`mask-${tw}`] = V(`mask-position:${ss}`);
    STATIC[`mask-radial-at-${tw}`] = V(`mask-radial-at:${ss}`);
  }
  for (const s of ["closest-side", "farthest-side", "closest-corner", "farthest-corner"]) STATIC[`mask-radial-${s}`] = V(`mask-radial-size:${s}`);
  var F = {};
  var def = (roots, fn) => {
    for (const r of [].concat(roots)) F[r] = fn;
  };
  for (const [tw, ss] of Object.entries({ inset: "inset", "inset-x": "inset-x", "inset-y": "inset-y", top: "top", right: "right", bottom: "bottom", left: "left", start: "inset-s", end: "inset-e", "inset-s": "inset-s", "inset-e": "inset-e", "inset-bs": "inset-bs", "inset-be": "inset-be" })) {
    def(tw, (v, x, neg) => {
      const t = spacing(v, x, { neg, keywords: INSET_KEYWORDS });
      return t && L(`${ss}:${t}`);
    });
  }
  def("z", (v, x, neg) => v === "auto" && !neg ? L("z:auto") : ((t) => t && L(`z:${t}`))(number(v, { neg, int: true })));
  def("order", (v, x, neg) => ["first", "last", "none"].includes(v) && !neg ? L(`order:${v}`) : ((t) => t && L(`order:${t}`))(number(v, { neg, int: true })));
  for (const axis of ["col", "row"]) {
    def(axis, (v, x, neg) => {
      if (neg) return ((t2) => t2 && L(`${axis}:${t2}`))(number(v, { neg, int: true }));
      if (v === "auto") return L(`${axis}:auto`);
      if (v === "span-full") return L(`${axis}:full`);
      const m = /^span-(\d+)$/.exec(v);
      if (m) return L(`${axis}:span-${m[1]}`);
      const t = number(v, { int: true });
      return t && L(`${axis}:${t}`);
    });
    def(`${axis}-span`, (v, x, neg) => neg ? null : v === "full" ? L(`${axis}-span:full`) : ((t) => t && L(`${axis}-span:${t}`))(number(v, { int: true })));
    for (const edge of ["start", "end"]) {
      def(`${axis}-${edge}`, (v, x, neg) => v === "auto" && !neg ? L(`[grid-${axis === "col" ? "column" : "row"}-${edge}:auto]`) : ((t) => t && L(`${axis}-${edge}:${t}`))(number(v, { neg, int: true })));
    }
    def(`grid-${axis === "col" ? "cols" : "rows"}`, (v, x, neg) => {
      if (neg) return null;
      const key = `grid-${axis === "col" ? "cols" : "rows"}`;
      if (["none", "subgrid"].includes(v)) return L(`${key}:${v}`);
      const t = number(v, { int: true });
      return t && L(`${key}:${t}`);
    });
    def(`auto-${axis === "col" ? "cols" : "rows"}`, (v, x, neg) => {
      const key = `auto-${axis === "col" ? "cols" : "rows"}`;
      if (neg) return null;
      if (["auto", "min", "max", "fr"].includes(v)) return L(`${key}:${v}`);
      const p = parseValue(v);
      return p && p.arb !== void 0 ? L(`${key}:${arbToken(p.arb)}`) : null;
    });
  }
  def("flex", (v, x, neg) => {
    if (neg) return null;
    if (["1", "auto", "initial", "none"].includes(v)) return L(`flex:${v}`);
    if (INT.test(v)) return L(`flex:${v}`);
    if (FRACTION.test(v)) return L(`[flex:calc(${v}*100%)]`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? L(`flex:${arbToken(p.arb)}`) : null;
  });
  def(["grow", "flex-grow"], (v, x, neg) => neg ? null : v === "0" ? L("grow-0") : ((t) => t && L(`[flex-grow:${t.replace(/^\[|\]$/g, "")}]`))(number(v)));
  def(["shrink", "flex-shrink"], (v, x, neg) => neg ? null : v === "0" ? L("shrink-0") : ((t) => t && L(`[flex-shrink:${t.replace(/^\[|\]$/g, "")}]`))(number(v)));
  def("basis", (v, x, neg) => neg ? null : ((t) => t && L(`basis:${t}`))(spacing(v, x, { keywords: { full: "full", auto: "auto" }, container: true })));
  def("columns", (v, x, neg) => {
    if (neg) return null;
    if (v === "auto") return L("cols:auto");
    if (INT.test(v)) return L(`cols:${v}`);
    if (CONTAINER.has(v)) return L(`cols:tw-${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? L(`cols:${arbToken(p.arb)}`) : null;
  });
  def("aspect", (v, x, neg) => {
    if (neg) return null;
    if (["square", "video", "auto"].includes(v)) return L(`aspect:${v}`);
    if (FRACTION.test(v)) return L(`aspect:${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? L(`aspect:${arbToken(p.arb)}`) : null;
  });
  def("object", (v) => {
    if (["contain", "cover", "fill", "none", "scale-down"].includes(v)) return L(`object:${v}`);
    if (POSITIONS[v]) return L(`object-pos:${POSITIONS[v]}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? L(`object-pos:${arbToken(p.arb)}`) : null;
  });
  for (const k of ["overflow", "overflow-x", "overflow-y"]) def(k, (v) => ["auto", "hidden", "clip", "visible", "scroll"].includes(v) ? L(`${k}:${v}`) : null);
  for (const k of ["overscroll", "overscroll-x", "overscroll-y"]) def(k, (v) => ["auto", "contain", "none"].includes(v) ? L(`${k}:${v}`) : null);
  def("float", (v) => ["left", "right", "none", "start", "end"].includes(v) ? L(`float:${v}`) : null);
  def("clear", (v) => ["left", "right", "both", "none", "start", "end"].includes(v) ? L(`clear:${v}`) : null);
  for (const k of ["justify", "items", "self", "content", "justify-items", "justify-self", "place-content", "place-items", "place-self"]) {
    def(k, (v, x, neg) => {
      if (neg) return null;
      if (k === "content" && (v === "none" || /^[[(]/.test(v))) {
        if (v === "none") return V("content:none");
        const p = parseValue(v);
        return p && p.arb !== void 0 ? V(`content:${arbToken(p.arb)}`) : null;
      }
      if (k === "justify-self" && (v === "start" || v === "end")) return L(`justify-self:flex-${v}`);
      if (ALIGN_VALUES.includes(v) || v === "auto") return L(`${k}:${v}`);
      return null;
    });
  }
  for (const k of ["break-before", "break-after", "break-inside"]) def(k, (v) => /^[a-z-]+$/.test(v) ? L(`${k}:${v}`) : null);
  def("border-spacing", (v, x, neg) => neg ? null : ((t) => t && L(`border-spacing:${t}`))(spacing(v, x)));
  def("border-spacing-x", (v, x, neg) => neg ? null : ((t) => t && L(`border-spacing-x:${t}`))(spacing(v, x)));
  def("border-spacing-y", (v, x, neg) => neg ? null : ((t) => t && L(`border-spacing-y:${t}`))(spacing(v, x)));
  def("@container", (v) => /^[a-zA-Z][\w-]*$/.test(v) ? [L("container-type:inline"), L(`container-name:${v}`)] : null);
  for (const [tw, side] of Object.entries({ p: "", px: "x", py: "y", pt: "t", pr: "r", pb: "b", pl: "l", ps: "s", pe: "e", pbs: "bs", pbe: "be" })) {
    def(tw, (v, x, neg) => neg ? null : ((t) => t && S(`p${SIDES[side]}:${t}`))(spacing(v, x, { fractions: false })));
  }
  for (const [tw, side] of Object.entries({ m: "", mx: "x", my: "y", mt: "t", mr: "r", mb: "b", ml: "l", ms: "s", me: "e", mbs: "bs", mbe: "be" })) {
    def(tw, (v, x, neg) => ((t) => t && S(`m${SIDES[side]}:${t}`))(spacing(v, x, { neg, fractions: false, keywords: { auto: neg ? null : "auto" } })));
  }
  for (const [tw, ss] of Object.entries({ gap: "g", "gap-x": "g-x", "gap-y": "g-y" })) {
    def(tw, (v, x, neg) => neg ? null : ((t) => t && S(`${ss}:${t}`))(spacing(v, x, { fractions: false })));
  }
  var WIDTH_LIKE = ["w", "min-w", "max-w", "size", "inline", "min-inline", "max-inline"];
  for (const k of [...WIDTH_LIKE, "h", "min-h", "max-h", "block", "min-block", "max-block"]) {
    def(k, (v, x, neg) => {
      if (neg) return null;
      if (k === "max-w" && v === "prose") return S("max-w:[65ch]");
      const m = /^screen-(sm|md|lg|xl|2xl)$/.exec(v);
      if (m && k.startsWith("max")) return S(`${k}:[${BREAKPOINT[m[1]]}]`);
      const t = spacing(v, x, { keywords: SIZE_KEYWORDS, container: WIDTH_LIKE.includes(k) });
      return t && S(`${k}:${t}`);
    });
  }
  for (const axis of ["x", "y"]) {
    def(`space-${axis}`, (v, x, neg) => ((t) => t && V(`space-${axis}:${t}`))(spacing(v, x, { neg, fractions: false })));
  }
  def("text", (v, x, neg) => {
    if (neg) return null;
    if (["left", "center", "right", "justify", "start", "end"].includes(v)) return V(`text:${v}`);
    const [size, lh] = splitModifier(v);
    if (inTheme("fontSize", size)) return V(`text-size:${size}`);
    if (TEXT_SIZES.has(size)) {
      const out = [V(`text-size:${x ? `tw-${size}` : FONT_SIZE_SEMANTIC[size]}`)];
      if (lh !== null) {
        const l = leading(lh, x);
        if (!l) return null;
        out.push(V(`leading:${l}`));
      }
      return out.length === 1 ? out[0] : out;
    }
    const c = color(v);
    if (c) return V(`text:${c}`);
    const p = parseValue(size);
    if (p && p.arb !== void 0 && isLengthArb(p)) {
      const out = [V(`text-size:${arbToken(p.arb)}`)];
      if (lh !== null) {
        const l = leading(lh, x);
        if (!l) return null;
        out.push(V(`leading:${l}`));
      }
      return out.length === 1 ? out[0] : out;
    }
    return null;
  });
  function leading(v) {
    if (LEADING.has(v)) return v;
    if (NUM2.test(v)) return `tw-${v}`;
    if (v === "px") return "[1px]";
    const p = parseValue(v);
    return p && p.arb !== void 0 ? arbToken(p.arb) : null;
  }
  def("leading", (v, x, neg) => neg ? null : ((t) => t && V(`leading:${t}`))(leading(v, x)));
  def("tracking", (v, x, neg) => {
    if (TRACKING.has(v)) return V(`tracking:${neg ? "-" : ""}${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`tracking:${neg ? negArb(p.arb) : arbToken(p.arb)}`) : null;
  });
  def("font", (v, x, neg) => {
    if (neg) return null;
    if (WEIGHTS.has(v)) return V(`font:tw-${v}`);
    if (inTheme("fontFamily", v)) return V(`font-family:${v}`);
    if (["sans", "serif", "mono"].includes(v)) return V(`font:${v}`);
    const p = parseValue(v);
    if (!p || p.arb === void 0) return null;
    if (p.hint === "number" || /^\d+$/.test(p.arb)) return V(`font:${arbToken(p.arb)}`);
    return V(`font-family:${arbToken(p.arb)}`);
  });
  def("font-stretch", (v) => {
    if (/^\d+%$/.test(v)) return V(`font-stretch:${v.slice(0, -1)}`);
    if (/^[a-z-]+$/.test(v)) return V(`font-stretch:${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`font-stretch:${arbToken(p.arb)}`) : null;
  });
  def("font-features", (v) => {
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`font-features:${arbToken(p.arb)}`) : null;
  });
  def("decoration", (v, x, neg) => {
    if (neg) return null;
    if (["solid", "double", "dotted", "dashed", "wavy"].includes(v)) return V(`decoration-${v}`);
    if (["auto", "from-font"].includes(v)) return V(`decoration-thickness:${v}`);
    if (INT.test(v)) return V(`decoration-thickness:${v}`);
    const c = color(v);
    if (c) return V(`decoration:${c}`);
    const p = parseValue(v);
    if (p && p.arb !== void 0 && isLengthArb(p)) return V(`decoration-thickness:${arbToken(p.arb)}`);
    return null;
  });
  def("underline-offset", (v, x, neg) => v === "auto" && !neg ? V("underline-offset:auto") : ((t) => t && V(`underline-offset:${t}`))(number(v, { neg })));
  def("indent", (v, x, neg) => ((t) => t && V(`indent:${t}`))(spacing(v, x, { neg, fractions: false })));
  def("align", (v) => ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super"].includes(v) ? V(`align:${v}`) : ((p) => p && p.arb !== void 0 ? V(`[vertical-align:${p.arb}]`) : null)(parseValue(v)));
  def("whitespace", (v) => ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"].includes(v) ? V(`whitespace:${v}`) : null);
  def("hyphens", (v) => ["none", "manual", "auto"].includes(v) ? V(`hyphens:${v}`) : null);
  def("line-clamp", (v, x, neg) => neg ? null : v === "none" ? V("line-clamp:none") : ((t) => t && V(`line-clamp:${t}`))(number(v, { int: true })));
  def("list", (v) => {
    if (["inside", "outside"].includes(v)) return V(`list:${v}`);
    if (/^[a-z-]+$/.test(v)) return V(`list:${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`list:${arbToken(p.arb)}`) : null;
  });
  def("list-image", (v) => v === "none" ? V("list-image:none") : ((p) => p && p.arb !== void 0 ? V(`list-image:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("tab", (v) => ((t) => t && V(`tab-size:${t}`))(number(v, { int: true })));
  def("placeholder", (v) => ((c) => c && V(`placeholder:text:${c}`))(color(v)));
  def("bg", (v, x, neg) => {
    if (neg) return null;
    const c = color(v);
    if (c) return V(`bg:${c}`);
    const p = parseValue(v);
    if (!p || p.arb === void 0) return null;
    const val = plain(p.arb);
    if (p.hint === "url" || p.hint === "image" || /^(url\(|(repeating-)?(linear|radial|conic)-gradient\(|image-set\()/.test(val)) return V(`bg-image:${arbToken(p.arb)}`);
    if (p.hint === "position") return V(`bg-pos:${arbToken(p.arb)}`);
    if (p.hint === "length" || p.hint === "size" || p.hint === "bg-size") return V(`bg-size:${arbToken(p.arb)}`);
    return V(`bg:${arbToken(p.arb)}`);
  });
  def("bg-size", (v) => ((p) => p && p.arb !== void 0 ? V(`bg-size:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("bg-position", (v) => ((p) => p && p.arb !== void 0 ? V(`bg-pos:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("bg-linear", (v, x, neg) => {
    const m = /^to-(t|tr|r|br|b|bl|l|tl)$/.exec(v);
    if (m && !neg) return V(`bg-image:linear-to-${m[1]}`);
    if (INT.test(v)) return V(`bg-image:linear-${neg ? "-" : ""}${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 && !neg ? V(`bg-image:gradient-${arbToken(p.arb)}`) : null;
  });
  def("bg-radial", (v, x, neg) => ((p) => p && p.arb !== void 0 && !neg ? V(`bg-image:radial-${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("bg-conic", (v, x, neg) => {
    if (INT.test(v)) return V(`bg-image:conic-${neg ? "-" : ""}${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 && !neg ? V(`bg-image:conic-${arbToken(p.arb)}`) : null;
  });
  def("bg-gradient-to", (v) => /^(t|tr|r|br|b|bl|l|tl)$/.test(v) ? V(`bg-image:gradient-to-${v}`) : null);
  for (const stop of ["from", "via", "to"]) {
    def(stop, (v, x, neg) => {
      if (neg) return null;
      if (/^\d+(\.\d+)?%$/.test(v)) return V(`${stop}-pos:${v.slice(0, -1)}`);
      const c = color(v);
      if (c) return V(`${stop}:${c}`);
      const p = parseValue(v);
      if (p && p.arb !== void 0 && (p.hint === "length" || p.hint === "percentage" || /^\d+(\.\d+)?(%|px|rem|em)$/.test(p.arb))) return V(`${stop}-pos:${arbToken(p.arb)}`);
      return null;
    });
  }
  def("bg-blend", (v) => BLEND.includes(v) ? V(`bg-blend:${v}`) : null);
  def("mix-blend", (v) => BLEND.includes(v) ? V(`mix-blend:${v}`) : null);
  def("bg-clip", (v) => ["text", "border", "padding", "content"].includes(v) ? V(`bg-clip:${v}`) : null);
  def("bg-origin", (v) => ["border", "padding", "content"].includes(v) ? V(`bg-origin:${v}`) : null);
  function borderWidth(v, x) {
    if (v === "") return x ? "1" : "thin";
    if (INT.test(v)) return x ? v : { 0: "none", 1: "thin", 2: "regular", 3: "thick", 4: "tiny", 8: "small" }[v] || v;
    const p = parseValue(v);
    if (p && p.arb !== void 0 && isLengthArb(p)) return arbToken(p.arb);
    return null;
  }
  for (const [twSide, ssSide] of Object.entries(SIDES)) {
    const root = `border${twSide ? `-${twSide}` : ""}`;
    def(root, (v, x, neg) => {
      if (neg) return null;
      if (LINE_STYLES.includes(v) && !twSide) return V(`border-style:${v}`);
      const w = borderWidth(v, x);
      if (w !== null) {
        if (twSide === "x" || twSide === "y") return V(`border${ssSide}-w:${w}`);
        return V(`border${ssSide}-w:${w}`);
      }
      const c = color(v);
      return c ? V(`border${ssSide}:${c}`) : null;
    });
  }
  def("divide", (v, x, neg) => {
    if (neg) return null;
    if (LINE_STYLES.includes(v)) return V(`divide-style:${v}`);
    const c = color(v);
    return c ? V(`divide:${c}`) : null;
  });
  for (const axis of ["x", "y"]) {
    def(`divide-${axis}`, (v, x, neg) => {
      if (neg) return null;
      const w = borderWidth(v, x);
      if (w !== null) return V(`divide-${axis}-w:${w}`);
      const c = color(v);
      return c ? V(`divide-${axis}:${c}`) : null;
    });
  }
  for (const corner of ["", "s", "e", "t", "r", "b", "l", "ss", "se", "ee", "es", "tl", "tr", "br", "bl"]) {
    const root = `rounded${corner ? `-${corner}` : ""}`;
    def(root, (v, x, neg) => {
      if (neg) return null;
      const table = x ? RADIUS_EXACT : RADIUS_SEMANTIC;
      let t = Object.prototype.hasOwnProperty.call(table, v) ? table[v] : inTheme("radius", v) ? v : null;
      if (t === null) {
        const p = parseValue(v);
        if (!p || p.arb === void 0) return null;
        t = arbToken(p.arb);
      }
      return V(`${root}:${t}`);
    });
  }
  def("outline", (v, x, neg) => {
    if (neg) return null;
    if (v === "") return V(`outline-w:${x ? "1" : "thin"}`);
    if (["solid", "dashed", "dotted", "double"].includes(v)) return V(`outline-style:${v}`);
    if (v === "hidden") return V("outline:hidden");
    if (v === "none") return V("outline:none");
    const w = INT.test(v) ? v : null;
    if (w !== null) return V(`outline-w:${w}`);
    const c = color(v);
    if (c) return V(`outline:${c}`);
    const p = parseValue(v);
    if (p && p.arb !== void 0 && isLengthArb(p)) return V(`outline-w:${arbToken(p.arb)}`);
    return null;
  });
  def("outline-offset", (v, x, neg) => ((t) => t && V(`outline-offset:${t}`))(number(v, { neg })));
  function shadowLike(prefix, sizes, colorPrefix) {
    return (v, x, neg) => {
      if (neg) return null;
      if (v === "initial") return V(`${colorPrefix}:initial`);
      const [size] = splitModifier(v);
      if (Object.prototype.hasOwnProperty.call(sizes, size) && size === v) {
        const t = sizes[size];
        return t === null ? null : V(`${prefix}:${t}`);
      }
      const c = color(v);
      if (c) return V(`${colorPrefix}:${c}`);
      const p = parseValue(v);
      if (!p || p.arb === void 0) return null;
      if (isColorArb(p)) return V(`${colorPrefix}:${arbToken(p.arb)}`);
      return V(`${prefix}:${arbToken(p.arb)}`);
    };
  }
  F.shadow = (v, x, neg) => inTheme("shadow", v) ? V(`shadow:${v}`) : shadowLike("shadow", x ? SHADOW_EXACT : SHADOW_SEMANTIC, "shadow-color")(v, x, neg);
  def("inset-shadow", shadowLike("inset-shadow", { "": "tw-sm", "2xs": "tw-2xs", xs: "tw-xs", sm: "tw-sm", none: "none" }, "inset-shadow-color"));
  def("text-shadow", shadowLike("text-shadow", { "": "tw-md", "2xs": "tw-2xs", xs: "tw-xs", sm: "tw-sm", md: "tw-md", lg: "tw-lg", none: "none" }, "text-shadow-color"));
  F["drop-shadow"] = (v, x, neg) => shadowLike("drop-shadow", x ? { "": "tw-sm", xs: "tw-xs", sm: "tw-sm", md: "tw-md", lg: "tw-lg", xl: "tw-xl", "2xl": "tw-2xl", none: "none" } : { "": "small", xs: "tiny", sm: "small", md: "medium", lg: "big", xl: "giant", "2xl": "giant", none: "none" }, "drop-shadow-color")(v, x, neg);
  function ringLike(prefix, colorPrefix) {
    return (v, x, neg) => {
      if (neg) return null;
      if (v === "") return V(`${prefix}:1`);
      if (INT.test(v)) return V(`${prefix}:${v}`);
      const c = color(v);
      if (c) return V(`${colorPrefix}:${c}`);
      const p = parseValue(v);
      if (!p || p.arb === void 0) return null;
      return V(isColorArb(p) ? `${colorPrefix}:${arbToken(p.arb)}` : `${prefix}:${arbToken(p.arb)}`);
    };
  }
  def("ring", ringLike("ring", "ring-color"));
  def("inset-ring", ringLike("inset-ring", "inset-ring-color"));
  def("ring-offset", (v, x, neg) => {
    if (neg) return null;
    if (INT.test(v)) return V(`ring-offset:${v}`);
    const c = color(v);
    if (c) return V(`ring-offset-color:${c}`);
    const p = parseValue(v);
    if (!p || p.arb === void 0) return null;
    return V(isColorArb(p) ? `ring-offset-color:${arbToken(p.arb)}` : `ring-offset:${arbToken(p.arb)}`);
  });
  def("opacity", (v, x, neg) => neg ? null : ((t) => t && V(`opacity:${t}`))(number(v)));
  for (const pre of ["", "backdrop-"]) {
    def(`${pre}blur`, (v, x, neg) => {
      if (neg) return null;
      if (v === "none") return V(`${pre}blur:none`);
      if (v === "") return V(`${pre}blur:${x ? "tw-sm" : "medium"}`);
      if (["xs", "sm", "md", "lg", "xl", "2xl", "3xl"].includes(v)) return V(`${pre}blur:${x ? `tw-${v}` : BLUR_SEMANTIC[v]}`);
      const p = parseValue(v);
      return p && p.arb !== void 0 ? V(`${pre}blur:${arbToken(p.arb)}`) : null;
    });
    for (const f of ["brightness", "contrast", "saturate"]) {
      def(`${pre}${f}`, (v, x, neg) => neg ? null : ((t) => t && V(`${pre}${f}:${t}`))(number(v)));
    }
    for (const f of ["grayscale", "invert", "sepia"]) {
      def(`${pre}${f}`, (v, x, neg) => neg ? null : v === "" ? V(`${pre}${f}:100`) : ((t) => t && V(`${pre}${f}:${t}`))(number(v)));
    }
    def(`${pre}hue-rotate`, (v, x, neg) => ((t) => t && V(`${pre}hue-rotate:${t}`))(number(v, { neg })));
  }
  def("backdrop-opacity", (v, x, neg) => neg ? null : ((t) => t && V(`backdrop-opacity:${t}`))(number(v)));
  def("filter", (v) => v === "none" ? V("filter:none") : ((p) => p && p.arb !== void 0 ? V(`filter:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("backdrop-filter", (v) => v === "none" ? V("backdrop-filter:none") : ((p) => p && p.arb !== void 0 ? V(`backdrop-filter:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("transition", (v, x, neg) => {
    if (neg) return null;
    if (v === "") return V("transition:DEFAULT");
    if (["all", "colors", "opacity", "shadow", "transform", "none"].includes(v)) return V(`transition:${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`[transition-property:${p.arb}]`) : null;
  });
  def("duration", (v, x, neg) => neg ? null : v === "initial" ? V("[transition-duration:initial]") : ((t) => t && V(`duration:${t}`))(number(v)));
  def("delay", (v, x, neg) => neg ? null : ((t) => t && V(`delay:${t}`))(number(v)));
  def("ease", (v) => v === "initial" ? V("[transition-timing-function:initial]") : ["linear", "in", "out", "in-out"].includes(v) ? V(`ease:${v}`) : ((p) => p && p.arb !== void 0 ? V(`ease:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("animate", (v) => ["none", "spin", "ping", "pulse", "bounce"].includes(v) ? V(`animate:${v}`) : ((p) => p && p.arb !== void 0 ? V(`animate:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("will-change", (v) => {
    const map = { auto: "auto", scroll: "scroll", contents: "contents", transform: "transform" };
    if (map[v]) return V(`will-change:${map[v]}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`will-change:${arbToken(p.arb)}`) : null;
  });
  var TRANSLATE_KW = { full: "full", px: null };
  for (const [tw, ss] of Object.entries({ translate: "translate", "translate-x": "translate-x", "translate-y": "translate-y", "translate-z": "translate-z" })) {
    def(tw, (v, x, neg) => {
      if (v === "none" && !neg && tw === "translate") return V("translate:none");
      if (v === "px") return V(`${ss}:${neg ? "-" : ""}${x ? "tw-px" : "thin"}`);
      const t = spacing(v, x, { neg, keywords: TRANSLATE_KW, fractions: tw !== "translate-z" });
      return t && V(`${ss}:${t}`);
    });
  }
  for (const k of ["scale", "scale-x", "scale-y", "scale-z"]) {
    def(k, (v, x, neg) => v === "none" && k === "scale" && !neg ? V("scale:none") : ((t) => t && V(`${k}:${t}`))(number(v, { neg })));
  }
  for (const k of ["rotate", "rotate-x", "rotate-y", "rotate-z"]) {
    def(k, (v, x, neg) => v === "none" && k === "rotate" && !neg ? V("rotate:none") : ((t) => t && V(`${k}:${t}`))(number(v, { neg })));
  }
  for (const k of ["skew", "skew-x", "skew-y"]) def(k, (v, x, neg) => ((t) => t && V(`${k}:${t}`))(number(v, { neg })));
  def("transform", (v) => v === "" ? V("transform-cpu") : ((p) => p && p.arb !== void 0 ? V(`[transform:${p.arb}]`) : null)(parseValue(v)));
  def("origin", (v) => {
    const map = { center: "center", top: "top", "top-right": "top-right", right: "right", "bottom-right": "bottom-right", bottom: "bottom", "bottom-left": "bottom-left", left: "left", "top-left": "top-left" };
    if (map[v]) return V(`origin:${map[v]}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`origin:${arbToken(p.arb)}`) : null;
  });
  def("perspective", (v) => {
    if (PERSPECTIVE.has(v)) return V(`perspective:${v}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`perspective:${arbToken(p.arb)}`) : null;
  });
  def("perspective-origin", (v) => {
    if (POSITIONS[v]) return V(`perspective-origin:${POSITIONS[v]}`);
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`perspective-origin:${arbToken(p.arb)}`) : null;
  });
  def("zoom", (v, x, neg) => neg ? null : ((t) => t && V(`zoom:${t}`))(number(v)));
  def("accent", (v) => v === "auto" ? V("accent:auto") : ((c) => c && V(`accent:${c}`))(color(v)));
  def("caret", (v) => ((c) => c && V(`caret:${c}`))(color(v)));
  def("cursor", (v) => /^[a-z-]+$/.test(v) ? V(`cursor:${v}`) : ((p) => p && p.arb !== void 0 ? V(`cursor:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("touch", (v) => ["auto", "none", "manipulation", "pan-x", "pan-left", "pan-right", "pan-y", "pan-up", "pan-down", "pinch-zoom"].includes(v) ? V(`touch:${v}`) : null);
  def("select", (v) => ["none", "text", "all", "auto"].includes(v) ? V(`select:${v}`) : null);
  def("resize", (v) => ["none", "x", "y"].includes(v) ? V(`resize:${v}`) : null);
  def("scheme", (v) => ["normal", "dark", "light", "light-dark", "only-dark", "only-light"].includes(v) ? V(`color-scheme:${v}`) : null);
  def("snap", (v) => ["none", "x", "y", "both"].includes(v) ? V(`snap-axis:${v}`) : null);
  def("scrollbar", (v) => {
    if (["auto", "thin", "none"].includes(v)) return V(`scrollbar:${v}`);
    return null;
  });
  def("scrollbar-gutter", (v) => ["auto", "stable", "both"].includes(v) ? V(`scrollbar-gutter:${v}`) : null);
  def("scrollbar-thumb", (v) => ((c) => c && V(`scrollbar-thumb:${c}`))(color(v)));
  def("scrollbar-track", (v) => ((c) => c && V(`scrollbar-track:${c}`))(color(v)));
  for (const [tw, side] of Object.entries({ "": "", x: "x", y: "y", t: "t", r: "r", b: "b", l: "l", s: "s", e: "e", bs: "bs", be: "be" })) {
    def(`scroll-m${tw}`, (v, x, neg) => ((t) => t && V(`scroll-m${side ? `-${side}` : ""}:${t}`))(spacing(v, x, { neg, fractions: false })));
    def(`scroll-p${tw}`, (v, x, neg) => neg ? null : ((t) => t && V(`scroll-p${side ? `-${side}` : ""}:${t}`))(spacing(v, x, { fractions: false })));
  }
  def("contain", (v) => ["none", "content", "strict", "size", "inline-size", "layout", "paint", "style"].includes(v) ? V(`contain:${v}`) : ((p) => p && p.arb !== void 0 ? V(`contain:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("fill", (v) => v === "none" ? V("fill:none") : ((c) => c && V(`fill:${c}`))(color(v)));
  def("stroke", (v, x, neg) => {
    if (neg) return null;
    if (v === "none") return V("stroke:none");
    if (NUM2.test(v)) return V(`stroke-w:${v}`);
    const c = color(v);
    if (c) return V(`stroke:${c}`);
    const p = parseValue(v);
    if (p && p.arb !== void 0) return V(isLengthArb(p) ? `stroke-w:${arbToken(p.arb)}` : `stroke:${arbToken(p.arb)}`);
    return null;
  });
  def("mask", (v) => {
    const p = parseValue(v);
    return p && p.arb !== void 0 ? V(`mask-image:${arbToken(p.arb)}`) : null;
  });
  def("mask-size", (v) => ((p) => p && p.arb !== void 0 ? V(`mask-size:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("mask-position", (v) => ((p) => p && p.arb !== void 0 ? V(`mask-position:${arbToken(p.arb)}`) : null)(parseValue(v)));
  function maskStop(v, x) {
    if (/^\d+(\.\d+)?%$/.test(v)) return { pos: v.slice(0, -1) + "%" };
    if (NUM2.test(v)) return { pos: x ? `tw-${v}` : `tw-${v}` };
    const c = color(v);
    if (c) return { color: c };
    const p = parseValue(v);
    if (!p || p.arb === void 0) return null;
    return isColorArb(p) ? { color: arbToken(p.arb) } : { pos: arbToken(p.arb) };
  }
  for (const edge of ["t", "r", "b", "l", "x", "y", "linear", "radial", "conic"]) {
    for (const end of ["from", "to"]) {
      def(`mask-${edge}-${end}`, (v, x, neg) => {
        if (neg) return null;
        const s = maskStop(v, x);
        if (!s) return null;
        return s.color !== void 0 ? V(`mask-${edge}-${end}-color:${s.color}`) : V(`mask-${edge}-${end}:${s.pos.replace(/%$/, "")}`);
      });
    }
  }
  for (const k of ["mask-linear", "mask-conic"]) {
    def(k, (v, x, neg) => {
      if (INT.test(v)) return V(`${k}:${neg ? "-" : ""}${v}`);
      const p = parseValue(v);
      return p && p.arb !== void 0 && !neg ? V(`${k}:${arbToken(p.arb)}`) : null;
    });
  }
  def("mask-radial", (v) => ((p) => p && p.arb !== void 0 ? V(`mask-radial:${arbToken(p.arb)}`) : null)(parseValue(v)));
  def("mask-radial-at", (v) => ((p) => p && p.arb !== void 0 ? V(`mask-radial-at:${arbToken(p.arb)}`) : null)(parseValue(v)));
  function convertTailwind(base, exact, theme) {
    if (!base) return null;
    THEME = theme || {};
    const neg = base.startsWith("-");
    const b = neg ? base.slice(1) : base;
    if (!neg && inTheme("utilities", b)) return V(b);
    if (THEME.functionalUtilities) {
      for (const p of THEME.functionalUtilities) {
        if (b.startsWith(`${p}-`)) {
          const pv = parseValue(b.slice(p.length + 1));
          if (pv) return V(`${p}:${pv.arb !== void 0 ? arbToken(pv.arb) : pv.name}`);
        }
      }
    }
    if (!neg && Object.prototype.hasOwnProperty.call(STATIC, b)) return STATIC[b];
    const cut = b.search(/[[(]/);
    const head = cut === -1 ? b : b.slice(0, cut);
    const parts = head.split("-");
    for (let i = parts.length; i >= 1; i--) {
      const root = parts.slice(0, i).join("-");
      const handler = F[root];
      if (!handler) continue;
      let value = b.slice(root.length);
      if (value && !value.startsWith("-")) continue;
      value = value.slice(1);
      if (!value && b.length !== root.length) continue;
      const res = handler(value, !!exact, neg, root);
      if (res) return res;
    }
    return null;
  }

  // src/converter/html.js
  var RAW_TEXT = /* @__PURE__ */ new Set(["script", "style", "pre", "textarea"]);
  var SS_ATTRS = ["layout", "space", "visual", "interact", "listens"];
  function convertHTML(html, options) {
    return rewriteClassAttributes(html, options).html;
  }
  function rewriteClassAttributes(html, options) {
    const opts = typeof options === "boolean" ? { exact: options } : options || {};
    const attrPrefix = opts.prefix ? opts.prefix.endsWith("-") ? opts.prefix : `${opts.prefix}-` : "";
    const src = String(html ?? "");
    let out = "";
    let i = 0;
    let converted = 0;
    const unknown = /* @__PURE__ */ new Map();
    while (i < src.length) {
      const lt = src.indexOf("<", i);
      if (lt === -1) {
        out += src.slice(i);
        break;
      }
      out += src.slice(i, lt);
      if (src.startsWith("<!--", lt)) {
        const end = src.indexOf("-->", lt + 4);
        const stop = end === -1 ? src.length : end + 3;
        out += src.slice(lt, stop);
        i = stop;
        continue;
      }
      if (src[lt + 1] === "!" || src[lt + 1] === "?") {
        const end = src.indexOf(">", lt);
        const stop = end === -1 ? src.length : end + 1;
        out += src.slice(lt, stop);
        i = stop;
        continue;
      }
      if (src[lt + 1] === "/") {
        const end = src.indexOf(">", lt);
        const stop = end === -1 ? src.length : end + 1;
        out += src.slice(lt, stop);
        i = stop;
        continue;
      }
      const nm = /^<([A-Za-z][\w:.-]*)/.exec(src.slice(lt, lt + 200));
      if (!nm) {
        out += "<";
        i = lt + 1;
        continue;
      }
      const tag = nm[1];
      const tagLower = tag.toLowerCase();
      let j = lt + 1 + tag.length;
      const attrs = [];
      let selfClosing = false;
      while (j < src.length) {
        const c = src[j];
        if (/\s/.test(c)) {
          j++;
          continue;
        }
        if (c === ">") {
          j++;
          break;
        }
        if (c === "/" && src[j + 1] === ">") {
          selfClosing = true;
          j += 2;
          break;
        }
        const ns = j;
        while (j < src.length && !/[\s=>/]/.test(src[j])) j++;
        if (j === ns) {
          j++;
          continue;
        }
        const name = src.slice(ns, j);
        let value = null, quote = "", kind = "none";
        let k = j;
        while (k < src.length && /\s/.test(src[k])) k++;
        if (src[k] === "=") {
          k++;
          while (k < src.length && /\s/.test(src[k])) k++;
          if (src[k] === '"' || src[k] === "'") {
            quote = src[k];
            const e = src.indexOf(quote, k + 1);
            value = src.slice(k + 1, e === -1 ? src.length : e);
            k = e === -1 ? src.length : e + 1;
            kind = "quoted";
          } else if (src[k] === "{") {
            const e = findBrace(src, k);
            const inner = src.slice(k + 1, e - 1).trim();
            const lit = /^(["'`])([^"'`$]*)\1$/.exec(inner);
            value = lit ? lit[2] : null;
            quote = '"';
            kind = lit ? "jsx" : "dynamic";
            if (!lit) value = src.slice(k, e);
            k = e;
          } else {
            let e = k;
            while (e < src.length && !/[\s>]/.test(src[e])) e++;
            value = src.slice(k, e);
            k = e;
            kind = "unquoted";
            quote = '"';
          }
          j = k;
        }
        attrs.push({ name, value, quote, kind, raw: src.slice(ns, j) });
      }
      const classAttrIdx = attrs.findIndex((a) => /^class(Name)?$/i.test(a.name) && (a.kind === "quoted" || a.kind === "jsx" || a.kind === "unquoted"));
      if (classAttrIdx === -1) {
        out += src.slice(lt, j);
      } else {
        const classAttr = attrs[classAttrIdx];
        const res = convertClasses(classAttr.value, opts);
        converted++;
        for (const u of res.unknown) unknown.set(u, (unknown.get(u) || 0) + 1);
        const merged = {};
        for (const a of SS_ATTRS) {
          const existing = attrs.find((x) => x.name.toLowerCase() === `${attrPrefix}${a}` && x.kind !== "dynamic");
          const tokens = [];
          if (existing && existing.value) {
            for (const t of existing.value.split(/\s+/)) if (t && !tokens.includes(t)) tokens.push(t);
          }
          for (const t of res[a]) if (!tokens.includes(t)) tokens.push(t);
          merged[a] = tokens;
        }
        const esc = (v) => v.replace(/"/g, "&quot;");
        const wrap = (name, val) => `${name}="${esc(val)}"`;
        const pieces = [];
        let injected = false;
        for (let idx = 0; idx < attrs.length; idx++) {
          const a = attrs[idx];
          const lower = a.name.toLowerCase();
          const ssType = SS_ATTRS.find((t) => `${attrPrefix}${t}` === lower);
          if (ssType && a.kind !== "dynamic") continue;
          if (idx === classAttrIdx) {
            for (const t of SS_ATTRS) if (merged[t].length) pieces.push(wrap(`${attrPrefix}${t}`, merged[t].join(" ")));
            if (res.unknown.length || opts.keepClass) {
              const keep = opts.keepClass ? classAttr.value : res.unknown.join(" ");
              if (keep) pieces.push(wrap(classAttr.name, keep));
            }
            injected = true;
            continue;
          }
          pieces.push(a.raw);
        }
        if (!injected) {
          for (const t of SS_ATTRS) if (merged[t].length) pieces.push(wrap(`${attrPrefix}${t}`, merged[t].join(" ")));
        }
        out += `<${tag}${pieces.length ? " " + pieces.join(" ") : ""}${selfClosing ? " />" : ">"}`;
      }
      i = j;
      if (!selfClosing && RAW_TEXT.has(tagLower)) {
        const close = src.toLowerCase().indexOf(`</${tagLower}`, i);
        const stop = close === -1 ? src.length : close;
        out += src.slice(i, stop);
        i = stop;
      }
    }
    return { html: out, converted, unknown };
  }
  function findBrace(src, start) {
    let depth = 0;
    let quote = null;
    for (let i = start; i < src.length; i++) {
      const ch = src[i];
      if (quote) {
        if (ch === "\\") i++;
        else if (ch === quote) quote = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") quote = ch;
      else if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth === 0) return i + 1;
      }
    }
    return src.length;
  }

  // src/converter/index.js
  function normalizeOptions(options) {
    if (typeof options === "boolean") return { exact: options };
    return { exact: false, ...options || {} };
  }
  function convertClass(twClass, options) {
    const { exact } = normalizeOptions(options);
    if (typeof twClass !== "string" || !twClass) return null;
    const { variants, base, important } = splitClass(twClass);
    let prefix = "";
    const extras = [];
    let needsGroup = false;
    for (const v of variants) {
      const r = convertVariant(v);
      if (!r) return null;
      prefix += `${r.prefix}:`;
      if (r.extra) extras.push(r.extra);
      if (r.needsGroup) needsGroup = true;
    }
    let result;
    const theme = normalizeOptions(options).theme;
    if (exact && !/^\[(?:--)?[a-zA-Z][\w-]*:.+\]$/.test(base) && !/^prose(-|$)/.test(base)) result = convertTailwind(base, true, theme);
    if (!result) {
      result = convertExtra(base, exact);
      if (result === void 0) result = convertBase(base, exact);
    }
    if (!result) result = convertTailwind(base, exact, theme);
    if (!result) result = convertArbitrary(base, exact);
    if (!result) return null;
    const list = Array.isArray(result) ? result : [result];
    const out = [];
    for (const r of list) {
      if (!r || !r.val) continue;
      if (r.cat === "interact" || r.cat === "listens") {
        out.push(r);
        continue;
      }
      const val = r.val.split(/\s+/).filter(Boolean).map((t) => `${important ? "!" : ""}${prefix}${t}`).join(" ");
      out.push({ cat: r.cat, val });
    }
    for (const e of extras) out.push(e);
    if (needsGroup) out.push({ cat: "meta", val: "needs-group" });
    return out.length ? out : null;
  }
  function convertClasses(classString, options) {
    const classes = String(classString || "").trim().split(/\s+/).filter(Boolean);
    const out = { layout: [], space: [], visual: [], interact: [], listens: [], unknown: [] };
    out.unrecognized = out.unknown;
    const push = (arr, val) => {
      for (const t of val.split(/\s+/)) if (t && !arr.includes(t)) arr.push(t);
    };
    for (const cls of classes) {
      const res = convertClass(cls, options);
      if (!res) {
        out.unknown.push(cls);
        continue;
      }
      for (const r of res) {
        if (r.cat === "meta") continue;
        if (out[r.cat]) push(out[r.cat], r.val);
      }
    }
    if (normalizeOptions(options).exact && out.visual.some((t) => /(^|:)ring:/.test(t)) && !out.visual.some((t) => /^!?ring-color:/.test(t))) {
      push(out.visual, "ring-color:current");
    }
    return out;
  }

  // src/cdn/tw-conversion-engine.js
  var api = {
    convertClass,
    convertClasses,
    convertHTML,
    rewriteClassAttributes,
    scales: { spacing: spacingScale, radius: radiusScale, shadow: shadowScale, fontSize: fontSizeScale },
    mappings: { layout: layoutMappings, visual: visualKeywords }
  };
  if (typeof window !== "undefined") window.SenangStartTW = api;
  var tw_conversion_engine_default = api;
})();
//# sourceMappingURL=senangstart-tw.js.map

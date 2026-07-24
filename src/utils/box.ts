import { BORDER, DIM, RESET } from "./colors";
import { PANEL_WIDTH } from "./constants";

const H = "─";
const H2 = "═";
const V = "│";
const V2 = "║";
const TL = "╭";
const TR = "╮";
const BL = "╰";
const BR = "╯";
const TL2 = "╔";
const TR2 = "╗";
const BL2 = "╚";
const BR2 = "╝";
const LSEP = "├";
const RSEP = "┤";
const LSEP2 = "╠";
const RSEP2 = "╣";

// ───────── Simple box helpers (kept for backward compat / tests) ─────────
export function top(w = PANEL_WIDTH): string {
  return `${BORDER}${TL}${H.repeat(w)}${TR}${RESET}`;
}

export function bottom(w = PANEL_WIDTH): string {
  return `${BORDER}${BL}${H.repeat(w)}${BR}${RESET}`;
}

export function sep(w = PANEL_WIDTH): string {
  return `${BORDER}${LSEP}${H.repeat(w)}${RSEP}${RESET}`;
}

export function topDouble(w = PANEL_WIDTH): string {
  return `${BORDER}${TL2}${H2.repeat(w)}${TR2}${RESET}`;
}

export function bottomDouble(w = PANEL_WIDTH): string {
  return `${BORDER}${BL2}${H2.repeat(w)}${BR2}${RESET}`;
}

export function sepDouble(w = PANEL_WIDTH): string {
  return `${BORDER}${LSEP2}${H2.repeat(w)}${RSEP2}${RESET}`;
}

export function sepLabel(label: string, w = PANEL_WIDTH): string {
  const labelVis = label.replace(/\x1b\[[0-9;]*m/g, "");
  const pad = Math.max(0, w - labelVis.length - 2);
  const left = Math.floor(pad / 2);
  const right = pad - left;
  return `${BORDER}${LSEP}${H.repeat(left)}${DIM} ${label} ${BORDER}${H.repeat(right)}${RSEP}${RESET}`;
}

// ───────── Paper Forecast separators ─────────
export function sepLine(w = PANEL_WIDTH): string {
  return `${BORDER}${H.repeat(w)}${RESET}`;
}

export function sepDotted(w = PANEL_WIDTH): string {
  const pad = Math.max(0, w - 3);
  const left = Math.floor(pad / 2);
  const right = pad - left;
  return `${BORDER}${H.repeat(left)} ${DIM}· ${BORDER}${H.repeat(right)}${RESET}`;
}

export function stripAnsi(str: string): string {
  return str.replace(/\x1b\[[0-9;]*m/g, "");
}

export function visibleWidth(str: string): number {
  const noAnsi = stripAnsi(str);
  let width = 0;
  for (const char of noAnsi) {
    const code = char.codePointAt(0) ?? 0;
    if (
      (code >= 0x1100 && code <= 0x115F) ||
      (code >= 0x2329 && code <= 0x232A) ||
      (code >= 0x2E80 && code <= 0x303E) ||
      (code >= 0x3040 && code <= 0xA4CF) ||
      (code >= 0xAC00 && code <= 0xD7A3) ||
      (code >= 0xF900 && code <= 0xFAFF) ||
      (code >= 0xFE10 && code <= 0xFE19) ||
      (code >= 0xFE30 && code <= 0xFE6F) ||
      (code >= 0xFF00 && code <= 0xFF60) ||
      (code >= 0xFFE0 && code <= 0xFFE6) ||
      (code >= 0x1F300 && code <= 0x1F9FF) ||
      (code >= 0x2600 && code <= 0x26FF) ||
      (code >= 0x2700 && code <= 0x27BF)
    ) {
      width += 2;
    } else {
      width += 1;
    }
  }
  return width;
}

export function padVisible(str: string, width: number): string {
  const vis = visibleWidth(str);
  const pad = Math.max(0, width - vis);
  return str + " ".repeat(pad);
}

export function line(content: string, w = PANEL_WIDTH): string {
  const vis = visibleWidth(content);
  const pad = Math.max(0, w - vis);
  return `${BORDER}${V}${RESET}${content}${" ".repeat(pad)}${BORDER}${V}${RESET}`;
}

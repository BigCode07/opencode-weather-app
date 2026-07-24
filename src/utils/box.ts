import { BORDER, RESET } from "./colors";
import { PANEL_WIDTH } from "./constants";

const H = "─";
const V = "│";
const TL = "╭";
const TR = "╮";
const BL = "╰";
const BR = "╯";
const LSEP = "├";
const RSEP = "┤";

export function top(w = PANEL_WIDTH): string {
  return `${BORDER}${TL}${H.repeat(w)}${TR}${RESET}`;
}

export function bottom(w = PANEL_WIDTH): string {
  return `${BORDER}${BL}${H.repeat(w)}${BR}${RESET}`;
}

export function sep(w = PANEL_WIDTH): string {
  return `${BORDER}${LSEP}${H.repeat(w)}${RSEP}${RESET}`;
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

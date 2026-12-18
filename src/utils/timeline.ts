import type { ScaleLinear } from "d3";
import type { PlacedEvent, TimelineEvent } from "../types/timeline";
import { formatYear } from "./year";

export const TIMELINE_MIN = -3300;
export const TIMELINE_MAX = 2030;
export const TIMELINE_HEIGHT = 380;
export const TIMELINE_AXIS_Y = TIMELINE_HEIGHT - 46;

export function calcZoomTransform(
  base: ScaleLinear<number, number>,
  minYear: number,
  maxYear: number,
  from: number,
  to: number
) {
  const k = (base(maxYear) - base(minYear)) / (base(to) - base(from));
  const tx = base.range()[0] - k * base(from);
  return { k, tx };
}

export function calcShiftRange(d0: number, d1: number, dir: number) {
  const span = d1 - d0;
  const step = span > 600 ? 100 : span > 150 ? 50 : 10;
  return { from: d0 + dir * step, to: d1 + dir * step };
}

export function placeTimelineEvents(
  events: TimelineEvent[],
  x: ScaleLinear<number, number>,
  width: number
): PlacedEvent[] {
  const lanes: number[] = [];
  return [...events]
    .sort((a, b) => a.year - b.year)
    .map((ev) => {
      const px = x(ev.year);
      let lane: number | null = null;
      if (px > -40 && px < width + 40) {
        for (let i = 0; i < 5; i++) {
          if (lanes[i] === undefined || px > lanes[i] + 10) {
            lanes[i] = px + 175;
            lane = i;
            break;
          }
        }
      }
      return { ev, x: px, lane };
    });
}

export function calcSpanLabel(minYear: number, maxYear: number, d0: number, d1: number) {
  return `${formatYear(Math.round(Math.max(minYear, d0)))} to ${formatYear(Math.round(Math.min(maxYear, d1)))}`;
}

export function calcTickCount(width: number) {
  return Math.max(4, Math.floor(width / 110));
}

export function calcEventY(lane: number) {
  return TIMELINE_AXIS_Y - 40 - lane * 56;
}

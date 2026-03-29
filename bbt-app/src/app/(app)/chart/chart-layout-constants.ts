/** 右端を Recharts の margin.right と揃え、プロット幅をマーカー列と一致させる */
export const CHART_RIGHT_GUTTER_PX = 8;

/** 左の固定列（行ラベル + 縦軸目盛） */
export const CHART_LEFT_RAIL_PX = 48;

export const CHART_Y_DOMAIN: [number, number] = [35.5, 37.5];
export const CHART_Y_TICKS = [35.5, 36, 36.5, 37, 37.5] as const;

/** グリッド用 0.1℃ 刻み（35.5〜37.5） */
export const CHART_Y_FINE_TICKS: number[] = Array.from({ length: 21 }, (_, i) =>
  Math.round((35.5 + i * 0.1) * 10) / 10,
);

/** 月見出し行 */
export const MARKER_ROW_MONTH_CLASS = "h-6 min-h-[1.5rem]";

/** 周期日（数値）行 */
export const MARKER_ROW_DAY_CLASS = "h-[1.375rem] min-h-[1.375rem]";
export const MARKER_ROW_BODY_CLASS = "h-6 min-h-[1.5rem]";

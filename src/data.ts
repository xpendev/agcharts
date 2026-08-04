/** 月次KPI（カテゴリ軸の複数系列） */
export type MonthlyMetric = {
  month: string;
  sales: number;
  visitors: number;
  conversions: number;
  inquiries: number;
  renewals: number;
  trials: number;
};

/** 年度付き月次KPI（複数系列用） */
export type YearlyMonthlyMetric = MonthlyMetric & {
  year: number;
};

/** 欠損を含む系列（ギャップ表現用） */
export type MonthlyWithGap = {
  month: string;
  online: number | null;
  store: number | null;
};

/** 誤差付き計測値（Error Bars：上下限は絶対値） */
export type MeasuredPoint = {
  sample: string;
  value: number;
  valueLower: number;
  valueUpper: number;
};

/** 複数系列で選択可能な年度（5年分・新しい年を先頭） */
export const AVAILABLE_YEARS = [2026, 2025, 2024, 2023, 2022] as const;
export type AvailableYear = (typeof AVAILABLE_YEARS)[number];

const months = [
  '1月',
  '2月',
  '3月',
  '4月',
  '5月',
  '6月',
  '7月',
  '8月',
  '9月',
  '10月',
  '11月',
  '12月',
] as const;

/**
 * 偶数年: 高→低→高→低
 * 奇数年: 低→高→低→高（位相が逆）
 */
function zigzagMetric(year: AvailableYear, monthIndex: number): YearlyMonthlyMetric {
  const evenYear = year % 2 === 0;
  const highThisMonth = evenYear ? monthIndex % 2 === 0 : monthIndex % 2 === 1;
  const yearTier = (2026 - year) * 15;

  const high = {
    sales: 880 - yearTier,
    visitors: 17000 - yearTier * 40,
    conversions: 560 - yearTier,
    inquiries: 380 - yearTier,
    renewals: 250 - Math.floor(yearTier / 2),
    trials: 340 - yearTier,
  };
  const low = {
    sales: 120 + yearTier,
    visitors: 4200 + yearTier * 30,
    conversions: 70 + yearTier,
    inquiries: 55 + yearTier,
    renewals: 35 + Math.floor(yearTier / 2),
    trials: 50 + yearTier,
  };

  const pick = highThisMonth ? high : low;
  const wiggle = (monthIndex % 3) * (highThisMonth ? -12 : 10);

  return {
    year,
    month: months[monthIndex],
    sales: pick.sales + wiggle,
    visitors: pick.visitors + wiggle * 20,
    conversions: pick.conversions + wiggle,
    inquiries: pick.inquiries + Math.floor(wiggle / 2),
    renewals: pick.renewals + Math.floor(wiggle / 3),
    trials: pick.trials + wiggle,
  };
}

/** 5年分 × 12ヶ月（複数系列用） */
export const yearlyMonthlyMetrics: YearlyMonthlyMetric[] = AVAILABLE_YEARS.flatMap((year) =>
  months.map((_, monthIndex) => zigzagMetric(year, monthIndex)),
);

/** 他タブ用（年なし・1〜12月） */
export const monthlyMetrics: MonthlyMetric[] = months.map((month, monthIndex) => {
  const peak = monthIndex % 2 === 0;
  return {
    month,
    sales: peak ? 820 - monthIndex * 8 : 180 + monthIndex * 6,
    visitors: peak ? 16000 - monthIndex * 200 : 5500 + monthIndex * 150,
    conversions: peak ? 520 - monthIndex * 5 : 90 + monthIndex * 8,
    inquiries: peak ? 360 - monthIndex * 4 : 70 + monthIndex * 7,
    renewals: peak ? 240 - monthIndex * 3 : 40 + monthIndex * 5,
    trials: peak ? 320 - monthIndex * 4 : 60 + monthIndex * 6,
  };
});

export const monthlyWithGaps: MonthlyWithGap[] = [
  { month: '1月', online: 260, store: 140 },
  { month: '2月', online: 120, store: null },
  { month: '3月', online: 310, store: 250 },
  { month: '4月', online: null, store: 95 },
  { month: '5月', online: 180, store: 220 },
  { month: '6月', online: 350, store: 160 },
  { month: '7月', online: 95, store: null },
  { month: '8月', online: 280, store: 300 },
  { month: '9月', online: 210, store: 110 },
  { month: '10月', online: null, store: 270 },
  { month: '11月', online: 330, store: 185 },
  { month: '12月', online: 150, store: 240 },
];

export const measuredSeries: MeasuredPoint[] = [
  // 誤差幅を意図的にばらつかせる（狭い＝信頼度高、広い＝ばらつき大）
  { sample: 'A', value: 42, valueLower: 40.5, valueUpper: 43.5 }, // ±1.5 狭い
  { sample: 'B', value: 38, valueLower: 28, valueUpper: 48 }, // ±10 広い
  { sample: 'C', value: 55, valueLower: 52, valueUpper: 58 }, // ±3
  { sample: 'D', value: 47, valueLower: 45.5, valueUpper: 48.5 }, // ±1.5 狭い
  { sample: 'E', value: 62, valueLower: 45, valueUpper: 78 }, // ±16.5 とても広い
  { sample: 'F', value: 49, valueLower: 46, valueUpper: 52 }, // ±3
  { sample: 'G', value: 58, valueLower: 56.5, valueUpper: 59.5 }, // ±1.5 狭い
  { sample: 'H', value: 35, valueLower: 22, valueUpper: 48 }, // ±13 広い・非対称気味
  { sample: 'I', value: 70, valueLower: 66, valueUpper: 74 }, // ±4
  { sample: 'J', value: 52, valueLower: 50.5, valueUpper: 53.5 }, // ±1.5 狭い
  { sample: 'K', value: 44, valueLower: 30, valueUpper: 50 }, // 下限寄り・非対称
  { sample: 'L', value: 63, valueLower: 48, valueUpper: 78 }, // ±15 広い
];

/** 時系列軸用（Date + unit-time） */
export type DailyPoint = {
  date: Date;
  temperature: number;
  humidity: number;
};

export const dailySeries: DailyPoint[] = Array.from({ length: 12 }, (_, i) => {
  const date = new Date(2026, 0, 5 + i * 3);
  const peak = i % 2 === 0;
  return {
    date,
    temperature: Number((peak ? 28 - i * 0.4 : 16 + i * 0.5).toFixed(1)),
    humidity: Number((peak ? 48 + i : 72 - i * 0.8).toFixed(1)),
  };
});

/** 数値連続 X 軸用 */
export type NumericPoint = {
  x: number;
  yA: number;
  yB: number;
};

export const numericSeries: NumericPoint[] = [
  { x: 0, yA: 12, yB: 40 },
  { x: 10, yA: 28, yB: 22 },
  { x: 20, yA: 18, yB: 55 },
  { x: 30, yA: 45, yB: 18 },
  { x: 40, yA: 22, yB: 48 },
  { x: 50, yA: 58, yB: 25 },
  { x: 60, yA: 33, yB: 60 },
  { x: 70, yA: 50, yB: 15 },
  { x: 80, yA: 26, yB: 52 },
  { x: 90, yA: 62, yB: 30 },
  { x: 100, yA: 38, yB: 44 },
  { x: 110, yA: 55, yB: 20 },
];

/** 同期デモ用（同じ月カテゴリ・指標はチャートごとに異なる） */
export type SyncSalesPoint = { month: string; sales: number };
export type SyncVisitorsPoint = { month: string; visitors: number };
export type SyncConversionsPoint = { month: string; conversions: number };

export const syncSales: SyncSalesPoint[] = monthlyMetrics.map((row) => ({
  month: row.month,
  sales: row.sales,
}));

export const syncVisitors: SyncVisitorsPoint[] = monthlyMetrics.map((row) => ({
  month: row.month,
  visitors: row.visitors,
}));

export const syncConversions: SyncConversionsPoint[] = monthlyMetrics.map((row) => ({
  month: row.month,
  conversions: row.conversions,
}));

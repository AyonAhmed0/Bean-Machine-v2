export type ShiftAction = "start" | "break_start" | "break_end" | "stop" | "loa";

export type ShiftLog = {
  v: 1;
  type: "shift";
  action: ShiftAction;
  userId: string;
  username: string;
  at: string;
  note?: string;
};

export type SaleLog = {
  v: 1;
  type: "sale";
  saleId: string;
  userId: string;
  username: string;
  at: string;
  item: string;
  qty: number;
  sellUnit: number;
  buyUnit: number;
  customer?: string;
  note?: string;
};

export type WeeklyLog = {
  v: 1;
  type: "weekly";
  periodStart: string;
  periodEnd: string;
  generatedAt: string;
  totals: {
    shifts: number;
    netWorkMinutes: number;
    breakMinutes: number;
    avgNetMinutes: number;
  };
  staffRanking: Array<{
    userId: string;
    username: string;
    shifts: number;
    netWorkMinutes: number;
    breakMinutes: number;
    longestShiftMinutes: number;
  }>;
  staffZeroShifts: string[];
  loa: Array<{
    userId: string;
    username: string;
    reason?: string;
    start: string;
    end?: string;
  }>;
};

export type DiscordLogPayload = ShiftLog | SaleLog | WeeklyLog;

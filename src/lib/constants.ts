export const DISCORD_API_BASE = "https://discord.com/api/v10";

export const LOG_PREFIXES = {
  shift: "[BEAN MACHINE][SHIFT]",
  sale: "[BEAN MACHINE][SALE]",
  weekly: "[BEAN MACHINE][WEEKLY]",
} as const;

export const DEFAULT_FETCH_LIMIT = 5000;
export const DISCORD_PAGE_SIZE = 100;

export const TZ = process.env.TZ ?? "Asia/Dhaka";

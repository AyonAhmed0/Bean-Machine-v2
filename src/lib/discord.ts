import "server-only";

import axios from "axios";

import { DEFAULT_FETCH_LIMIT, DISCORD_API_BASE, DISCORD_PAGE_SIZE, LOG_PREFIXES } from "@/lib/constants";
import type { DiscordLogPayload } from "@/lib/types";

type DiscordMessage = {
  id: string;
  content: string;
  author: {
    id: string;
    username: string;
  };
  timestamp: string;
};

type CacheEntry<T> = {
  expiresAt: number;
  data: T;
};

const cache = new Map<string, CacheEntry<DiscordLogPayload[]>>();

const CACHE_TTL_MS = 45_000;

function getBotToken() {
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) {
    throw new Error("DISCORD_BOT_TOKEN is missing.");
  }
  return token;
}

function buildHeaders() {
  return {
    Authorization: `Bot ${getBotToken()}`,
  };
}

function parseJsonFromMessage(content: string): DiscordLogPayload | null {
  const prefix = Object.values(LOG_PREFIXES).find((p) => content.startsWith(p));
  if (!prefix) return null;

  const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/i);
  if (!jsonMatch) return null;

  try {
    const parsed = JSON.parse(jsonMatch[1]);
    return parsed as DiscordLogPayload;
  } catch {
    return null;
  }
}

async function fetchMessages(channelId: string, limit = DEFAULT_FETCH_LIMIT) {
  const messages: DiscordMessage[] = [];
  let before: string | undefined;

  while (messages.length < limit) {
    const remaining = limit - messages.length;
    const pageSize = Math.min(DISCORD_PAGE_SIZE, remaining);
    const params = new URLSearchParams({ limit: String(pageSize) });
    if (before) {
      params.set("before", before);
    }

    const response = await axios.get<DiscordMessage[]>(
      `${DISCORD_API_BASE}/channels/${channelId}/messages?${params.toString()}`,
      { headers: buildHeaders() }
    );

    if (!response.data.length) break;

    messages.push(...response.data);
    before = response.data[response.data.length - 1].id;

    if (response.data.length < pageSize) break;
  }

  return messages;
}

export async function readLogsFromChannel(channelId: string, cacheKey: string) {
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const messages = await fetchMessages(channelId);
  const logs = messages
    .map((message) => parseJsonFromMessage(message.content))
    .filter((log): log is DiscordLogPayload => Boolean(log));

  cache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, data: logs });
  return logs;
}

export function invalidateCache(key?: string) {
  if (!key) {
    cache.clear();
    return;
  }
  cache.delete(key);
}

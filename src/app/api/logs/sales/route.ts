import { NextResponse } from "next/server";

import { readLogsFromChannel } from "@/lib/discord";

export async function GET() {
  const channelId = process.env.SALES_LOG_CHANNEL_ID;

  if (!channelId) {
    return NextResponse.json({ error: "SALES_LOG_CHANNEL_ID missing" }, { status: 500 });
  }

  const logs = await readLogsFromChannel(channelId, "sales");

  return NextResponse.json({ logs });
}

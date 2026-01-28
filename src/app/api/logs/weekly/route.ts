import { NextResponse } from "next/server";

import { readLogsFromChannel } from "@/lib/discord";

export async function GET() {
  const channelId = process.env.WEEKLY_REPORT_CHANNEL_ID;

  if (!channelId) {
    return NextResponse.json({ error: "WEEKLY_REPORT_CHANNEL_ID missing" }, { status: 500 });
  }

  const logs = await readLogsFromChannel(channelId, "weekly");

  return NextResponse.json({ logs });
}

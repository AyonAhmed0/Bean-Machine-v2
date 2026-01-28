import { NextResponse } from "next/server";

import { readLogsFromChannel } from "@/lib/discord";

export async function GET() {
  const channelId = process.env.SHIFT_LOG_CHANNEL_ID;

  if (!channelId) {
    return NextResponse.json({ error: "SHIFT_LOG_CHANNEL_ID missing" }, { status: 500 });
  }

  const logs = await readLogsFromChannel(channelId, "shift");

  return NextResponse.json({ logs });
}

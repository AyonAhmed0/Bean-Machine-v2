import "server-only";

import axios from "axios";

import { DISCORD_API_BASE } from "@/lib/constants";

type GuildMemberResponse = {
  user: {
    id: string;
    username: string;
  };
  roles: string[];
};

export async function fetchGuildMember(userId: string) {
  const token = process.env.DISCORD_BOT_TOKEN;
  const guildId = process.env.GUILD_ID;

  if (!token || !guildId) {
    throw new Error("Missing DISCORD_BOT_TOKEN or GUILD_ID.");
  }

  const response = await axios.get<GuildMemberResponse>(
    `${DISCORD_API_BASE}/guilds/${guildId}/members/${userId}`,
    {
      headers: {
        Authorization: `Bot ${token}`,
      },
    }
  );

  return response.data;
}

export async function verifyRole(userId: string, roleId: string) {
  const member = await fetchGuildMember(userId);
  return member.roles.includes(roleId);
}

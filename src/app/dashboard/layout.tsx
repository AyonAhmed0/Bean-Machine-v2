import { auth } from "@/auth";
import { redirect } from "next/navigation";

import { verifyRole } from "@/lib/discord-auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/api/auth/signin");
  }

  const requiredRole = process.env.REQUIRED_ROLE_ID;

  if (!requiredRole) {
    throw new Error("REQUIRED_ROLE_ID is missing.");
  }

  const hasRole = await verifyRole(session.user.id, requiredRole);

  if (!hasRole) {
    redirect("/denied");
  }

  return <>{children}</>;
}

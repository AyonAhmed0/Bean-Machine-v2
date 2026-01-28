import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-[0.4em] text-amber-200/70">
            Bean Machine Operations
          </p>
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold">Staff & Sales Dashboard</h1>
              <p className="text-neutral-300">
                Live data rebuilt from Discord shift, sales, and weekly report logs.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="border-amber-400/40 text-amber-200">
                Friday 00:00 (Asia/Dhaka)
              </Badge>
              <Badge variant="outline" className="border-sky-400/40 text-sky-200">
                Discord-only storage
              </Badge>
            </div>
          </div>
        </header>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white/5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="shifts">Shifts</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { label: "Total shifts", value: "—" },
                { label: "Net work time", value: "—" },
                { label: "Break time", value: "—" },
              ].map((stat) => (
                <Card key={stat.label} className="border-white/10 bg-white/5 text-white">
                  <CardHeader>
                    <CardTitle className="text-sm text-neutral-300">
                      {stat.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-semibold">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="mt-6 border-white/10 bg-white/5 text-white">
              <CardHeader>
                <CardTitle>Weekly Report Window</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-neutral-300">
                <p>Start: Previous Friday 00:00 (Asia/Dhaka)</p>
                <p>End: Thursday 23:59:59 (Asia/Dhaka)</p>
                <p>Report channel: #weekly-reports (Discord log)</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="shifts" className="mt-6">
            <Card className="border-white/10 bg-white/5 text-white">
              <CardHeader>
                <CardTitle>Shift Activity</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-neutral-300">
                Shift data will populate from Discord shift logs with pagination and
                caching enabled.
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="sales" className="mt-6">
            <Card className="border-white/10 bg-white/5 text-white">
              <CardHeader>
                <CardTitle>Sales Activity</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-neutral-300">
                Sales data will populate from Discord sale logs with pagination and
                caching enabled.
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-neutral-300">
          <span>Discord-backed dashboard — data refreshed on demand.</span>
          <Link
            href="/api/auth/signin"
            className="rounded-full border border-white/20 px-4 py-1 text-white hover:border-white/40"
          >
            Switch account
          </Link>
        </footer>
      </div>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gold">Intelligence</h1>
        <p className="text-slate-400">Management and overview of your nation&apos;s intelligence.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="bg-navy-light/40 backdrop-blur-sm border-gold/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Stat Indicator {i}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+12.5%</div>
              <p className="text-xs text-slate-500">+2.1% from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-navy-light/40 backdrop-blur-sm border-gold/10 min-h-[400px]">
        <CardHeader>
          <CardTitle>Intelligence Detailed Analysis</CardTitle>
          <CardDescription>Strategic overview and configuration options.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-full items-center justify-center text-slate-600">
            Placeholder content for intelligence management system.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

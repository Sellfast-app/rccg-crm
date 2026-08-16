import { CountryCard } from "@/components/dashboard/country-card";
import { RecentOrders } from "@/components/dashboard/recent-orders";
import { SalesGrowthCard } from "@/components/dashboard/sales-growth-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { stats } from "@/lib/dashboard-data";

export default function OverviewPage() {
  return (
    <div className="space-y-5">
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <SalesGrowthCard />
        <CountryCard />
      </section>

      <RecentOrders />
    </div>
  );
}

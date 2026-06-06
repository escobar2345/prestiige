import {
  Users,
  UserCheck,
  Clock,
  Banknote,
  TrendingUp,
} from "lucide-react";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminStatCard from "@/components/admin/AdminStatCard";
import AdminLineChart from "@/components/admin/AdminLineChart";
import AdminBarChart from "@/components/admin/AdminBarChart";
import AdminDonutChart from "@/components/admin/AdminDonutChart";
import AdminTable, {
  StatusBadge,
  type Column,
} from "@/components/admin/AdminTable";
import {
  kpis,
  revenueSeries,
  revenueMonths,
  referralsPerWeek,
  referralWeeks,
  recentActivity,
  topPerformingServices,
  type ActivityRow,
} from "@/lib/admin-mock-data";

const columns: Column<ActivityRow>[] = [
  { key: "partner", header: "Partner" },
  { key: "email", header: "Email" },
  { key: "joined", header: "Joined" },
  { key: "referrals", header: "Referrals", align: "right" },
  { key: "earned", header: "Earned", align: "right" },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export default function AdminDashboardPage() {
  return (
    <>
      <AdminHeader
        title="Welcome back, Admin"
        subtitle="Here's what's happening across Prestiige today."
      />

      {/* ── Mobile layout (<lg) ─────────────────────────────────────────── */}
      <div className="lg:hidden flex flex-col gap-5">
        {/* Hero: Total Partners */}
        <div className="relative overflow-hidden rounded-3xl border border-brand-teal/30 bg-gradient-to-br from-brand-teal/20 via-brand-dark to-brand-darker p-6 teal-glow">
          <div className="flex items-center justify-between mb-4">
            <p className="font-body text-white/55 text-sm">Total Partners</p>
            <div className="w-10 h-10 rounded-full bg-brand-teal/25 text-brand-teal flex items-center justify-center">
              <Users size={18} />
            </div>
          </div>
          <p className="font-heading font-800 text-4xl text-white tracking-tight">
            {kpis.totalPartners}
          </p>
          <p className="flex items-center gap-1 mt-2 font-body text-brand-teal text-xs">
            <TrendingUp size={12} />
            +8% vs last month
          </p>
        </div>

        {/* Two-up: Pending Activations + Total Revenue */}
        <div className="grid grid-cols-2 gap-3">
          <AdminStatCard
            label="Pending Activations"
            value="856"
            icon={Clock}
            tone="pending"
          />
          <AdminStatCard
            label="Total Revenue"
            value="₦25,230"
            icon={Banknote}
            tone="success"
          />
        </div>

        {/* Revenue chart */}
        <AdminLineChart
          title="Revenue Trend"
          series={revenueSeries}
          xLabels={revenueMonths}
          max={12}
          legend="Revenue"
        />

        {/* Donut */}
        <AdminDonutChart
          title="Top Performing Data"
          centerValue="12,500"
          centerLabel="Total bookings"
          segments={topPerformingServices}
        />
      </div>

      {/* ── Desktop layout (lg+) ────────────────────────────────────────── */}
      <div className="hidden lg:block">
        {/* KPIs */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <AdminStatCard
            label="Total Partners"
            value={kpis.totalPartners}
            icon={Users}
            delta={{ value: "+8% vs last month", positive: true }}
          />
          <AdminStatCard
            label="Active Partners"
            value={kpis.activePartners}
            icon={UserCheck}
            tone="success"
            delta={{ value: "+12% vs last month", positive: true }}
          />
          <AdminStatCard
            label="Pending Payouts"
            value={kpis.pendingPayouts}
            icon={Clock}
            tone="pending"
          />
          <AdminStatCard
            label="Total Revenue"
            value={kpis.totalRevenue}
            icon={Banknote}
            delta={{ value: "+18% YoY", positive: true }}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-5 mb-6">
          <AdminLineChart
            title="Revenue Trend"
            series={revenueSeries}
            xLabels={revenueMonths}
            max={12}
            legend="Revenue"
          />
          <AdminBarChart
            title="Referrals per Week"
            series={referralsPerWeek}
            xLabels={referralWeeks}
            max={70}
            legend="Referrals"
          />
        </div>

        {/* Recent activity */}
        <AdminTable
          title="Recent Activity"
          columns={columns}
          rows={recentActivity}
        />
      </div>
    </>
  );
}

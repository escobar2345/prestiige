import type { Metadata } from "next";
import { Wallet, Clock, ArrowDownToLine } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import TopBar from "@/components/dashboard/TopBar";
import BalanceCard from "@/components/dashboard/BalanceCard";
import StatCard from "@/components/dashboard/StatCard";
import ReferralLinkBar from "@/components/dashboard/ReferralLinkBar";
import EarningsOverview from "@/components/dashboard/EarningsOverview";

export const metadata: Metadata = {
  title: "Partner Dashboard — Prestiige",
  description: "Track your earnings, referrals, and payouts.",
  };

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-brand-darker">
      <DashboardSidebar />

      <main className="flex-1 min-w-0 h-full px-5 sm:px-8 py-6 sm:py-8 pb-28 lg:pb-8 overflow-hidden">
        <div className="max-w-5xl h-full mx-auto">
          <TopBar name="David" />

          <BalanceCard label="Total Earned" amount="₦ 240,700" />

          {/* Stat row — horizontal scroll on mobile, grid on lg */}
          <div className="-mx-5 sm:-mx-8 lg:mx-0 mb-5">
            <div className="flex lg:grid lg:grid-cols-3 gap-3 overflow-x-auto px-5 sm:px-8 lg:px-0 snap-x snap-mandatory scrollbar-none">
              <div className="snap-start shrink-0 w-[70%] sm:w-[45%] lg:w-auto">
                <StatCard
                  label="This Month"
                  value="₦ 56,540"
                  sub="+12% vs last month"
                  icon={Wallet}
                  tone="success"
                />
              </div>
              <div className="snap-start shrink-0 w-[70%] sm:w-[45%] lg:w-auto">
                <StatCard
                  label="Pending"
                  value="₦ 25,230"
                  sub="Awaiting payout"
                  icon={Clock}
                  tone="pending"
                />
              </div>
              <div className="snap-start shrink-0 w-[70%] sm:w-[45%] lg:w-auto">
                <StatCard
                  label="Available for Withdrawal"
                  value="₦ 25,230"
                  sub="Ready to withdraw"
                  icon={ArrowDownToLine}
                  tone="success"
                />
              </div>
            </div>
          </div>

          {/* Referral link */}
          <div className="mb-5">
            <ReferralLinkBar />
          </div>

          {/* Chart */}
          <EarningsOverview />
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
}

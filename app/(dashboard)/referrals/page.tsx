import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export default function ReferralsPage() {
  const referralLink = "https://store.app/ref/ABC123";
  const stats = {
    referrals: 12,
    earned: 600,
    pending: 150,
  };

  return (
    <>
      <PageHeader
        title="Referrals"
        description="Share your link and earn cashback on signups and purchases"
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { label: "Total Referrals", value: stats.referrals },
            { label: "Total Earned", value: formatPrice(stats.earned) },
            { label: "Pending", value: formatPrice(stats.pending) },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Your Referral Link
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <code className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
              {referralLink}
            </code>
            <Button variant="secondary">Copy Link</Button>
          </div>
        </div>
      </div>
    </>
  );
}

import { PageHeader } from "@/components/layout/page-header";
import { formatPrice } from "@/lib/utils";

const transactions = [
  { id: "1", type: "Cashback", amount: 100, date: "Jun 20, 2026" },
  { id: "2", type: "Referral", amount: 50, date: "Jun 15, 2026" },
  { id: "3", type: "Purchase", amount: -200, date: "Jun 10, 2026" },
];

export default function WalletPage() {
  const balance = 150;

  return (
    <>
      <PageHeader
        title="Wallet"
        description="Manage your cashback balance and transactions"
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Available Balance
          </p>
          <p className="mt-2 text-4xl font-semibold text-zinc-900 dark:text-zinc-100">
            {formatPrice(balance)}
          </p>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            Earn ₹100 cashback on orders over ₹1,000
          </p>
        </div>

        <h2 className="mt-10 text-lg font-medium text-zinc-900 dark:text-zinc-100">
          Recent Transactions
        </h2>
        <div className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between px-6 py-4"
            >
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {tx.type}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {tx.date}
                </p>
              </div>
              <p
                className={`text-sm font-medium ${
                  tx.amount > 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-zinc-900 dark:text-zinc-100"
                }`}
              >
                {tx.amount > 0 ? "+" : ""}
                {formatPrice(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

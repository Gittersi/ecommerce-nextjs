import { formatPrice } from "@/lib/utils";

const stats = [
  { label: "Total Revenue", value: formatPrice(125000) },
  { label: "Orders", value: "342" },
  { label: "Users", value: "1,204" },
  { label: "Products", value: "48" },
];

const recentOrders = [
  { id: "#1042", customer: "Rahul S.", amount: 2499, status: "Delivered" },
  { id: "#1041", customer: "Priya M.", amount: 1599, status: "Shipped" },
  { id: "#1040", customer: "Amit K.", amount: 3299, status: "Processing" },
  { id: "#1039", customer: "Sneha R.", amount: 799, status: "Delivered" },
];

export default function AdminOverviewPage() {
  return (
    <div className="p-6 sm:p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        Overview
      </h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Welcome to the admin dashboard
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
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

      <div className="mt-8 rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Recent Orders
          </h2>
        </div>
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between px-6 py-4"
            >
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {order.id}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {order.customer}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {formatPrice(order.amount)}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {order.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

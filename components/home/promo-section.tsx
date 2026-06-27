import { Gift, Wallet, Users } from "lucide-react";

const promos = [
  {
    icon: Wallet,
    title: "Wallet Cashback",
    description:
      "Get ₹100 cashback automatically when your order total exceeds ₹1,000.",
  },
  {
    icon: Users,
    title: "Referral Rewards",
    description:
      "Share your unique link and earn cashback when friends sign up and shop.",
  },
  {
    icon: Gift,
    title: "Use or Withdraw",
    description:
      "Apply wallet balance at checkout or withdraw your earned cashback anytime.",
  },
];

export function PromoSection() {
  return (
    <section className="border-y border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Rewards That Add Up
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Shop smarter with built-in wallet and referral benefits
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {promos.map((promo) => (
            <div
              key={promo.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
                <promo.icon className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
              </div>
              <h3 className="mt-4 text-base font-medium text-zinc-900 dark:text-zinc-100">
                {promo.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                {promo.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            New Collection 2026
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl sm:leading-tight dark:text-zinc-50">
            Shop less clutter.
            <br />
            <span className="text-zinc-500 dark:text-zinc-400">
              Earn more rewards.
            </span>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-zinc-500 sm:text-lg dark:text-zinc-400">
            Curated essentials with wallet cashback on orders over ₹1,000 and
            referral rewards on every purchase.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/products" size="lg">
              Shop Now
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/referrals" variant="secondary" size="lg">
              Refer & Earn
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Cashback", value: "₹100+" },
            { label: "Products", value: "500+" },
            { label: "Happy Customers", value: "10k+" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-zinc-200 bg-white px-6 py-5 text-center dark:border-zinc-800 dark:bg-zinc-900"
            >
              <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

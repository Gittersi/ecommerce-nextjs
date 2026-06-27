import Link from "next/link";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?category=electronics", label: "Electronics" },
    { href: "/products?category=fashion", label: "Fashion" },
    { href: "/search", label: "Search" },
  ],
  account: [
    { href: "/login", label: "Sign In" },
    { href: "/register", label: "Register" },
    { href: "/orders", label: "Orders" },
    { href: "/profile", label: "Profile" },
  ],
  rewards: [
    { href: "/wallet", label: "Wallet" },
    { href: "/referrals", label: "Referrals" },
    { href: "/checkout", label: "Checkout" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Store
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Minimal shopping with wallet cashback and referral rewards on
              every order.
            </p>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="text-sm font-medium uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                {section}
              </p>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 sm:flex-row dark:border-zinc-800">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Store. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/admin"
              className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Admin
            </Link>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              Privacy
            </span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

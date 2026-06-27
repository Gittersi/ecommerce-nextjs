import { PageHeader } from "@/components/layout/page-header";

export default function SearchPage() {
  return (
    <>
      <PageHeader
        title="Search"
        description="Find products across all categories"
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <input
          type="search"
          placeholder="Search products..."
          className="w-full rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm outline-none transition-colors focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-zinc-500"
        />
        <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Start typing to search products
        </p>
      </div>
    </>
  );
}

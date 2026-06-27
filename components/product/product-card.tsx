import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      <div className="relative aspect-square overflow-hidden">
        <div
          className={`h-full w-full bg-gradient-to-br ${product.image} transition-transform duration-300 group-hover:scale-105`}
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-zinc-900 px-2.5 py-1 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
          {product.category}
        </p>
        <h3 className="mt-1 text-sm font-medium text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-100 dark:group-hover:text-zinc-300">
          {product.name}
        </h3>
        <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}

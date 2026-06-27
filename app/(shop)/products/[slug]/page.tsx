import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <div
          className={`aspect-square rounded-2xl bg-gradient-to-br ${product.image}`}
        />
        <div className="flex flex-col">
          <p className="text-sm uppercase tracking-wider text-zinc-400">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            {product.description}
          </p>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            Orders over ₹1,000 earn ₹100 wallet cashback automatically.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/cart" size="lg" className="sm:flex-1">
              Add to Cart
            </Button>
            <Button
              href="/checkout"
              variant="secondary"
              size="lg"
              className="sm:flex-1"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

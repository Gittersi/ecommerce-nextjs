import { PlaceholderPage } from "@/components/layout/page-header";

export default function CartPage() {
  return (
    <PlaceholderPage
      title="Your Cart"
      description="Your cart is empty. Browse products and add items to get started."
      backHref="/products"
      backLabel="Browse Products"
    />
  );
}

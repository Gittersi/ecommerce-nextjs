import { PlaceholderPage } from "@/components/layout/page-header";

export default function CheckoutPage() {
  return (
    <PlaceholderPage
      title="Checkout"
      description="Checkout with Razorpay or Stripe will be integrated here. Wallet balance can be applied at checkout."
      backHref="/cart"
      backLabel="Back to Cart"
    />
  );
}

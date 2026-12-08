import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Returns & Refunds | Zhurie & Co",
  "Read the returns and refund information for orders placed with Zhurie & Co in Zambia.",
  "/returns",
);

export default function ReturnsPage() {
  return (
    <div className="space-y-6 rounded-[2rem] border border-[#eadfce] bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8d6e63]">Returns</p>
      <h1 className="text-3xl font-semibold text-slate-900">Returns & refund policy</h1>
      <p className="max-w-3xl text-slate-600">
        Returns and refunds will be handled according to the store&apos;s final policy and the product condition on delivery.
      </p>
    </div>
  );
}

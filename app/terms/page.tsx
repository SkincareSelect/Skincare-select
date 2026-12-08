import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Terms & Conditions | Zhurie & Co",
  "Review the terms for ordering, payment, delivery and account access at Zhurie & Co.",
  "/terms",
);

export default function TermsPage() {
  return (
    <div className="space-y-6 rounded-[2rem] border border-[#eadfce] bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8d6e63]">Terms</p>
      <h1 className="text-3xl font-semibold text-slate-900">Terms & conditions</h1>
      <p className="max-w-3xl text-slate-600">
        Orders, delivery, payment confirmation and account access are subject to the store&apos;s final commercial terms.
      </p>
    </div>
  );
}

import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "FAQs | Orders, Payments & Delivery | Zhurie & Co",
  "Find answers about ordering from Zhurie & Co, payment options and delivery across Zambia.",
  "/faq",
);

export default function FaqPage() {
  const faqs = [
    ["How do I place an order?", "Browse the shop, add items to cart and complete checkout as a guest or signed-in customer."],
    ["Which payment methods are supported?", "Airtel Money and Zamtel Money are currently available at checkout. Select a method to see its payment instructions."],
    ["Do you deliver across Zambia?", "Yes. We offer Lusaka and countrywide deliveries. Delivery fees apply and vary by destination."],
  ];

  return (
    <div className="space-y-6 rounded-[2rem] border border-[#eadfce] bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8d6e63]">FAQs</p>
      <h1 className="text-3xl font-semibold text-slate-900">Frequently asked questions</h1>
      <div className="grid gap-4">
        {faqs.map(([question, answer]) => (
          <div key={question} className="rounded-[1.5rem] bg-[#fbf7f2] p-5">
            <p className="font-semibold text-slate-900">{question}</p>
            <p className="mt-2 text-sm text-slate-600">{answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

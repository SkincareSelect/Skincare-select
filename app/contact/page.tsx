import { getSettings } from "@/app/lib/store-data";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Contact Zhurie & Co | Customer Care in Zambia",
  "Contact Zhurie & Co in Zambia for customer care, WhatsApp support, payment information and store hours.",
  "/contact",
);

export default function ContactPage() {
  const settings = getSettings();

  return (
    <div className="space-y-6 rounded-[2rem] border border-[#eadfce] bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8d6e63]">Contact</p>
      <h1 className="text-3xl font-semibold text-slate-900">Get in touch</h1>
      <div className="grid gap-3 text-slate-600">
        <p>Customer care: {settings.phoneNumber}</p>
        <p>Customer care (WhatsApp): {settings.whatsappNumber}</p>
        <p>Zamtel Money: {settings.zamtelNumber}</p>
        <p>Airtel Money: {settings.airtelNumber}</p>
        <p>
          Email:{" "}
          <a href={`mailto:${settings.storeEmail}`} className="underline underline-offset-2">
            {settings.storeEmail}
          </a>
        </p>
        <p>Business hours: {settings.businessHours}</p>
      </div>
    </div>
  );
}

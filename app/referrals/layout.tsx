import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Referral Rewards | Zhurie & Co",
  "Share Zhurie & Co with friends and explore referral rewards for online shopping in Zambia.",
  "/referrals",
);

export default function ReferralsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { landingPages } from "@/lib/landing";

const c = landingPages["joint-replacement-rehabilitation-sydney"];
const title = "Knee & Hip Replacement Rehab Sydney | Fletcher";
const description = "Physio before and after knee or hip replacement in Sydney: home visits around Olympic Park, Inner West, Ryde and Parramatta, or our Sydney clinics.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/joint-replacement-rehabilitation-sydney" },
  openGraph: {
    type: "website",
    siteName: "Fletcher Physiotherapy",
    locale: "en_AU",
    title,
    description,
    url: "/joint-replacement-rehabilitation-sydney",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630, alt: "Fletcher Physiotherapy knee and hip replacement rehabilitation in Sydney" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og-default.png"] },
};

export default function Page() {
  return <LandingPage c={c} />;
}

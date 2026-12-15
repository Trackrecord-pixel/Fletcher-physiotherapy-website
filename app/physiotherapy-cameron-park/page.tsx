import type { Metadata } from "next";
import SuburbPage from "@/components/SuburbPage";
import { suburbs } from "@/lib/site";

const s = suburbs.find((x) => x.slug === "physiotherapy-cameron-park")!;

export const metadata: Metadata = {
  title: { absolute: "Physio Cameron Park | Home Visit Physiotherapy | Fletcher" },
  description:
    "Physiotherapy in Cameron Park, Lake Macquarie NSW. Home visit physio for older adults, NDIS, Support at Home and falls prevention.",
  alternates: { canonical: "/physiotherapy-cameron-park" },
  openGraph: {
    type: "website",
    siteName: "Fletcher Physiotherapy",
    locale: "en_AU",
    title: "Physio Cameron Park | Home Visit Physiotherapy | Fletcher",
    description:
      "Physiotherapy in Cameron Park, Lake Macquarie NSW. Home visit physio for older adults, NDIS, Support at Home and falls prevention.",
    url: "/physiotherapy-cameron-park",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630, alt: "Fletcher Physiotherapy home visit physiotherapy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Physio Cameron Park | Home Visit Physiotherapy | Fletcher",
    description:
      "Physiotherapy in Cameron Park, Lake Macquarie NSW. Home visit physio for older adults, NDIS, Support at Home and falls prevention.",
    images: ["/images/og-default.png"],
  },
};

export default function Page() {
  return <SuburbPage s={s} />;
}

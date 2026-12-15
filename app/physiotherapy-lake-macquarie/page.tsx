import type { Metadata } from "next";
import SuburbPage from "@/components/SuburbPage";
import { suburbs } from "@/lib/site";

const s = suburbs.find((x) => x.slug === "physiotherapy-lake-macquarie")!;

export const metadata: Metadata = {
  title: { absolute: "Physio Lake Macquarie | Home Visits & Pain Physio | Fletcher" },
  description:
    "Physio across Lake Macquarie: home visits in Warners Bay, Belmont, Charlestown, Toronto and more, or our Jesmond clinic. Persistent pain, NDIS, Support at Home.",
  alternates: { canonical: "/physiotherapy-lake-macquarie" },
  openGraph: {
    type: "website",
    siteName: "Fletcher Physiotherapy",
    locale: "en_AU",
    title: "Physio Lake Macquarie | Home Visits & Pain Physio | Fletcher",
    description:
      "Physio across Lake Macquarie: home visits in Warners Bay, Belmont, Charlestown, Toronto and more, or our Jesmond clinic. Persistent pain, NDIS, Support at Home.",
    url: "/physiotherapy-lake-macquarie",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630, alt: "Fletcher Physiotherapy home visit physiotherapy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Physio Lake Macquarie | Home Visits & Pain Physio | Fletcher",
    description:
      "Physio across Lake Macquarie: home visits in Warners Bay, Belmont, Charlestown, Toronto and more, or our Jesmond clinic. Persistent pain, NDIS, Support at Home.",
    images: ["/images/og-default.png"],
  },
};

export default function Page() {
  return <SuburbPage s={s} />;
}

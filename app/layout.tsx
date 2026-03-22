import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

import "@/app/globals.css";
import { RootChrome } from "@/components/site/root-chrome";
import { campaignProfile } from "@/lib/campaign-content";

export const metadata: Metadata = {
  title: {
    default: `${campaignProfile.siteMeta.title} | ElectTJ`,
    template: `%s | ElectTJ`,
  },
  description: campaignProfile.siteMeta.description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://electtj.com"),
  openGraph: {
    title: `${campaignProfile.siteMeta.title} | ElectTJ`,
    description: campaignProfile.siteMeta.description,
    images: [{ url: campaignProfile.heroImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${campaignProfile.siteMeta.title} | ElectTJ`,
    description: campaignProfile.siteMeta.description,
    images: [campaignProfile.heroImage],
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <RootChrome>{children}</RootChrome>
        <Toaster position="top-right" richColors theme="dark" />
      </body>
    </html>
  );
}

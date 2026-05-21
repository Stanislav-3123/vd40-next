import "./globals.css";
import { PropsWithChildren } from "react";
import type { Metadata } from "next";

import { textFont } from "@/lib/fonts";
import { PropsWithLanguage, i18n } from "@/lib/i18n";
import { Layout } from "@/components/layout";

export const metadata: Metadata = {
  title: "VD-40",
  description: "Yohoho",
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

type RootLayoutProps = PropsWithChildren & PropsWithLanguage;

export default function RootLayout({
  children,
  params: { lang },
}: RootLayoutProps) {
  return (
    <html lang={lang}>
      <body className={textFont.className}>
        <Layout lang={lang}>{children}</Layout>
      </body>
    </html>
  );
}

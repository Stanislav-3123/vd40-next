import { PropsWithChildren } from "react";
import { Locale, getDictionary } from "@/lib/i18n";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Cookies } from "../Cookies";

type LayoutProps = PropsWithChildren & {
  lang: Locale;
};

export async function Layout({ lang, children }: LayoutProps) {
  const dict = await getDictionary(lang, "layout");
  return (
    <div className="bg-back text-white overflow-x-hidden">
      <Cookies />
      <Header {...dict.header} />
      <main className="container px-2 lg:px-0 py-[120px] lg:py-40 min-h-screen">
        {children}
      </main>
      <Footer {...dict.footer} />
    </div>
  );
}

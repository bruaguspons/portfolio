import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { routing } from "@/i18n/routing";
import { montserrat } from "@/lib/fonts";
import {
  siteUrl,
  SITE_NAME,
  SITE_OG_IMAGE,
  OG_LOCALES,
} from "@/lib/site";
import { CAREER_START, fullYearsSince } from "@/lib/career";
import NextIntlProvider from "@/components/providers/NextIntlProvider";

import Header from "@/components/layout/Header/Header";
import GreyBg from "@/components/layout/GreyBg";
import SocialMediaPanel from "@/components/layout/SocialMediaPanel";
import InfoTag from "@/components/layout/InfoTag";
import Footer from "@/components/layout/Footer";
import AOSProvider from "@/components/ui/AOSProvider";
import GrainientWithLoader from "@/components/ui/GrainientWithLoader";
import "../globals.css";

type Params = Promise<{ locale: string }>;

export function generateStaticParams(): { locale: string }[] {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "META" });
  const title = t("TITLE");
  const description = t("DESCRIPTION", { years: fullYearsSince(CAREER_START, new Date()) });
  const url = siteUrl(`${locale}/`);

  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: title,
      template: "%s | Bruno Pons",
    },
    description,
    authors: [{ name: "Bruno Pons" }],
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, siteUrl(`${l}/`)])
      ),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: SITE_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l]),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_OG_IMAGE],
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0f0f0" },
    { media: "(prefers-color-scheme: dark)", color: "#13151A" },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Params;
}): Promise<ReactNode> {
  const { locale } = await params;

  if (!routing.locales.includes(locale as typeof routing.locales[number])) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const tA11y = await getTranslations({ locale, namespace: "A11Y" });

  return (
    <html
      lang={locale}
      className="dark scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={cn(
          montserrat.className,
          "antialiased flex min-h-screen flex-col text-neutral-50 bg-transparent"
        )}
      >
        <a
          href="#main-content"
          className={cn(
            "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000]",
            "focus:rounded-xl focus:bg-navy-950 focus:px-5 focus:py-3 focus:font-semibold focus:text-neutral-50",
            "focus:outline-2 focus:outline-offset-2 focus:outline-blue-500"
          )}
        >
          {tA11y("SKIP_LINK")}
        </a>
        <noscript>
          <style>{"[data-aos]{opacity:1 !important;transform:none !important}"}</style>
        </noscript>
        <NextIntlProvider messages={messages} locale={locale}>
          <AOSProvider>
            <GrainientWithLoader />
            <GreyBg />
            <Header />
            <main
              id="main-content"
              tabIndex={-1}
              className={cn(
                "relative z-10 flex grow flex-col items-start justify-center focus:outline-none",
                "w-full px-[10vw]"
              )}
            >
              {children}
            </main>
            <SocialMediaPanel />
            <InfoTag />
            <Footer />
          </AOSProvider>
        </NextIntlProvider>
      </body>
    </html>
  );
}

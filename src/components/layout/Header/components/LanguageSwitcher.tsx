"use client";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { navSubjectManager } from "@/lib/nav.service";

type Locale = typeof routing.locales[number];

const LanguageSwitcher = (): React.ReactNode => {
  const locale = useLocale() as Locale;
  const t = useTranslations("A11Y");
  const tLang = useTranslations("LANGUAGES");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  // Move the pill immediately on click instead of waiting for the navigation to resolve.
  const [displayedLocale, setDisplayedLocale] = useOptimistic(locale);
  const activeIndex = routing.locales.indexOf(displayedLocale);

  // Two locales: any click on the switcher toggles to the other one.
  const nextLocale = routing.locales[(activeIndex + 1) % routing.locales.length];

  const toggle = (event: React.MouseEvent<HTMLAnchorElement>): void => {
    // Let the browser handle modifier clicks (open in new tab, etc.).
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navSubjectManager.setSubject(false);

    startTransition(() => {
      setDisplayedLocale(nextLocale);
      // Same page in the other language: keep the reader's scroll position and section anchor.
      router.push(`/${nextLocale}${window.location.hash}`, { scroll: false });
    });
  };

  return (
    <Link
      href={`/${nextLocale}`}
      hrefLang={nextLocale}
      lang={nextLocale}
      aria-label={`${t("LANGUAGE")}: ${tLang(nextLocale)}`}
      aria-busy={isPending}
      onClick={toggle}
      className={cn(
        "relative grid grid-cols-2 shrink-0 h-8 p-0.5 cursor-pointer",
        "rounded-full border border-white/10 bg-navy-950/40",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500",
        isPending && "opacity-70"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full",
          "bg-linear-to-r from-blue-500 to-cyan-400 shadow-md shadow-blue-500/30",
          "transition-transform duration-300 ease-out motion-reduce:transition-none"
        )}
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {routing.locales.map((l) => (
        <span
          key={l}
          aria-hidden="true"
          data-locale={l}
          data-active={l === displayedLocale}
          className={cn(
            "relative z-10 flex items-center justify-center min-w-9 px-2 rounded-full",
            "text-xs font-bold uppercase tracking-wider",
            "transition-colors duration-300",
            l === displayedLocale ? "text-navy-950" : "text-neutral-300"
          )}
        >
          {l}
        </span>
      ))}
    </Link>
  );
};

export default LanguageSwitcher;

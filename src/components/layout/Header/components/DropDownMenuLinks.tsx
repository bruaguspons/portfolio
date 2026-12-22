"use client";
import { useTranslations } from "next-intl";
import { navSubjectManager } from "@/lib/nav.service";
import { useEffect, useRef, useState } from "react";

const DropDownMenuLinks = (): React.ReactNode => {
  const t = useTranslations("A11Y");
  const [showNav, setShowNav] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const subject = navSubjectManager.getSubject();
    const sub = subject.subscribe((data) => setShowNav(data));
    return (): void => sub.unsubscribe();
  }, []);

  useEffect(() => {
    if (!showNav) return;

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key !== "Escape") return;
      navSubjectManager.setSubject(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return (): void => document.removeEventListener("keydown", onKeyDown);
  }, [showNav]);

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={t("MENU")}
      aria-expanded={showNav}
      aria-controls="mobile-nav"
      onClick={() => navSubjectManager.setSubject(!showNav)}
      className={"flex flex-col justify-center items-center h-4/5 aspect-square p-2 border-none bg-transparent gap-2 group ml-2 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"}
    >
      <div className={`bg-neutral-200 h-0.5 w-full rounded-full transition duration-500 origin-left group-active:bg-linear-to-r group-active:from-purple-500 group-active:to-blue-500 ${showNav ? "rotate-45" : "rotate-0"}`} />
      <div className={`bg-neutral-200 h-0.5 w-full rounded-full transition duration-500 origin-left group-active:bg-linear-to-r group-active:from-purple-500 group-active:to-blue-500 ${showNav ? "opacity-0" : "opacity-100"}`} />
      <div className={`bg-neutral-200 h-0.5 w-full rounded-full transition duration-500 origin-left group-active:bg-linear-to-r group-active:from-purple-500 group-active:to-blue-500 ${showNav ? "-rotate-45" : "rotate-0"}`} />
    </button>
  );
};
export default DropDownMenuLinks;
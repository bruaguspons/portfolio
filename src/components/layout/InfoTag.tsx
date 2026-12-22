"use client";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { greyBgSubjectManager } from "@/lib/greyBg.service";

const InfoTag = (): React.ReactNode => {
  const t = useTranslations("A11Y");
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const sub = greyBgSubjectManager.getSubject().subscribe(setPanelOpen);
    return (): void => sub.unsubscribe();
  }, []);

  return (
    <button
      id="infoTag"
      type="button"
      aria-expanded={panelOpen}
      aria-controls="social-panel"
      onClick={() => greyBgSubjectManager.setSubject(true)}
      aria-label={t("INFO")}
      className="fixed bottom-10 right-0 h-14 w-20 bg-linear-to-r from-blue-500 to-cyan-400 rounded-s-full translate-x-0 md:translate-x-5 md:hover:translate-x-0 focus-visible:translate-x-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-transform duration-150 z-20 p-1 cursor-pointer"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-full aspect-square"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      ><path stroke="none" d="M0 0h24v24H0z" fill="none"></path><path
          d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"></path><path d="M12 9h.01"
        ></path><path d="M11 12h1v4h1"></path></svg>
    </button>
  );
};
export default InfoTag;
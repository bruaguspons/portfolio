"use client";
import { useTranslations } from "next-intl";
import { greyBgSubjectManager } from "@/lib/greyBg.service";

const CloseSocialMediaPanel = (): React.ReactNode => {
  const t = useTranslations("A11Y");

  return (
    <button
      type="button"
      aria-label={t("CLOSE_PANEL")}
      onClick={() => greyBgSubjectManager.setSubject(false)}
      className="w-8 sm:w-6 aspect-square m-[10%] fixed group cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
    >
      <div
        className={`absolute top-0 left-0 right-0 bottom-0 m-auto h-1/6 w-full rounded-full transition duration-150 bg-neutral-50 rotate-45 bg-background-100 group-hover:bg-linear-to-r group-hover:from-blue-500 group-hover:to-cyan-400
        
        group-active:bg-linear-to-r group-active:from-blue-500 group-active:to-cyan-400
        `}
      >
      </div>
      <div
        className={`absolute top-0 left-0 right-0 bottom-0 m-auto h-1/6 w-full rounded-full transition duration-150 bg-neutral-50 -rotate-45 bg-background-100 group-hover:bg-linear-to-r group-hover:from-blue-500 group-hover:to-cyan-400
        
        group-active:bg-linear-to-r group-active:from-blue-500 group-active:to-cyan-400
        `}
      >
      </div>
    </button>
  );
};
export default CloseSocialMediaPanel;
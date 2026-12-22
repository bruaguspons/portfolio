"use client";

import Section from "@/components/ui/Section";
import Image from "next/image";
import Subtitle from "@/components/ui/Subtitle";
import TextColor from "@/components/ui/TextColor";
import TextContent from "@/components/ui/TextContent";
import { useLocale, useTranslations } from "next-intl";
import { EXPERIENCE, findEntry, formatPeriod } from "@/lib/career";
import type { ClassValue } from "clsx";
import { assetUrl } from "@/lib/site";
import type { ExperienceItem } from "./types/experience";

interface Props {
  headerHeight: ClassValue;
}

const Experience = ({ headerHeight }: Props): React.ReactNode => {
  const t = useTranslations("EXPERIENCE");
  const items = t.raw("ITEMS") as ExperienceItem[];
  const locale = useLocale();
  const periodOf = (id: string): string => {
    const { start, end } = findEntry(EXPERIENCE, id);
    return formatPeriod(start, end, locale, t("PRESENT"));
  };

  return (
    <Section id="experience" headerHeight={headerHeight}>
      <Subtitle>
        {t("TITLE.1")}
        <TextColor>{t("TITLE.2")}</TextColor>
      </Subtitle>

      {items.map((item, index) => (
        <div key={index} className="mb-10 flex flex-col gap-4 md:flex-row md:items-start md:gap-10 xl:gap-14">
          <div data-aos="fade-right" className="flex flex-none flex-row items-center gap-4 md:w-40 md:flex-col md:items-start md:gap-3 xl:w-44">
            <div className="relative h-24 w-24 flex-none md:h-32 md:w-32 xl:h-36 xl:w-36">
              <Image
                className="rounded-xl object-cover"
                src={assetUrl(item.IMAGE_SRC)}
                alt=""
                fill
                sizes="(min-width: 1280px) 9rem, (min-width: 768px) 8rem, 6rem"
              />
            </div>
            <div>
              <h3 className="text-base font-bold text-neutral-50">{item.TITLE}</h3>
              <p className="mt-1 text-sm text-neutral-300">{periodOf(item.ID)}</p>
            </div>
          </div>

          <TextContent CONTENT={item.CONTENT} />
        </div>
      ))}

    </Section>
  );
};

export default Experience;

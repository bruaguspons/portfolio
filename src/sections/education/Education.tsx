"use client";

import Section from "@/components/ui/Section";
import Subtitle from "@/components/ui/Subtitle";
import TextColor from "@/components/ui/TextColor";
import TextContent from "@/components/ui/TextContent";
import Timeline, { type TimelineItem } from "@/components/ui/Timeline";
import { useLocale, useTranslations } from "next-intl";
import { EDUCATION, findEntry, formatPeriod, yearOf } from "@/lib/career";
import type { ClassValue } from "clsx";

interface Props {
  headerHeight: ClassValue;
}

const Education = ({ headerHeight }: Props): React.ReactNode => {
  const t = useTranslations("EDUCATION");
  const content = t.raw("CONTENT") as (string | { highlight: string })[][];
  const locale = useLocale();
  const rawItems = t.raw("ITEMS") as (TimelineItem & { ID: string })[];
  const items: TimelineItem[] = rawItems.map(({ ID, TITLE, CONTENT }) => {
    const { start, end } = findEntry(EDUCATION, ID);
    return {
      TITLE,
      DATE: formatPeriod(start, end, locale, t("PRESENT")),
      CONTENT: CONTENT?.map((text) =>
        text.replace("{year}", end ? String(yearOf(end)) : ""),
      ),
    };
  });

  return (
    <Section id="education" headerHeight={headerHeight}>
      <Subtitle>
        {t("TITLE.1")}
        <TextColor>{t("TITLE.2")}</TextColor>
      </Subtitle>

      <div className="flex flex-col md:flex-row items-start gap-8 xl:gap-16">
        <TextContent CONTENT={content} />

        <div data-aos="zoom-in">
          <Timeline items={items} />
        </div>
      </div>

    </Section>
  );
};

export default Education;

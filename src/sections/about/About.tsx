"use client";

import Section from "@/components/ui/Section";
import Subtitle from "@/components/ui/Subtitle";
import TextColor from "@/components/ui/TextColor";
import TextContent from "@/components/ui/TextContent";
import { useLocale, useTranslations } from "next-intl";
import { CAREER_START, fullYearsSince, spellNumber } from "@/lib/career";
import { useCurrentDate } from "@/hooks/useCurrentDate";
import type { ClassValue } from "clsx";

interface Props {
  headerHeight: ClassValue;
}

const About = ({ headerHeight }: Props): React.ReactNode => {
  const t = useTranslations("ABOUT");
  const content = t.raw("CONTENT") as (string | { highlight: string })[][];
  const locale = useLocale();
  const years = fullYearsSince(CAREER_START, useCurrentDate());
  const yearsText = `${spellNumber(years, locale)} ${t(years === 1 ? "YEAR" : "YEARS")}`;

  return (
    <Section id="about" headerHeight={headerHeight}>
      <Subtitle>
        {t("TITLE.1")}
        <TextColor>{t("TITLE.2")}</TextColor>
        {t("TITLE.3")}
      </Subtitle>

      <TextContent CONTENT={content} values={{ years: yearsText }} />

    </Section>
  );
};

export default About;

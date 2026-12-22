import Carousel from "@/components/ui/Carousel";
import Css3 from "@/icons/tech/Css3";
import Docker from "@/icons/tech/Docker";
import Go from "@/icons/tech/Go";
import Html5 from "@/icons/tech/Html5";
import Java from "@/icons/tech/Java";
import Javascript from "@/icons/tech/Javascript";
import Kotlin from "@/icons/tech/Kotlin";
import Mongodb from "@/icons/tech/Mongodb";
import Nodejs from "@/icons/tech/Nodejs";
import ReactIcon from "@/icons/tech/React";
import Redux from "@/icons/tech/Redux";
import Tailwindcss from "@/icons/tech/Tailwindcss";
import Typescript from "@/icons/tech/Typescript";
import type { ClassValue } from "clsx";
import FlipTitle from "./components/FlipTitle";
import Postgresql from "@/icons/tech/Postgresql";
import Section from "@/components/ui/Section";
import Image from "next/image";
import { cvUrl, assetUrl } from "@/lib/site";
import { useLocale, useTranslations } from "next-intl";
import Spring from "@/icons/tech/Spring";

interface Props {
  headerHeight: ClassValue;
}

const CTA_BASE =
  "inline-flex min-h-11 items-center justify-center rounded-xl px-6 py-2.5 text-base font-semibold motion-safe:transition motion-safe:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95";

const Home = ({headerHeight}: Props): React.ReactNode => {
  const t = useTranslations("HERO");
  const locale = useLocale();

  return (
    <Section id="home" className="h-dvh min-h-dvh flex flex-col" headerHeight={headerHeight}>
      <div className="grow flex flex-col items-center">
        <div className="w-full flex-1 flex flex-col-reverse md:flex-row items-center justify-center md:justify-between gap-6 md:gap-8 max-w-196 xl:max-w-5xl 2xl:max-w-6xl">
          <div className="flex flex-col items-center sm:items-start gap-6 xl:gap-8">
            <FlipTitle />
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <a
                href="#contact"
                className={`${CTA_BASE} bg-linear-to-r from-blue-500 to-cyan-400 text-navy-950 hover:brightness-110`}
              >
                {t("CTA_CONTACT")}
              </a>
              <a
                href={cvUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${CTA_BASE} border border-white/30 text-neutral-50 hover:border-blue-400 hover:bg-white/10`}
              >
                {t("CTA_CV")}
              </a>
            </div>
          </div>
          <Image
            className="flex-none h-auto w-1/2 sm:w-2/5 md:w-2/5 aspect-square rounded-full object-cover"
            src={assetUrl("bruno_pons.webp")}
            alt="Bruno Pons"
            sizes="(min-width: 768px) 40vw, 50vw"
            width={600}
            height={600}
            fetchPriority="high"
            loading="eager"
          />
        </div>

        <div className="w-full mb-6">
          <Carousel>
            <Carousel.DuplicateItems>
              <Carousel.Item><Html5 className="w-10 h-10" /> Html 5</Carousel.Item>
              <Carousel.Item><Css3 className="w-10 h-10" /> Css 3</Carousel.Item>
              <Carousel.Item><Javascript className="w-10 h-10" /> Javascript</Carousel.Item>
              <Carousel.Item><Typescript className="w-10 h-10" /> Typescript</Carousel.Item>
              <Carousel.Item><ReactIcon className="w-10 h-10" /> React</Carousel.Item>
              <Carousel.Item><Redux className="w-10 h-10" /> Redux</Carousel.Item>
              <Carousel.Item><Tailwindcss className="w-10 h-10" /> Tailwindcss</Carousel.Item>
              <Carousel.Item><Nodejs className="w-10 h-10" /> Nodejs</Carousel.Item>
              <Carousel.Item><Go className="w-10 h-10" /> Go</Carousel.Item>
              <Carousel.Item><Java className="w-10 h-10" /> Java</Carousel.Item>
              <Carousel.Item><Kotlin className="w-10 h-10" /> Kotlin</Carousel.Item>
              <Carousel.Item><Spring className="w-10 h-10" /> Spring</Carousel.Item>
              <Carousel.Item><Docker className="w-10 h-10" /> Docker</Carousel.Item>
              <Carousel.Item><Postgresql className="w-10 h-10" /> Postgresql</Carousel.Item>
              <Carousel.Item><Mongodb className="w-10 h-10" /> Mongodb</Carousel.Item>
            </Carousel.DuplicateItems>
          </Carousel>
        </div>
      </div>
    </Section>
  );
};
export default Home;

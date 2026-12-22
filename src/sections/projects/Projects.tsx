import Subtitle from "@/components/ui/Subtitle";
import TextColor from "@/components/ui/TextColor";
import { useTranslations } from "next-intl";
import ProjectItem from "./components/ProjectItem";
import type { ClassValue } from "clsx";
import Section from "@/components/ui/Section";
import { assetUrl } from "@/lib/site";
import type { Project } from "./types/project";

interface Props {
  headerHeight: ClassValue;
}

const LIST_OF_PROJECTS: Project[] = [
  {
    id: "fjm",
    title: "Fast Java Manager",
    imgUrl: assetUrl("projects/fjm.webp"),
    repoUrl: "https://github.com/bruaguspons/fjm",
    tags: ["Rust", "CLI"]
  },
  {
    id: "kotlin",
    title: "Kotlin Microservices Ecommerce",
    imgUrl: assetUrl("projects/kotlin-icon.svg"),
    repoUrl: "https://github.com/bruaguspons/microservices-kotlin-ecommerce",
    tags: ["Kotlin", "Spring Boot", "RabbitMQ", "Docker"]
  },
  {
    id: "java",
    title: "Java Microservices Ecommerce",
    imgUrl: assetUrl("projects/java-icon.svg"),
    repoUrl: "https://github.com/bruaguspons/microservices-java-ecommerce",
    tags: ["Java", "Spring Boot", "RabbitMQ", "Docker"]
  },
  {
    id: "chess",
    title: "Chess Game",
    imgUrl: assetUrl("projects/chess-icon.png"),
    repoUrl: "https://github.com/bruaguspons/chess",
    tags: ["React", "TypeScript", "Vite"]
  },
  {
    id: "spotify",
    title: "Spotify Clone",
    imgUrl: assetUrl("projects/spotify-icon.svg"),
    repoUrl: "https://github.com/bruaguspons/spotify-clone-react",
    tags: ["React", "Express", "Prisma", "PostgreSQL"]
  },
  {
    id: "space",
    title: "Space Invaders",
    imgUrl: assetUrl("projects/space-icon.svg"),
    repoUrl: "https://github.com/bruaguspons/SpaceInvaders",
    demoUrl: "https://bruaguspons.github.io/SpaceInvaders/",
    tags: ["TypeScript", "HTML", "CSS"]
  },
  {
    id: "patterns",
    title: "Design Patterns",
    imgUrl: assetUrl("projects/go-icon.svg"),
    repoUrl: "https://github.com/bruaguspons/design-patterns",
    tags: ["Go", "TypeScript", "Python"]
  }
];

const Projects = ({ headerHeight }: Props): React.ReactNode => {
  const t = useTranslations("PROJECTS");

  return (
    <Section id="projects" headerHeight={headerHeight}>

      <Subtitle>
        {t("TITLE.1")}
        <TextColor>{t("TITLE.2")}</TextColor>
      </Subtitle>

      <ul
        data-aos="zoom-in"
        className="relative grid grid-cols-1 gap-4 xl:gap-6 mx-auto md:grid-cols-2 lg:grid-cols-3 max-w-5xl xl:max-w-6xl"
      >
        {LIST_OF_PROJECTS.map((project) => (
          <ProjectItem
            key={project.id}
            {...project}
            description={t(`ITEMS.${project.id}`)}
            codeLabel={t("VIEW_CODE", { name: project.title })}
            demoLabel={t("VIEW_DEMO", { name: project.title })}
            codeText={t("CODE")}
            demoText={t("DEMO")}
          />
        ))}
      </ul>

    </Section>
  );
};

export default Projects;

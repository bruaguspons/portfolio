import Image from "next/image";
import type { Project } from "../types/project";

interface Props extends Project {
  description: string;
  codeLabel: string;
  demoLabel: string;
  codeText: string;
  demoText: string;
}

const ExternalIcon = (): React.ReactNode => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-4 w-4 flex-none"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const ProjectItem = ({
  title,
  imgUrl,
  repoUrl,
  demoUrl,
  tags,
  description,
  codeLabel,
  demoLabel,
  codeText,
  demoText
}: Props): React.ReactNode => (
  <li
    className={[
      "group relative flex flex-col gap-4 p-6 rounded-2xl border border-navy-900 bg-navy-950/80",
      "motion-safe:transition motion-safe:duration-300",
      "hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10",
      "focus-within:-translate-y-1 focus-within:border-blue-500 focus-within:shadow-lg focus-within:shadow-blue-500/10",
      "motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0"
    ].join(" ")}
  >
    <Image
      src={imgUrl}
      className="h-14 w-14 object-contain"
      alt=""
      width={56}
      height={56}
      loading="lazy"
    />

    <h3 className="text-lg font-bold leading-snug">
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={codeLabel}
        className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-blue-500"
      >
        {title}
      </a>
    </h3>

    <p className="grow text-sm text-neutral-300">{description}</p>

    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-neutral-200"
        >
          {tag}
        </li>
      ))}
    </ul>

    <div className="flex items-center justify-between gap-4 text-sm font-semibold">
      <span
        aria-hidden="true"
        className="flex items-center gap-1 text-neutral-300 group-hover:text-blue-400 group-focus-within:text-blue-400"
      >
        {codeText}
        <ExternalIcon />
      </span>

      {demoUrl && (
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={demoLabel}
          className="relative z-10 flex min-h-8 items-center gap-1 rounded-md px-2 text-cyan-300 hover:text-cyan-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          {demoText}
          <ExternalIcon />
        </a>
      )}
    </div>
  </li>
);

export default ProjectItem;

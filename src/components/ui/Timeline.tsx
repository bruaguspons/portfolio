"use client";
import { cn } from "@/lib/utils";
import { useId, useState } from "react";
import type { TimelineItem } from "./types/timeline";

export type { TimelineItem };

interface Props {
  items: TimelineItem[];
}

const Timeline = ({ items }: Props): React.ReactNode => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  const toggle = (index: number): void => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* top spacer */}
      <div className="ml-6 w-px h-12 bg-linear-to-t from-zinc-300 to-transparent"></div>

      <div className="relative ml-6">
        {/* vertical line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-zinc-300"></div>

        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const hasContent = Boolean(item.CONTENT && item.CONTENT.length > 0);
          const contentId = `${baseId}-content-${index}`;

          return (
            <div
              key={index}
              className={cn(
                "ml-6 group",
                index < items.length - 1 ? "mb-10" : "mb-0"
              )}
            >
              {/* dot */}
              <span
                className={cn(
                  "absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white transition-all duration-300",
                  isOpen
                    ? "bg-linear-to-br from-blue-500 to-cyan-400"
                    : "bg-zinc-300",
                  "group-hover:bg-linear-to-br group-hover:from-blue-500 group-hover:to-cyan-400",
                  "group-focus-within:bg-linear-to-br group-focus-within:from-blue-500 group-focus-within:to-cyan-400"
                )}
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-white"></span>
              </span>

              {/* Card */}
              <div className="relative bg-navy-900/30 backdrop-blur-md p-4 rounded-lg border border-navy-800/30 shadow-sm transition-all duration-300 hover:shadow-lg overflow-hidden">
                
                {/* animated top border */}
                <div
                  className={cn(
                    "absolute top-0 left-0 h-0.5 w-full bg-blue-500 origin-left transition-transform duration-500",
                    isOpen ? "scale-x-100" : "scale-x-0",
                    "group-hover:scale-x-100 group-focus-within:scale-x-100"
                  )}
                  aria-hidden="true"
                ></div>

                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={hasContent ? isOpen : undefined}
                  aria-controls={hasContent ? contentId : undefined}
                  className="w-full text-left cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
                >

                  {item.DATE && (
                    <time
                      className={cn(
                        "text-sm transition-colors duration-300",
                        isOpen ? "text-blue-400" : "text-neutral-200",
                        "group-hover:text-blue-400 group-focus-within:text-blue-400"
                      )}
                    >
                      {item.DATE}
                    </time>
                  )}

                  <h3
                    className={cn(
                      "font-semibold text-neutral-100 transition-colors duration-300",
                      isOpen && "text-blue-400",
                      "group-hover:text-blue-400 group-focus-within:text-blue-400"
                    )}
                  >
                    {item.TITLE}
                  </h3>
                </button>

                {hasContent && (
                  <p
                    id={contentId}
                    className={cn(
                      "text-sm text-neutral-300 mt-1 overflow-hidden transition-all duration-300",
                      isOpen ? "opacity-100 max-h-96" : "opacity-0 max-h-0",
                      "group-hover:opacity-100 group-hover:max-h-96",
                      "motion-reduce:transition-none"
                    )}
                  >
                    {item.CONTENT?.join(" ")}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* bottom spacer */}
      <div className="ml-6 w-px h-12 bg-linear-to-t to-zinc-300 from-transparent"></div>
    </>
  );
};

export default Timeline;

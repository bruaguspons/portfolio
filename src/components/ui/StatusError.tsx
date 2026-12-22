"use client";
import Link from "next/link";
import TextColor from "@/components/ui/TextColor";
import Glow from "@/components/ui/Glow";
import { assetUrl } from "@/lib/site";

export interface StatusErrorCopy {
  oops: string;
  notFoundTitle: string;
  notFoundDescription: string;
  genericTitle: string;
  genericDescription: string;
  home: string;
  retry: string;
  back: string;
}

interface Props {
  copy: StatusErrorCopy;
  homeHref: string;
  statusCode?: number;
  message?: string;
  onRetry?: () => void;
}

const StatusError = ({ copy, homeHref, statusCode, message, onRetry }: Props): React.ReactNode => {
  const is404 = statusCode === 404;

  const title = is404 ? "404" : statusCode ?? "Error";
  const heading = is404 ? copy.notFoundTitle : copy.genericTitle;
  const description = is404
    ? copy.notFoundDescription
    : message || copy.genericDescription;

  return (
    <div className="relative w-full min-h-[calc(100dvh-4rem)] flex flex-col items-center justify-center text-center px-6" style={{ backgroundImage: `url('${assetUrl("noisy.webp")}')` }}>
      <div className="max-w-xl">
        <TextColor className="text-6xl md:text-7xl font-extrabold tracking-tight from-red-500! to-pink-500!">
          {copy.oops}
        </TextColor>

        <h1 className="mt-4 text-5xl font-bold">{title}</h1>
        <h2 className="mt-4 text-2xl font-semibold">{heading}</h2>
        <p className="mt-3 text-lg text-neutral-200">{description}</p>

        <div className="flex gap-4 justify-center mt-8 flex-wrap">
          <Link
            href={homeHref}
            className="px-6 py-3 rounded-xl font-medium hover:opacity-90 transition"
          >
            {copy.home}
          </Link>

          {onRetry ? (
            <button
              onClick={onRetry}
              className="px-6 py-3 rounded-xl border border-gray-300 hover:bg-zinc-800/50 transition cursor-pointer"
            >
              {copy.retry}
            </button>
          ) : (
            <button
              onClick={() => window.history.back()}
              className="px-6 py-3 rounded-xl border border-gray-300 hover:bg-zinc-800/50 transition cursor-pointer"
            >
              {copy.back}
            </button>
          )}
        </div>
      </div>

      <Glow className="from-red-500/95 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
};

export default StatusError;

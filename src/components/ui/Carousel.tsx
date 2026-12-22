import { Children, cloneElement, isValidElement } from "react";
import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";

interface Props {
  children: React.ReactNode;
  className?: ClassValue;
  duration?: number;
}

const Carousel = ({ children, className = "", duration = 20 }: Props): React.ReactNode => {
  return (
    <div className={cn("carousel-mask overflow-hidden w-full", className)}>
      <div
        className="flex animate-carousel"
        style={{ "--carousel-duration": `${duration}s` } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
};

const duplicateItems = ({ children }: { children: React.ReactNode[] }): React.ReactNode => {
  const originals = Children.toArray(children);
  const copies = originals.map((child) =>
    isValidElement<ItemProps>(child)
      ? cloneElement(child, { key: `copy-${child.key}`, duplicate: true })
      : child
  );
  return [...originals, ...copies];
};

interface ItemProps {
  children: React.ReactNode;
  duplicate?: boolean;
}

const Item = ({ children, duplicate = false }: ItemProps): React.ReactNode => {
  return (
    <>
      <div aria-hidden={duplicate || undefined} className="shrink-0 grayscale flex justify-center items-center gap-2 text-2xl font-semibold mx-4">{children}</div>
    </>
  );
};

Carousel.DuplicateItems = duplicateItems;
Carousel.Item = Item;

export default Carousel;

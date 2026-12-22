import TextColor from "@/components/ui/TextColor";
import { cn } from "@/lib/utils";
import { navSubjectManager } from "@/lib/nav.service";
import Link from "next/link";

interface Props {
  id: string;
  activeSection: string;
  label: string;
}

const CustomLink = ({ id, activeSection, label }: Props): React.ReactNode => {
  const isActive = activeSection === id;

  return (
    <Link
      className={cn(
        "relative font-semibold w-full lg:w-auto h-full flex items-center justify-center text-lg lg:text-sm text-nowrap",
        "py-3 lg:py-0",
        "transition-all duration-300",
        "hover:text-blue-500",
        
        "active:scale-95 active:lg:scale-100 active:bg-zinc-700 lg:active:bg-transparent",
        "rounded-md px-2 lg:px-1.5 xl:px-2",

        "after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:bg-blue-500",
        "after:transition-all after:duration-300 after:-translate-x-1/2",

        isActive ? "after:w-full text-blue-500" : "after:w-0 hover:after:w-full"
      )}
      href={`#${id}`}
      onClick={() => navSubjectManager.setSubject(false)}
    >

      {isActive ? <TextColor>{label}</TextColor> : label}
    </Link>
  );
};

export default CustomLink;

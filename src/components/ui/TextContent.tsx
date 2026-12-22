import TextColor from "@/components/ui/TextColor";

interface Props {
    CONTENT: (string | { highlight: string })[][];
    /** Replaces `{name}` tokens found in plain and highlighted text. */
    values?: Record<string, string>;
}

const fill = (text: string, values?: Record<string, string>): string =>
  values ? text.replace(/\{(\w+)\}/g, (token, name: string) => values[name] ?? token) : text;

const TextContent = ({ CONTENT, values }: Props): React.ReactNode => {
  return (
    <div data-aos="fade-up" className="max-w-4xl xl:max-w-5xl text-sm sm:text-base lg:text-lg">
      {CONTENT.map((paragraph, i) => (
        <p key={i} className="mb-4">
          {paragraph.map((part, j) =>
            typeof part === "string" ? (
              fill(part, values)
            ) : (
              <TextColor key={j}>{fill(part.highlight, values)}</TextColor>
            )
          )}
        </p>
      ))}
    </div>
  );
};
export default TextContent;
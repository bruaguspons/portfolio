import TextColor from "@/components/ui/TextColor";

const FIRST_WORD = { text: "Developer", className: "from-blue-500 to-cyan-400" };
const SECOND_WORD = { text: "Engineer", className: "from-purple-500 to-pink-500" };

const FlipTitle = (): React.ReactNode => (
  <h1 className="font-extrabold text-5xl md:text-7xl xl:text-8xl 2xl:text-9xl leading-none tracking-[-.08em] text-center sm:text-start">
    <span className="sr-only">Software Developer</span>
    <span aria-hidden="true">
      Software<br />
      <span className="flip-title">
        <span className="flip-word flip-word-first">
          <TextColor className={FIRST_WORD.className}>{FIRST_WORD.text}</TextColor>
        </span>
        <span className="flip-word flip-word-second">
          <TextColor className={SECOND_WORD.className}>{SECOND_WORD.text}</TextColor>
        </span>
      </span>
    </span>
  </h1>
);

export default FlipTitle;

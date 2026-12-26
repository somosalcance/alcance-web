import { Icon } from "@/components/Icon";
import { chatDemo, type ChatEntry } from "@/content/demos";

const bubble =
  "max-w-[84%] rounded-[1.2rem] px-[1.1rem] py-[0.8rem] leading-[1.4]";
const styles: Record<ChatEntry["from"], string> = {
  patient: `${bubble} justify-self-start rounded-bl-[0.3rem] bg-line-night`,
  auto: `${bubble} justify-self-end rounded-br-[0.3rem] bg-cobalt`,
  person: `${bubble} justify-self-end rounded-br-[0.3rem] bg-cream text-night`,
  handoff:
    "flex items-center gap-2 justify-self-center py-2 text-[0.9375rem]/[1.4] text-blue",
};

export function ChatDemo() {
  return (
    <ol className="grid gap-[0.65rem] rounded-[1.25rem] bg-[#0d1c36] p-5 lg:gap-[0.8rem] lg:p-8">
      {chatDemo.map(({ from, author, text }) => (
        <li key={text} className={styles[from]}>
          {from === "handoff" && (
            <Icon>
              <circle cx="12" cy="8" r="4" />
              <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
            </Icon>
          )}
          {author && (
            <small className="mb-[0.1rem] block text-[0.8125rem]">
              {author}
            </small>
          )}
          {text}
        </li>
      ))}
    </ol>
  );
}

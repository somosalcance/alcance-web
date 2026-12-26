import { footer, links } from "@/content/page";

export function Footer() {
  return (
    <footer className="on-dark border-t border-line-night bg-night px-gutter py-6 text-white">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <p>{footer.text}</p>
        <a
          className="inline-flex min-h-11 items-center underline"
          href={links.instagram.href}
        >
          {footer.instagram}
        </a>
      </div>
    </footer>
  );
}

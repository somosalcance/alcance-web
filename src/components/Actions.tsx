import { buttonClass } from "@/components/buttonClass";
import { links } from "@/content/page";

/** The two calls to action, for sections with a night background. */
export function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        className={`${buttonClass} border-transparent bg-blue text-night hover:bg-blue-hover max-sm:w-full`}
        href={links.assessment.href}
      >
        {links.assessment.label}
      </a>
      <a
        className={`${buttonClass} border-outline-night text-white hover:border-white hover:bg-white hover:text-night max-sm:w-full`}
        href={links.instagram.href}
      >
        {links.instagram.label}
      </a>
    </div>
  );
}

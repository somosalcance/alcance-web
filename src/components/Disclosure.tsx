import type { ReactNode } from "react";

import { Icon } from "@/components/Icon";

export function Disclosure({
  className,
  summary,
  children,
}: {
  className: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <details className={`group ${className}`}>
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 text-lg/[1.3] font-semibold [&::-webkit-details-marker]:hidden">
        {summary}
        <Icon className="transition-[rotate] duration-350 ease-emphasized group-open:rotate-45 motion-reduce:transition-none">
          <path d="M12 5v14M5 12h14" />
        </Icon>
      </summary>
      {children}
    </details>
  );
}

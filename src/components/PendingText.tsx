/** Highlights the [COMPLETAR: …] notes that must be resolved before publishing. */
export function PendingText({ children }: { children: string }) {
  return children.split(/(\[COMPLETAR[^\]]*\])/).map((part, index) =>
    part.startsWith("[COMPLETAR") ? (
      <mark
        key={index}
        className="rounded-sm bg-[#ffe500] box-decoration-clone px-[0.35em] py-[0.05em] font-medium text-night"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

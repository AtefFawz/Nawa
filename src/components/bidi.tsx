import type { ReactNode } from "react";

/** Digit runs (phones, versions, amounts) that must keep left-to-right order inside RTL text. */
const NUMERIC_RUN = /(\+?\d[\d\s().\-/:]*\d|\d)/g;

/**
 * User-authored text of unknown direction. `<bdi>` isolates it from the surrounding UI direction,
 * and numeric runs are pinned to LTR so "+20 100 123 4567" never reads backwards in Arabic.
 */
export function UserText({ children }: { children: string }): ReactNode {
  const parts = children.split(NUMERIC_RUN);
  return (
    <bdi>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <bdi key={i} dir="ltr">
            {part}
          </bdi>
        ) : (
          part
        ),
      )}
    </bdi>
  );
}

/** A `#tag`: the hash follows the UI direction while the tag text itself is isolated. */
export function TagText({ tag }: { tag: string }): ReactNode {
  return (
    <span className="tag-text">
      #<bdi>{tag}</bdi>
    </span>
  );
}

import { Children, type ReactNode } from "react";
import { type BeforeAfterItemProps } from "./BeforeAfterSlider";
import BeforeAfterShowcaseClient from "./BeforeAfterShowcaseClient";

/*
 * Server wrapper so next-mdx-remote can pass <CompareSlide ... /> children with
 * string-only props, matching MediaGrid's pattern.
 */

export function CompareSlide(_props: BeforeAfterItemProps) {
  return null;
}

interface BeforeAfterShowcaseProps {
  children: ReactNode;
  initial?: string;
  caption?: string;
}

export default function BeforeAfterShowcase({
  children,
  initial = "0",
  caption,
}: BeforeAfterShowcaseProps) {
  const slides = Children.toArray(children)
    .filter(
      (c): c is React.ReactElement<BeforeAfterItemProps> =>
        typeof c === "object" && c !== null && "props" in c,
    )
    .map((tile) => ({ ...tile.props }));

  return (
    <BeforeAfterShowcaseClient
      slides={slides}
      initialIndex={Number(initial) || 0}
      caption={caption}
    />
  );
}

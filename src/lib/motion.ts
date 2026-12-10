import type { CSSProperties } from "react";

/** Inline style that sets the `--d` animation delay used by the CSS entrance classes. */
export const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

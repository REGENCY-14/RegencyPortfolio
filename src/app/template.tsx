import { ViewTransition } from "react";

/** Remounts on navigation, so the old page fades out as the new one fades in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}

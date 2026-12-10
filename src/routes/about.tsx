import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About ARV Tech",
      "Meet ARV Tech Sdn Bhd, a Malaysian technology company building digital infrastructure for cross-border trade.",
    ),
  component: AboutPage,
});

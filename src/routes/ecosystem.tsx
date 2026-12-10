import { createFileRoute } from "@tanstack/react-router";
import { EcosystemPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/ecosystem")({
  head: () =>
    pageHead(
      "Malaysia–China–ASEAN Ecosystem",
      "Discover ARV Tech’s Malaysia–China–ASEAN corridor ecosystem and planned Central Asia expansion.",
    ),
  component: EcosystemPage,
});

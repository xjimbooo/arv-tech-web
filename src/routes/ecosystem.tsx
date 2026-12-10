import { createFileRoute } from "@tanstack/react-router";
import { EcosystemPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/ecosystem")({
  head: () =>
    pageHead(
      "Market Focus & Trade Corridors",
      "ARV Tech’s market focus and trade corridors across Malaysia, China, ASEAN and Kazakhstan / Central Asia, and its partnership ecosystem.",
    ),
  component: EcosystemPage,
});

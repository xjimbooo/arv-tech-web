import { createFileRoute } from "@tanstack/react-router";
import { SolutionsPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/solutions")({
  head: () =>
    pageHead(
      "Freight, Logistics & Supply Chain Solutions",
      "Integrated sea and air freight, customs clearance through licensed partners, warehousing, distribution and cross-border supply-chain coordination by ARV Tech.",
    ),
  component: SolutionsPage,
});

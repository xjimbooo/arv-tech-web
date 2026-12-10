import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/platform")({
  head: () =>
    pageHead(
      "ARV Freight OS",
      "Explore ARV Freight OS, the Malaysia-hosted digital operating system connecting logistics workflows and partner networks.",
    ),
  component: PlatformPage,
});

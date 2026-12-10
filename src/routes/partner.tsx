import { createFileRoute } from "@tanstack/react-router";
import { PartnerPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/partner")({
  head: () =>
    pageHead(
      "Partner With ARV Tech",
      "Explore logistics, technology, international and institutional partnerships with ARV Tech. Start a conversation with our team.",
    ),
  component: PartnerPage,
});

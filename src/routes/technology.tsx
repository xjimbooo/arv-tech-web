import { createFileRoute } from "@tanstack/react-router";
import { TechnologyPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/technology")({
  head: () =>
    pageHead(
      "Technology & Digital Innovation",
      "ARV Tech’s dual-track technology strategy: ARV Freight, TidyLead, HRMS and ERP, plus IoT and sm4rtSeal research.",
    ),
  component: TechnologyPage,
});

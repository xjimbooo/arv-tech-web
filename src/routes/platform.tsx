import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/platform")({
  head: () =>
    pageHead(
      "ARV Freight — AI Freight Management System",
      "ARV Freight is an agentic AI SaaS freight management system for forwarders, importers, exporters and logistics stakeholders.",
    ),
  component: PlatformPage,
});

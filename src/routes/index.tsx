import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Global Access, Delivered as a Service",
      "Malaysian logistics technology connecting Malaysia, China and ASEAN through ARV Freight OS and Global Access-as-a-Service.",
    ),
  component: HomePage,
});

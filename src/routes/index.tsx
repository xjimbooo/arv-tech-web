import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Integrated Logistics & Technology Ecosystem",
      "ARV Tech Sdn. Bhd. is a Malaysian integrated logistics and technology ecosystem company connecting trade, logistics operations and AI-powered digital innovation.",
    ),
  component: HomePage,
});

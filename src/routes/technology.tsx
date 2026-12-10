import { createFileRoute } from "@tanstack/react-router";
import { TechnologyPage } from "@/components/site/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/technology")({
  head: () =>
    pageHead(
      "Connected Logistics Technology",
      "Explore IoT GPS and temperature tracking, sm4rtSeal research and the ARV Tech vision for connected logistics.",
    ),
  component: TechnologyPage,
});

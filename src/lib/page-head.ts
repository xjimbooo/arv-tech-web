export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | ARV Tech Sdn Bhd` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | ARV Tech Sdn Bhd` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

import { createFileRoute } from "@tanstack/react-router";
import { EnterpriseLanding } from "@/components/certa/EnterpriseLanding";

const title = "Certa Systems | AI Agent Governance & Accountability";
const description =
  "Connect AI agent identity, business authority, actions and evidence. Explore Certa's multi-agent governance, investigation and synthetic-data pilots for finance and healthcare.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.certasystem.xyz/" },
      { property: "og:image", content: "https://www.certasystem.xyz/certa-social.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Certa Systems — AI Agent Governance & Accountability. Observe. Govern. Prove.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "https://www.certasystem.xyz/certa-social.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://www.certasystem.xyz/" }],
  }),
  component: EnterpriseLanding,
});

import { createFileRoute } from "@tanstack/react-router";

import { ForeverBrendaExperience } from "@/components/forever-brenda-experience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Forever Brenda | A Graduation Celebration Made with Love" },
      {
        name: "description",
        content:
          "A personal graduation celebration for Brenda Njeru, marking her Diploma in Emergency Medical Technician on 4 December 2026.",
      },
      { property: "og:title", content: "Forever Brenda | A Graduation Celebration Made with Love" },
      {
        property: "og:description",
        content:
          "A personal celebration of Brenda Njeru and her Diploma in Emergency Medical Technician.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ForeverBrendaExperience,
});

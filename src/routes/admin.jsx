import { createFileRoute } from "@tanstack/react-router";
import Admin from "@/commerce/Admin";
export const Route = createFileRoute("/admin")({
  component: Admin,
  head: () => ({
    meta: [
      { title: "Sign In · Scantop" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

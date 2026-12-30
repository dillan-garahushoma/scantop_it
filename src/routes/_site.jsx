// FILE LOCATION IN THE SITE: src/routes/_site.jsx
import { createFileRoute, Outlet } from "@tanstack/react-router";
import SiteLayout from "@/components/site/SiteLayout";

import {loadForRoute} from "@/commerce/store";
export const Route = createFileRoute("/_site")({
  beforeLoad: loadForRoute,
  component: SiteLayoutRoute,
});

function SiteLayoutRoute() {
  return (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  );
}

import { Outlet, HeadContent, createRootRoute, useLocation } from "@tanstack/react-router";
import { siteOrigin } from '@/lib/site-origin';
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";

export const Route = createRootRoute({
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  component: RootComponent,
  head: () => ({meta:[{title:'Scantop IT Solutions — IT equipment and technical support, Harare'},{name:'description',content:'IT equipment and technical services from Scantop IT Solutions, Belvedere Square, Harare.'}]}),
});

function RootComponent() {
  const pathname = useLocation({select:location=>location.pathname});
  const origin = siteOrigin(import.meta.env.VITE_SITE_ORIGIN);
  return (
    <>
      <HeadContent />
      {origin ? <link rel="canonical" href={origin+(pathname==='/'?'/':pathname.replace(/\/$/,''))}/> : <meta name="robots" content="noindex, nofollow"/>}
      <Outlet />
      <Toaster />
    </>
  );
}

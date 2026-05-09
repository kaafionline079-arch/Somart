import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="min-h-screen grid place-items-center px-4">
      <div className="text-center max-w-md glass-strong rounded-3xl p-10">
        <h1 className="text-7xl font-bold gradient-text">404</h1>
        <p className="mt-4 text-slate-400">This page doesn't exist on SoMart.</p>
        <Link to="/" className="mt-6 inline-flex px-5 py-2.5 rounded-xl gradient-primary text-white font-semibold">
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="min-h-screen grid place-items-center px-4">
      <div className="text-center max-w-md glass-strong rounded-3xl p-10">
        <h1 className="text-2xl font-bold text-white">Something broke</h1>
        <p className="mt-2 text-sm text-slate-400">{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 px-5 py-2.5 rounded-xl gradient-primary text-white font-semibold"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SoMart — Somalia's Modern Digital Marketplace" },
      { name: "description", content: "Shop, sell and grow on SoMart. Discover thousands of products from verified Somali sellers." },
      { property: "og:title", content: "SoMart — Somalia's Modern Digital Marketplace" },
      { property: "og:description", content: "Shop, sell and grow on SoMart. Discover thousands of products from verified Somali sellers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SoMart — Somalia's Modern Digital Marketplace" },
      { name: "twitter:description", content: "Shop, sell and grow on SoMart. Discover thousands of products from verified Somali sellers." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/96a58c81-8233-4206-8157-2b7a39ed1a58/id-preview-aca9843a--681972bf-b4d1-41cb-bee8-7b1d80565ea3.lovable.app-1778264220117.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/96a58c81-8233-4206-8157-2b7a39ed1a58/id-preview-aca9843a--681972bf-b4d1-41cb-bee8-7b1d80565ea3.lovable.app-1778264220117.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}

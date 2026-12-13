import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import ContentPage from "./pages/ContentPage";
import ContentDetail from "./pages/ContentDetail";
import About from "./pages/About";
import Achievements from "./pages/Achievements";
import Journey from "./pages/Journey";
import Newsletter from "./pages/Newsletter";
import NotFound from "./pages/NotFound";
import { Analytics } from "@vercel/analytics/react"

const queryClient = new QueryClient();

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/articles" element={<ContentPage type="article" />} />
    <Route path="/articles/:slug" element={<ContentDetail type="article" />} />
    <Route path="/tips" element={<ContentPage type="tip" />} />
    <Route path="/tips/:slug" element={<ContentDetail type="tip" />} />
    <Route path="/dashboards" element={<ContentPage type="dashboard" />} />
    <Route path="/dashboards/:slug" element={<ContentDetail type="dashboard" />} />
    <Route path="/about" element={<About />} />
    <Route path="/achievements" element={<Achievements />} />
    <Route path="/journey" element={<Journey />} />
    <Route path="/newsletter" element={<Newsletter />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

/**
 * Providers shared by the browser app and the build-time prerenderer.
 * `router` is BrowserRouter in the browser and StaticRouter during prerendering.
 */
export const AppShell = ({
  router,
  helmetContext,
}: {
  router: (routes: ReactNode) => ReactNode;
  helmetContext?: { helmet?: HelmetServerState };
}) => (
  <HelmetProvider context={helmetContext}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          {router(<AppRoutes />)}
          <Analytics />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </HelmetProvider>
);

const App = () => (
  <AppShell router={(routes) => <BrowserRouter basename="/">{routes}</BrowserRouter>} />
);

export default App;

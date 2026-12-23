import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";
import { GrainOverlay } from "@/components/GrainOverlay";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AvatarToastListener } from "./components/AvatarToastListener";
import { BadgeToastListener } from "./components/BadgeToastListener";
import { HighFiveToastListener } from "./components/co-witness/HighFiveToastListener";
import { useGA4PageTracking } from "./hooks/useGA4PageTracking";
import "./i18n";
import { LocaleProvider } from "./i18n/LocaleProvider";
import AppRoutes from "./AppRoutes";
import { SignupBar } from "./components/SignupBar";
import { isPrivatePath, OAS_LEGACY_PATHS, OAS_PLAYBOOK_PATH } from "./lib/privateRoutes";

const OasPlaybook = lazy(() => import("./pages/OasPlaybook"));

// Earlier addresses of the private page. The hosting layer redirects them, but
// an installed copy of the site answers from its own cache, so do it here too.
const OasLegacyRedirect = () => {
  const { hash } = useLocation();
  return <Navigate to={{ pathname: OAS_PLAYBOOK_PATH, hash }} replace />;
};

// Overlays that sit on top of every page. Left off the private full-screen page.
const SiteOverlays = () => {
  const { pathname } = useLocation();
  if (isPrivatePath(pathname)) return null;
  return (
    <>
      <GrainOverlay />
      <PWAInstallPrompt />
    </>
  );
};

const GA4Tracker = () => {
  useGA4PageTracking();
  return null;
};

const queryClient = new QueryClient();

// Path-based locale mirrors: English is the default at unprefixed paths, with
// /es/* and /de/* mounting the exact same route tree.
const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SiteOverlays />
          <GA4Tracker />
          <AvatarToastListener />
          <BadgeToastListener />
          <HighFiveToastListener />
          <SignupBar />
          <Routes>
            {/* Private, English only, no locale mirrors. */}
            <Route
              path={OAS_PLAYBOOK_PATH}
              element={
                <Suspense fallback={null}>
                  <OasPlaybook />
                </Suspense>
              }
            />
            {OAS_LEGACY_PATHS.map((path) => (
              <Route key={path} path={path} element={<OasLegacyRedirect />} />
            ))}
            <Route
              path="/es/*"
              element={
                <LocaleProvider locale="es">
                  <AppRoutes />
                </LocaleProvider>
              }
            />
            <Route
              path="/de/*"
              element={
                <LocaleProvider locale="de">
                  <AppRoutes />
                </LocaleProvider>
              }
            />
            <Route
              path="/*"
              element={
                <LocaleProvider locale="en">
                  <AppRoutes />
                </LocaleProvider>
              }
            />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

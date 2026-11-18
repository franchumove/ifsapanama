import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

const Home = lazy(() => import("@/pages/Home"));
const Proyectos = lazy(() => import("@/pages/Proyectos"));
const ProyectoDetalle = lazy(() => import("@/pages/ProyectoDetalle"));
const Servicios = lazy(() => import("@/pages/Servicios"));
const Capacidades = lazy(() => import("@/pages/Capacidades"));
const CalidadSeguridad = lazy(() => import("@/pages/CalidadSeguridad"));
const Nosotros = lazy(() => import("@/pages/Nosotros"));
const Contacto = lazy(() => import("@/pages/Contacto"));
const NotFound = lazy(() => import("@/pages/not-found"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#FF6600] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/proyectos" component={Proyectos} />
        <Route path="/proyectos/:slug" component={ProyectoDetalle} />
        <Route path="/servicios" component={Servicios} />
        <Route path="/capacidades" component={Capacidades} />
        <Route path="/calidad-seguridad" component={CalidadSeguridad} />
        <Route path="/nosotros" component={Nosotros} />
        <Route path="/contacto" component={Contacto} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

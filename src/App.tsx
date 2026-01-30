import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Voos from "./pages/Voos";
import Pacotes from "./pages/Pacotes";
import Hospedagens from "./pages/Hospedagens";
import Internacional from "./pages/Internacional";
import Cruzeiros from "./pages/Cruzeiros";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/voos" element={<Voos />} />
          <Route path="/pacotes" element={<Pacotes />} />
          <Route path="/hospedagens" element={<Hospedagens />} />
          <Route path="/internacional" element={<Internacional />} />
          <Route path="/cruzeiros" element={<Cruzeiros />} />
          <Route path="/auth" element={<Auth />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home/Home";
import Flights from "@/pages/Flights/Flights";
import Packages from "@/pages/Packages/Packages";
import Lodging from "@/pages/Lodging/Lodging";
import InternationalPackages from "@/pages/InternationalPackages/InternationalPackages";
import Cruises from "@/pages/Cruises/Cruises";
import OffersAndDestinations from "@/pages/OffersAndDestinations/OffersAndDestinations";
import MyTrips from "@/pages/MyTrips/MyTrips";
import HelpCenter from "@/pages/HelpCenter/HelpCenter";
import FlightStatus from "@/pages/FlightStatus/FlightStatus";
import Login from "@/pages/Login/Login";
import NotFound from "@/pages/NotFound/NotFound";
import AboutUs from "@/pages/AboutUs/AboutUs";
import Careers from "@/pages/Careers/Careers";
import Press from "@/pages/Press/Press";
import Terms from "@/pages/Terms/Terms";
import Privacy from "@/pages/Privacy/Privacy";
import Cancellations from "@/pages/Cancellations/Cancellations";
import Refunds from "@/pages/Refunds/Refunds";
import Contact from "@/pages/Contact/Contact";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/voos" element={<Flights />} />
      <Route path="/pacotes" element={<Packages />} />
      <Route path="/hospedagem" element={<Lodging />} />
      <Route path="/pacotes-internacionais" element={<InternationalPackages />} />
      <Route path="/cruzeiros" element={<Cruises />} />
      <Route path="/ofertas" element={<OffersAndDestinations />} />
      <Route path="/minhas-viagens" element={<MyTrips />} />
      <Route path="/ajuda" element={<HelpCenter />} />
      <Route path="/status-voos" element={<FlightStatus />} />
      <Route path="/login" element={<Login />} />
      <Route path="/sobre" element={<AboutUs />} />
      <Route path="/carreiras" element={<Careers />} />
      <Route path="/imprensa" element={<Press />} />
      <Route path="/termos" element={<Terms />} />
      <Route path="/privacidade" element={<Privacy />} />
      <Route path="/cancelamentos" element={<Cancellations />} />
      <Route path="/reembolsos" element={<Refunds />} />
      <Route path="/contato" element={<Contact />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;

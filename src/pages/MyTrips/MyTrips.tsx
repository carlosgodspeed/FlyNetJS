import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane } from "lucide-react";
import "./MyTrips.css";

const MyTrips = () => {
  return (
    <div className="mytrips-page">
      <Header />
      
      <section className="mytrips-section">
        <div className="mytrips-container">
          <div className="mytrips-header">
            <h1>Minhas Viagens</h1>
            <p>Gerencie suas viagens e reservas</p>
          </div>

          <Card className="mytrips-card">
            <CardHeader className="mytrips-card-header">
              <div className="mytrips-icon">
                <Plane className="mytrips-icon-svg" />
              </div>
              <CardTitle>Nenhuma viagem agendada</CardTitle>
              <CardDescription>
                Você ainda não tem viagens reservadas. Explore nossos destinos e pacotes!
              </CardDescription>
            </CardHeader>

            <CardContent className="mytrips-card-content">
              <Button size="lg" className="btn-full">
                Explorar Destinos
              </Button>
              <Button size="lg" variant="outline" className="btn-full">
                Ver Ofertas Especiais
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default MyTrips;

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Plane, Search } from "lucide-react";
import "./FlightStatus.css";

const FlightStatus = () => {
  return (
    <div className="flight-status">
      <Header />

      <section className="flight-section">
        <div className="container">
          <div className="flight-header">
            <h1 className="flight-title">Status de Voos</h1>
            <p className="flight-subtitle">Acompanhe seu voo em tempo real</p>
          </div>

          <div className="flight-card">
            <Card>
              <CardHeader>
                <CardTitle>Consultar Voo</CardTitle>
                <CardDescription>
                  Digite o número do voo ou informe origem e destino
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="flight-number" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="flight-number">Número do Voo</TabsTrigger>
                    <TabsTrigger value="route">Rota</TabsTrigger>
                  </TabsList>

                  <TabsContent value="flight-number" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="flight-number">Número do Voo</Label>
                      <Input id="flight-number" placeholder="Ex: LA4321" className="text-lg" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="flight-date">Data do Voo</Label>
                      <Input id="flight-date" type="date" className="text-lg" />
                    </div>
                    <Button size="lg" className="w-full">
                      <Search className="mr-2 h-5 w-5" />
                      Consultar Status
                    </Button>
                  </TabsContent>

                  <TabsContent value="route" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="origin">Origem</Label>
                      <Input id="origin" placeholder="Ex: São Paulo (GRU)" className="text-lg" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="destination">Destino</Label>
                      <Input id="destination" placeholder="Ex: Rio de Janeiro (GIG)" className="text-lg" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="route-date">Data do Voo</Label>
                      <Input id="route-date" type="date" className="text-lg" />
                    </div>
                    <Button size="lg" className="w-full">
                      <Search className="mr-2 h-5 w-5" />
                      Consultar Status
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          <div className="flight-result">
            <Card>
              <CardHeader className="text-center">
                <div className="plane-icon">
                  <Plane className="h-10 w-10 text-primary" />
                </div>
                <CardTitle>Nenhum voo consultado</CardTitle>
                <CardDescription>
                  Preencha os dados acima para consultar o status de um voo
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default FlightStatus;

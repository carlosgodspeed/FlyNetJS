import "./Cruises.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import AnimatedCard from "@/components/cards/AnimatedCard";
import { cruises } from "@/data/cruises";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Ship, MapPin, Calendar } from "lucide-react";

const Cruises = () => {
  return (
    <div className="cruises-container">
      <Header />
      
      <section className="cruises-section">
        <div className="cruises-inner">
          <div className="cruises-header">
            <h1>Cruzeiros</h1>
            <p>Navegue pelos melhores destinos do mundo</p>
          </div>

          <div className="cruises-grid">
            {cruises.map((cruise, index) => (
              <AnimatedCard key={cruise.id} delay={index * 100}>
                <Card className="cruise-card">
                  <div className="cruise-image">
                    <img
                      src={cruise.image}
                      alt={cruise.title}
                    />
                    {cruise.recommended && (
                      <Badge className="cruise-badge">
                        Recomendado
                      </Badge>
                    )}
                  </div>
                  
                  <CardHeader>
                    <div className="cruise-title">
                      <Ship className="icon-primary" />
                      <CardTitle>{cruise.title}</CardTitle>
                    </div>
                    <CardDescription>{cruise.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="cruise-duration">
                      <Calendar className="icon-small" />
                      <span>{cruise.duration}</span>
                    </div>

                    <div className="cruise-ports">
                      <MapPin className="icon-primary mt-1" />
                      <div className="port-list">
                        {cruise.ports.map((port, idx) => (
                          <Badge key={idx} variant="outline" className="port-badge">
                            {port}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="cruise-price">
                      <div className="label">A partir de</div>
                      <div className="price">{cruise.price}</div>
                      <div className="per">por pessoa</div>
                    </div>
                  </CardContent>

                  <CardFooter>
                    <Button className="btn-full">Ver detalhes</Button>
                  </CardFooter>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Cruises;

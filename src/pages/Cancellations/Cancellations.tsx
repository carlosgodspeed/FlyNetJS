import "./Cancellations.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { AlertCircle, Calendar, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";

const Cancellations = () => {
  return (
    <div className="cancellations-page">
      <Header />

      <section className="cancellations-section">
        <div className="cancellations-container">
          <div className="cancellations-header">
            <h1>Cancelamentos</h1>
            <p>Informações sobre políticas de cancelamento</p>
          </div>

          <div className="cancellations-grid">
            <div className="cancellations-card">
              <Calendar className="cancellations-icon" />
              <h3>Prazo</h3>
              <p>Cancele até 24h antes</p>
            </div>

            <div className="cancellations-card">
              <CreditCard className="cancellations-icon" />
              <h3>Reembolso</h3>
              <p>Processado em 7-14 dias</p>
            </div>

            <div className="cancellations-card">
              <AlertCircle className="cancellations-icon" />
              <h3>Taxas</h3>
              <p>Variam por serviço</p>
            </div>
          </div>

          <div className="cancellations-details">
            <div>
              <h2>Políticas por Tipo de Serviço</h2>

              <div className="cancellations-policy">
                <div>
                  <h3>Voos</h3>
                  <p>
                    - Cancelamento gratuito até 24h da compra<br />
                    - Após 24h: taxas variam de 15% a 50% do valor<br />
                    - Menos de 48h do voo: não reembolsável
                  </p>
                </div>

                <div>
                  <h3>Hotéis</h3>
                  <p>
                    - Cancelamento gratuito até 48h antes do check-in<br />
                    - Entre 24-48h: taxa de 30%<br />
                    - Menos de 24h: cobrança de 1 diária
                  </p>
                </div>

                <div>
                  <h3>Pacotes</h3>
                  <p>
                    - Cancelamento gratuito até 7 dias antes<br />
                    - Entre 3-7 dias: taxa de 40%<br />
                    - Menos de 3 dias: taxa de 70%
                  </p>
                </div>

                <div>
                  <h3>Cruzeiros</h3>
                  <p>
                    - Cancelamento gratuito até 30 dias antes<br />
                    - Entre 15-30 dias: taxa de 50%<br />
                    - Menos de 15 dias: não reembolsável
                  </p>
                </div>
              </div>
            </div>

            <div className="cancellations-howto">
              <h3>Como Cancelar</h3>
              <ol>
                <li>Acesse "Minhas Viagens"</li>
                <li>Selecione a reserva que deseja cancelar</li>
                <li>Clique em "Solicitar Cancelamento"</li>
                <li>Confirme a solicitação e aguarde o processamento</li>
              </ol>
              <Button className="cancellations-btn">Ir para Minhas Viagens</Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Cancellations;

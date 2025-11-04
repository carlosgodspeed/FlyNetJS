import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Clock, CheckCircle, AlertTriangle, HelpCircle } from "lucide-react";
import "./Refunds.css";

const Refunds = () => {
  return (
    <div className="refunds-page">
      <Header />

      <section className="refunds-section">
        <div className="refunds-container">
          <div className="refunds-header">
            <h1>Reembolsos</h1>
            <p>Entenda como funciona o processo de reembolso</p>
          </div>

          <div className="refunds-grid">
            <div className="refunds-card">
              <Clock className="refunds-icon primary" />
              <h3>Prazo</h3>
              <p>7 a 14 dias úteis</p>
            </div>

            <div className="refunds-card">
              <CheckCircle className="refunds-icon green" />
              <h3>Aprovação</h3>
              <p>Análise em até 3 dias</p>
            </div>

            <div className="refunds-card">
              <AlertTriangle className="refunds-icon yellow" />
              <h3>Condições</h3>
              <p>Confira as regras</p>
            </div>

            <div className="refunds-card">
              <HelpCircle className="refunds-icon blue" />
              <h3>Dúvidas</h3>
              <p>Suporte disponível</p>
            </div>
          </div>

          <div className="refunds-content">
            <div>
              <h2>Como Funciona o Reembolso</h2>

              <div className="refunds-steps">
                {["Solicitação", "Análise", "Processamento", "Conclusão"].map(
                  (title, i) => (
                    <div key={i} className="refunds-step">
                      <div className="refunds-step-number">{i + 1}</div>
                      <div>
                        <h3>{title}</h3>
                        <p>
                          {[
                            "Após o cancelamento aprovado, o reembolso é solicitado automaticamente",
                            "Nossa equipe analisa a solicitação em até 3 dias úteis",
                            "Após aprovação, o valor é processado pela operadora do cartão",
                            "O valor aparece na fatura do cartão em 7 a 14 dias úteis",
                          ][i]}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="refunds-info">
              <h3>Informações Importantes</h3>
              <ul>
                <li>O reembolso é feito no mesmo método de pagamento usado na compra</li>
                <li>Taxas de cancelamento são descontadas do valor total</li>
                <li>Você receberá notificações por e-mail sobre cada etapa</li>
                <li>Para pagamentos em múltiplos cartões, o reembolso segue a mesma proporção</li>
              </ul>
            </div>

            <div className="refunds-status">
              <h3>Status do Reembolso</h3>
              <p>
                Acompanhe o status do seu reembolso em tempo real através da área
                "Minhas Viagens". Você receberá atualizações por e-mail e SMS em
                cada etapa do processo.
              </p>
              <p className="refunds-note">
                Caso tenha dúvidas ou o prazo exceda 14 dias úteis, entre em
                contato com nossa central de atendimento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Refunds;

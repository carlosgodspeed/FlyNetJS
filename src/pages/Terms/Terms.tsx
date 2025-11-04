import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import "./Terms.css";

const Terms = () => {
  return (
    <div className="terms-page">
      <Header />

      <section className="terms-section">
        <div className="terms-container">
          <div className="terms-header">
            <h1>Termos de Uso</h1>
            <p>Atualizado em 01 de janeiro de 2025</p>
          </div>

          <div className="terms-content">
            <div>
              <h2>1. Aceitação dos Termos</h2>
              <p>
                Ao acessar e usar os serviços da APNAPLLLAIRE, você concorda com estes Termos de Uso. 
                Se você não concordar com qualquer parte destes termos, não deverá usar nossos serviços.
              </p>
            </div>

            <div>
              <h2>2. Uso dos Serviços</h2>
              <p>
                Nossos serviços são fornecidos para uso pessoal e não comercial. 
                Você concorda em não usar nossos serviços para qualquer propósito ilegal ou não autorizado.
              </p>
            </div>

            <div>
              <h2>3. Reservas e Pagamentos</h2>
              <p>
                Todas as reservas estão sujeitas a disponibilidade e confirmação. 
                Os preços podem variar sem aviso prévio. O pagamento deve ser efetuado no momento da reserva 
                através dos métodos aceitos em nosso site.
              </p>
            </div>

            <div>
              <h2>4. Cancelamentos e Reembolsos</h2>
              <p>
                As políticas de cancelamento variam de acordo com o tipo de serviço contratado. 
                Consulte as condições específicas de cada produto antes de finalizar sua compra. 
                Reembolsos serão processados de acordo com as políticas aplicáveis.
              </p>
            </div>

            <div>
              <h2>5. Responsabilidades</h2>
              <p>
                A APNAPLLLAIRE atua como intermediária entre clientes e fornecedores de serviços turísticos. 
                Não nos responsabilizamos por alterações, cancelamentos ou problemas causados pelos prestadores de serviços.
              </p>
            </div>

            <div>
              <h2>6. Propriedade Intelectual</h2>
              <p>
                Todo o conteúdo presente em nosso site, incluindo textos, imagens, logos e design, 
                é protegido por direitos autorais e não pode ser reproduzido sem autorização prévia.
              </p>
            </div>

            <div>
              <h2>7. Alterações nos Termos</h2>
              <p>
                Reservamo-nos o direito de modificar estes termos a qualquer momento. 
                As alterações entrarão em vigor imediatamente após sua publicação no site.
              </p>
            </div>

            <div>
              <h2>8. Contato</h2>
              <p>
                Para dúvidas sobre estes Termos de Uso, entre em contato através do e-mail: 
                <span className="terms-email"> juridico@apnaplllaire.com</span>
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

export default Terms;

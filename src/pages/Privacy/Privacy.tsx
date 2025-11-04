import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import "./Privacy.css";

const Privacy = () => {
  return (
    <div className="privacy-page">
      <Header />

      <section className="privacy-section">
        <div className="privacy-container">
          <div className="privacy-header">
            <h1>Política de Privacidade</h1>
            <p>Atualizado em 01 de janeiro de 2025</p>
          </div>

          <div className="privacy-content">
            <div>
              <h2>1. Coleta de Informações</h2>
              <p>
                Coletamos informações pessoais quando você se cadastra, faz uma
                reserva ou interage com nossos serviços. Isso inclui nome,
                e-mail, telefone, dados de pagamento e preferências de viagem.
              </p>
            </div>

            <div>
              <h2>2. Uso das Informações</h2>
              <p>
                Utilizamos suas informações para processar reservas, fornecer
                atendimento ao cliente, enviar atualizações sobre suas viagens e
                melhorar nossos serviços. Também podemos usar seus dados para
                enviar ofertas personalizadas, caso você tenha dado consentimento.
              </p>
            </div>

            <div>
              <h2>3. Compartilhamento de Dados</h2>
              <p>
                Compartilhamos suas informações apenas com parceiros necessários
                para completar suas reservas (companhias aéreas, hotéis, etc.) e
                prestadores de serviços que nos auxiliam nas operações. Nunca
                vendemos seus dados a terceiros.
              </p>
            </div>

            <div>
              <h2>4. Segurança dos Dados</h2>
              <p>
                Implementamos medidas de segurança técnicas e organizacionais
                para proteger suas informações contra acesso não autorizado,
                alteração, divulgação ou destruição. Utilizamos criptografia SSL
                para transações financeiras.
              </p>
            </div>

            <div>
              <h2>5. Cookies</h2>
              <p>
                Utilizamos cookies para melhorar sua experiência de navegação,
                lembrar suas preferências e analisar o tráfego do site. Você
                pode gerenciar suas preferências de cookies nas configurações do
                navegador.
              </p>
            </div>

            <div>
              <h2>6. Seus Direitos</h2>
              <p>
                Você tem o direito de acessar, corrigir ou excluir suas
                informações pessoais. Também pode solicitar a portabilidade dos
                dados ou revogar consentimentos previamente concedidos. Entre em
                contato conosco para exercer esses direitos.
              </p>
            </div>

            <div>
              <h2>7. Retenção de Dados</h2>
              <p>
                Mantemos suas informações pelo tempo necessário para cumprir as
                finalidades descritas nesta política, a menos que um período
                maior seja exigido por lei.
              </p>
            </div>

            <div>
              <h2>8. Alterações na Política</h2>
              <p>
                Podemos atualizar esta Política de Privacidade periodicamente.
                Notificaremos você sobre mudanças significativas através do
                e-mail cadastrado ou por meio de aviso em nosso site.
              </p>
            </div>

            <div>
              <h2>9. Contato</h2>
              <p>
                Para questões sobre privacidade ou para exercer seus direitos,
                entre em contato: <strong>privacidade@apnaplllaire.com</strong>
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

export default Privacy;

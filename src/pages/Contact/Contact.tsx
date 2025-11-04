import "./Contact.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <div className="contact-page">
      <Header />

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-header">
            <h1>Contato</h1>
            <p>Entre em contato conosco. Estamos aqui para ajudar!</p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <Mail className="contact-icon" />
              <h3>E-mail</h3>
              <p>contato@apnaplllaire.com</p>
            </div>

            <div className="contact-card">
              <Phone className="contact-icon" />
              <h3>Telefone</h3>
              <p>0800 123 4567</p>
            </div>

            <div className="contact-card">
              <MapPin className="contact-icon" />
              <h3>Endereço</h3>
              <p>Av. Paulista, 1000 - São Paulo, SP</p>
            </div>

            <div className="contact-card">
              <Clock className="contact-icon" />
              <h3>Horário</h3>
              <p>24 horas por dia, 7 dias por semana</p>
            </div>
          </div>

          <div className="contact-form">
            <h2>Envie uma Mensagem</h2>

            <form className="contact-form-container">
              <div className="contact-row">
                <div>
                  <label>Nome Completo</label>
                  <Input placeholder="Seu nome" className="contact-input" />
                </div>

                <div>
                  <label>E-mail</label>
                  <Input type="email" placeholder="seu@email.com" className="contact-input" />
                </div>
              </div>

              <div className="contact-row">
                <div>
                  <label>Telefone</label>
                  <Input placeholder="(00) 00000-0000" className="contact-input" />
                </div>

                <div>
                  <label>Assunto</label>
                  <Input placeholder="Sobre o que você quer falar?" className="contact-input" />
                </div>
              </div>

              <div>
                <label>Mensagem</label>
                <Textarea
                  placeholder="Escreva sua mensagem aqui..."
                  className="contact-textarea"
                />
              </div>

              <Button className="contact-button">Enviar Mensagem</Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Contact;

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Search, Phone, Mail, MessageCircle } from "lucide-react";
import "./HelpCenter.css";

const HelpCenter = () => {
  return (
    <div className="help-center">
      <Header />

      <section className="help-section">
        <div className="help-container">
          <div className="help-header">
            <h1 className="help-title">Central de Ajuda</h1>
            <p className="help-subtitle">Estamos aqui para ajudar você</p>

            <div className="help-search">
              <Search className="help-search-icon" />
              <Input placeholder="Buscar ajuda..." className="help-input" />
            </div>
          </div>

          <div className="help-grid">
            <Card className="help-card">
              <CardHeader className="help-card-header">
                <Phone className="help-icon" />
                <CardTitle>Telefone</CardTitle>
                <CardDescription>(11) 0800-123-4567</CardDescription>
              </CardHeader>
            </Card>

            <Card className="help-card">
              <CardHeader className="help-card-header">
                <Mail className="help-icon" />
                <CardTitle>Email</CardTitle>
                <CardDescription>contato@apnaplllaire.com</CardDescription>
              </CardHeader>
            </Card>

            <Card className="help-card">
              <CardHeader className="help-card-header">
                <MessageCircle className="help-icon" />
                <CardTitle>Chat Online</CardTitle>
                <CardDescription>Seg-Sex: 8h às 18h</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="help-faq">
            <h2 className="help-faq-title">Perguntas Frequentes</h2>
            <Accordion type="single" collapsible className="help-accordion">
              <AccordionItem value="item-1">
                <AccordionTrigger>Como faço para reservar uma viagem?</AccordionTrigger>
                <AccordionContent>
                  Para reservar uma viagem, navegue pelos nossos pacotes e destinos, selecione o que mais lhe agrada e clique em "Comprar agora" ou "Ver detalhes". Você será guiado através do processo de reserva passo a passo.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>Posso cancelar minha reserva?</AccordionTrigger>
                <AccordionContent>
                  Sim, você pode cancelar sua reserva de acordo com nossa política de cancelamento. As condições variam dependendo do tipo de pacote e da antecedência do cancelamento. Entre em contato conosco para mais detalhes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>Quais formas de pagamento são aceitas?</AccordionTrigger>
                <AccordionContent>
                  Aceitamos cartões de crédito, débito, transferência bancária e PIX. Alguns pacotes também oferecem parcelamento em até 12x sem juros.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>Preciso de seguro viagem?</AccordionTrigger>
                <AccordionContent>
                  Recomendamos fortemente a contratação de seguro viagem para todos os destinos. O seguro oferece cobertura para imprevistos médicos, cancelamentos e outros incidentes durante sua viagem.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger>Como acompanho o status do meu voo?</AccordionTrigger>
                <AccordionContent>
                  Você pode acompanhar o status do seu voo em tempo real através da nossa página "Status de Voos", informando o número do voo ou origem/destino.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <Card className="help-contact-card">
            <CardHeader>
              <CardTitle>Ainda tem dúvidas?</CardTitle>
              <CardDescription>Envie sua mensagem e nossa equipe responderá em breve</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="help-form">
                <div className="help-form-grid">
                  <Input placeholder="Seu nome" />
                  <Input type="email" placeholder="Seu email" />
                </div>
                <Input placeholder="Assunto" />
                <Textarea placeholder="Sua mensagem" rows={6} />
                <Button size="lg" className="help-button">Enviar mensagem</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default HelpCenter;

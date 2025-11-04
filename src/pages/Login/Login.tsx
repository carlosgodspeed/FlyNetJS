import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Plane } from "lucide-react";
import "./Login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">
      <Header />
      
      <section className="login-section">
        <div className="login-container">
          <div className="login-header">
            <div className="login-icon">
              <Plane className="login-icon-svg" />
            </div>
            <h1>Bem-vindo de volta!</h1>
            <p>Entre para gerenciar suas viagens</p>
          </div>

          <Card className="login-card">
            <CardHeader>
              <Tabs defaultValue="login" className="login-tabs">
                <TabsList className="login-tabs-list">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Cadastro</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="login-form">
                  <CardTitle>Entre na sua conta</CardTitle>
                  <CardDescription>Digite seu email e senha para acessar</CardDescription>
                  
                  <form className="form-fields">
                    <div className="form-group">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="seu@email.com" />
                    </div>
                    <div className="form-group">
                      <Label htmlFor="password">Senha</Label>
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                      />
                    </div>

                    <div className="form-options">
                      <label className="remember-me">
                        <input type="checkbox" /> Lembrar-me
                      </label>
                      <Button variant="link" className="forgot-password">
                        Esqueceu a senha?
                      </Button>
                    </div>

                    <Button size="lg" className="btn-full">Entrar</Button>
                  </form>

                  <div className="divider">
                    <Separator />
                    <span>OU CONTINUE COM</span>
                  </div>

                  <div className="social-login">
                    <Button variant="outline" size="lg">Google</Button>
                    <Button variant="outline" size="lg">Facebook</Button>
                  </div>
                </TabsContent>

                <TabsContent value="register" className="register-form">
                  <CardTitle>Crie sua conta</CardTitle>
                  <CardDescription>Preencha os dados abaixo para se cadastrar</CardDescription>
                  
                  <form className="form-fields">
                    <div className="form-group">
                      <Label htmlFor="name">Nome completo</Label>
                      <Input id="name" placeholder="Seu nome" />
                    </div>
                    <div className="form-group">
                      <Label htmlFor="register-email">Email</Label>
                      <Input id="register-email" type="email" placeholder="seu@email.com" />
                    </div>
                    <div className="form-group">
                      <Label htmlFor="register-password">Senha</Label>
                      <Input id="register-password" type="password" placeholder="••••••••" />
                    </div>
                    <div className="form-group">
                      <Label htmlFor="confirm-password">Confirmar senha</Label>
                      <Input id="confirm-password" type="password" placeholder="••••••••" />
                    </div>
                    <Button size="lg" className="btn-full">Criar conta</Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardHeader>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Login;

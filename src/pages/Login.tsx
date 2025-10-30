"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export const Login = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [isLogin, setIsLogin] = React.useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação básica
    if (!email || !password) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    console.log("Form submitted with:", { email, password, isLogin });

    try {
      // Importar o cliente Supabase
      const { createClient } = await import("@/utils/supabase/client");
      const supabase = createClient();

      console.log("Starting auth process for:", email);
      console.log("Is login mode:", isLogin);

      if (isLogin) {
        // Login
        console.log("Attempting login...");
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        console.log("Login response:", { data, error });

        if (error) {
          console.error("Login error:", error);
          toast({ 
            title: "Erro de autenticação", 
            description: error.message || "Email ou senha incorretos",
            variant: "destructive"
          });
        } else {
          console.log("Login successful:", data);
          toast({ title: "Login realizado com sucesso!" });
          navigate("/"); // Redireciona para a página principal após o login
        }
      } else {
        // Registration
        console.log("Attempting registration...");
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { 
            data: {
              // Adicionar dados adicionais se necessário
            }
          }
        });

        console.log("Registration response:", { data, error });

        if (error) {
          console.error("Registration error:", error);
          toast({ 
            title: "Erro no cadastro", 
            description: error.message || "Não foi possível criar a conta. Tente novamente.",
            variant: "destructive"
          });
        } else {
          console.log("Registration successful:", data);
          if (data.user && !data.session) {
            // Conta criada, mas precisa de verificação de email
            toast({ 
              title: "Cadastro realizado com sucesso!", 
              description: "Verifique seu email para confirmar a conta",
              variant: "default"
            });
            setIsLogin(true); // Volta para a tela de login após o cadastro
            setEmail("");
            setPassword("");
          } else if (data.session) {
            // Login automático após cadastro
            toast({ 
              title: "Cadastro realizado com sucesso!", 
              description: "Sua conta foi criada e você está logado",
              variant: "default"
            });
            navigate("/"); // Redireciona para a página principal após o cadastro e login
          }
        }
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      toast({ 
        title: "Erro inesperado", 
        description: "Ocorreu um erro inesperado. Tente novamente.",
        variant: "destructive"
      });
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://i.imgur.com/dwnzb9K.jpeg')] bg-cover bg-center">
      <Card className="w-full max-w-md border-4 border-yellow-400 rounded-2xl shadow-2xl bg-white/90 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="flex flex-col items-center mb-6">
            <img 
              src="https://i.imgur.com/UPly5RX.png" 
              alt="PostGeniusAI Logo" 
              className="w-48 h-48 mb-4"
            />
            <CardTitle className="text-2xl font-bold text-gray-900">
              {isLogin ? "Login" : "Cadastro"}
            </CardTitle>
          </div>
          <CardDescription className="text-gray-700">
            {isLogin ? "Faça login para acessar sua conta" : "Crie sua conta gratuita"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/80 border-gray-300 focus:border-yellow-400 focus:ring-yellow-400"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700">Senha</Label> {/* Corrected class here */}
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-white/80 border-gray-300 focus:border-yellow-400 focus:ring-yellow-400"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold"
              disabled={loading}
            >
              {loading ? "Processando..." : isLogin ? "Entrar" : "Criar Conta"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-gray-600">
            {isLogin ? (
              <>
                Não tem uma conta? 
                <a 
                  href="#" 
                  className="text-yellow-400 hover:underline ml-1" 
                  onClick={(e) => {
                    e.preventDefault();
                    setIsLogin(false);
                  }}
                >
                  Cadastre-se
                </a>
              </>
            ) : (
              <>
                Já tem uma conta? 
                <a 
                  href="#" 
                  className="text-yellow-400 hover:underline ml-1" 
                  onClick={(e) => {
                    e.preventDefault();
                    setIsLogin(true);
                  }}
                >
                  Entre
                </a>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
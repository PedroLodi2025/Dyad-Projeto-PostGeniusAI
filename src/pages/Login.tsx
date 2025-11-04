"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, ArrowRight, Check, X, Eye, EyeOff } from "lucide-react";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";
import { createClient } from "@/utils/supabase/client";
import { useUser } from "@/hooks/use-user";

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [isLogin, setIsLogin] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const { user, loading: userLoading } = useUser();

  React.useEffect(() => {
    if (!userLoading && user) {
      navigate("/");
    }
  }, [user, userLoading, navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      showError("Por favor, preencha todos os campos.");
      return;
    }

    setLoading(true);

    try {
      const { createClient } = await import("@/utils/supabase/client");
      const supabase = createClient();

      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          toast({ 
            title: "Erro de autenticação", 
            description: error.message || "Email ou senha incorretos",
            variant: "destructive"
          });
        } else {
          showSuccess("Login realizado com sucesso!");
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) {
          toast({ 
            title: "Erro no cadastro", 
            description: error.message || "Não foi possível criar a conta. Tente novamente.",
            variant: "destructive"
          });
        } else {
          toast({ 
            title: "Cadastro realizado com sucesso!", 
            description: "Verifique seu email para confirmar a conta",
            variant: "default"
          });
          setIsLogin(true);
          setEmail("");
          setPassword("");
        }
      }
    } catch (error) {
      toast({ 
        title: "Erro inesperado", 
        description: "Ocorreu um erro inesperado. Tente novamente.",
        variant: "destructive"
      });
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 px-4">
      <Card className="w-full max-w-md border-0 shadow-2xl transform transition-transform hover:scale-[1.02]">
        <CardHeader className="pt-6 pb-2 px-6">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              PostGenius AI
            </CardTitle>
            <CardDescription className="text-white/90 mt-2 text-center">
              {isLogin ? "Faça login para acessar sua conta" : "Crie sua conta gratuita e comece agora"}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white/90 font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border-white/20 focus:border-white/50 focus:ring-white/50 placeholder:text-white/70"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-white/90 font-medium">Senha</Label>
                <a href="#" className="text-white/80 hover:text-white text-sm" onClick={(e) => {
                  e.preventDefault();
                  navigate("/forgot-password");
                }}>
                  Esqueceu a senha?
                </a>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-white/10 border-white/20 focus:border-white/50 focus:ring-white/50 placeholder:text-white/70"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/80 hover:text-white"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="w-4 h-4 text-purple-600 bg-white/10 border-white/20 rounded focus:ring-white focus:ring-2"
                />
                <Label htmlFor="remember-me" className="ml-2 text-white/90">
                  Lembrar-me
                </Label>
              </div>
              <a href="#" className="text-white/80 hover:text-white text-sm" onClick={(e) => {
                e.preventDefault();
                setIsLogin(!isLogin);
              }}>
                {isLogin ? "Não tem uma conta? Cadastre-se" : "Já tem uma conta? Entre"}
              </a>
            </div>
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-4 rounded-md transition-all duration-300 hover:shadow-lg"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
                  {isLogin ? "Entrando..." : "Cadastrando..."}
                </span>
              ) : isLogin ? "Entrar" : "Criar Conta"}
            </Button>
          </form>
          <div className="flex items-center my-4">
            <div className="flex-grow border-t border-white/20"></div>
            <span className="mx-4 text-white/60">ou</span>
            <div className="flex-grow border-t border-white/20"></div>
          </div>
          <div className="text-center">
            <Button variant="outline" className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              Continuar com Google
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
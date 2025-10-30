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
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulação de login - em um app real, isso seria autenticação real
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Login realizado com sucesso!" });
      navigate("/");
    }, 1000);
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
            <CardTitle className="text-2xl font-bold text-gray-900">PostGeniusAI</CardTitle>
          </div>
          <CardDescription className="text-gray-700">Crie post incríveis com IA</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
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
              <Label htmlFor="password" className="text-gray-700">Senha</Label>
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
              {loading ? "Entrando..." : "Entrar"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-gray-600">
            Não tem uma conta? <a href="#" className="text-yellow-400 hover:underline">Cadastre-se</a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
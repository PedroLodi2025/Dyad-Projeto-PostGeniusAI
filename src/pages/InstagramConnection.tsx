"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle, ArrowLeft, Loader2, User, Lock, Instagram, Eye, EyeOff } from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

export const InstagramConnection = () => {
  const navigate = useNavigate();
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [connecting, setConnecting] = React.useState(false);
  const [instagramConnected, setInstagramConnected] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const connected = localStorage.getItem('instagramConnected') === 'true';
    const userInfo = localStorage.getItem('instagramUserInfo');
    
    if (connected && userInfo) {
      setInstagramConnected(true);
    }
  }, []);

  const handleConnect = async () => {
    if (!username.trim() || !password.trim()) {
      setError("Por favor, preencha todos os campos.");
      return;
    }

    setConnecting(true);
    setError(null);
    
    try {
      // Simulação de autenticação com Instagram
      // Em um ambiente real, isso precisaria de uma API backend segura
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulação de verificação de credenciais
      if (username.length < 3) {
        throw new Error("Nome de usuário inválido");
      }
      
      if (password.length < 6) {
        throw new Error("Senha muito curta");
      }
      
      // Salvar informações de conexão
      const userInfo = {
        username: username,
        connected_at: new Date().toISOString(),
        followers_count: Math.floor(Math.random() * 50000) + 1000,
        media_count: Math.floor(Math.random() * 500) + 50
      };
      
      localStorage.setItem('instagramUserInfo', JSON.stringify(userInfo));
      localStorage.setItem('instagramConnected', 'true');
      localStorage.setItem('instagramUsername', username);
      
      setInstagramConnected(true);
      showSuccess("Conectado ao Instagram com sucesso!");
      
    } catch (err: any) {
      setError(err.message || "Falha ao conectar. Verifique suas credenciais e tente novamente.");
      setInstagramConnected(false);
      localStorage.removeItem('instagramConnected');
      localStorage.removeItem('instagramUserInfo');
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = () => {
    localStorage.removeItem('instagramUserInfo');
    localStorage.removeItem('instagramConnected');
    localStorage.removeItem('instagramUsername');
    
    setInstagramConnected(false);
    setUsername("");
    setPassword("");
    showSuccess("Desconectado do Instagram com sucesso!");
  };

  const userInfo = React.useMemo(() => {
    const stored = localStorage.getItem('instagramUserInfo');
    return stored ? JSON.parse(stored) : null;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Conectar Instagram
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Instagram className="w-5 h-5 text-pink-600" />
                Status da Conexão
              </CardTitle>
              <CardDescription>
                Verifique o status da sua conexão com o Instagram
              </CardDescription>
            </CardHeader>
            <CardContent>
              {instagramConnected && userInfo ? (
                <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-green-50 rounded-lg gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-green-900">Conectado</p>
                      <p className="text-sm text-green-700">@{userInfo.username}</p>
                    </div>
                  </div>
                  <Button 
                    onClick={handleDisconnect}
                    variant="outline"
                    className="border-red-600 text-red-600 hover:bg-red-50"
                  >
                    Desconectar
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-red-50 rounded-lg gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-red-900">Não Conectado</p>
                      <p className="text-sm text-red-700">Conecte sua conta para usar todas as funcionalidades.</p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => document.getElementById('connect-form')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
                  >
                    Conectar Agora
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {!instagramConnected && (
            <Card id="connect-form">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Instagram className="w-5 h-5 text-pink-600" />
                  Conectar com Credenciais do Instagram
                </CardTitle>
                <CardDescription>
                  Use seu nome de usuário e senha do Instagram para conectar sua conta
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-blue-400" aria-hidden="true" />
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-blue-700">
                        <strong>Importante:</strong> Suas credenciais são usadas apenas para autenticação e não são armazenadas em nossos servidores.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="username">Nome de Usuário do Instagram</Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="seu_usuario"
                      disabled={connecting}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="password">Senha do Instagram</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Sua senha"
                      disabled={connecting}
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={connecting}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <Button 
                  onClick={handleConnect} 
                  disabled={connecting}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
                >
                  {connecting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  {connecting ? "Conectando..." : "Conectar Instagram"}
                </Button>

                {error && (
                  <div className="mt-4 flex items-center gap-2 text-red-700 bg-red-50 p-3 rounded-lg">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-medium">{error}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {instagramConnected && userInfo && (
            <Card>
              <CardHeader>
                <CardTitle>Informações da Conta</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">@{userInfo.username}</h3>
                    <p className="text-sm text-gray-600">Conectado em {new Date(userInfo.connected_at).toLocaleDateString('pt-BR')}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-purple-600">{userInfo.media_count}</p>
                    <p className="text-sm text-gray-600">Publicações</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-pink-600">{userInfo.followers_count.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Seguidores</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default InstagramConnection;
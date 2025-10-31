"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Instagram, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  AlertCircle,
  HelpCircle
} from "lucide-react";

export const InstagramConnection = () => {
  const navigate = useNavigate();
  const [accessToken, setAccessToken] = React.useState("");
  const [connecting, setConnecting] = React.useState(false);
  const [account, setAccount] = React.useState(null);
  const [error, setError] = React.useState(null);
  const [instagramConnected, setInstagramConnected] = React.useState(false);

  React.useEffect(() => {
    // Verifica se já existe uma conexão ativa
    const connected = localStorage.getItem('instagramConnected') === 'true';
    const token = localStorage.getItem('instagramAccessToken');
    const userInfo = localStorage.getItem('instagramUserInfo');
    
    if (connected && token && userInfo) {
      setInstagramConnected(true);
      setAccount(JSON.parse(userInfo));
    }
  }, []);

  const handleConnect = async () => {
    if (!accessToken.trim()) {
      setError("Por favor, insira um token de acesso válido.");
      return;
    }

    setConnecting(true);
    setError(null);
    
    try {
      // Verifica se o token é válido fazendo uma requisição à API do Instagram
      const response = await fetch(`https://graph.instagram.com/me?fields=id,username,account_type,media_count&access_token=${accessToken}`);
      
      if (!response.ok) {
        throw new Error("Token de acesso inválido ou expirado.");
      }
      
      const userInfo = await response.json();
      
      // Salva as informações no localStorage
      localStorage.setItem('instagramAccessToken', accessToken);
      localStorage.setItem('instagramUserInfo', JSON.stringify(userInfo));
      localStorage.setItem('instagramConnected', 'true');
      
      setAccount(userInfo);
      setInstagramConnected(true);
      
      // Redireciona para o dashboard após 2 segundos
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      setError(err.message || "Falha ao conectar com o Instagram. Verifique seu token de acesso.");
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = () => {
    // Remove as informações do localStorage
    localStorage.removeItem('instagramAccessToken');
    localStorage.removeItem('instagramUserInfo');
    localStorage.removeItem('instagramConnected');
    
    setAccount(null);
    setInstagramConnected(false);
    setAccessToken("");
  };

  const handleGoToConfig = () => {
    navigate("/instagram-config");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate("/")}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
              <div className="flex items-center space-x-2">
                <Instagram className="w-6 h-6 text-pink-600" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Conectar Instagram
                </h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Connection Status */}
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
              {instagramConnected && account ? (
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">Conectado</p>
                      <p className="text-sm text-green-700">@{account.username}</p>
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
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <XCircle className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="font-medium text-red-900">Não Conectado</p>
                      <p className="text-sm text-red-700">Você precisa conectar sua conta do Instagram para usar todas as funcionalidades</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Connection Form */}
          {!instagramConnected && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Instagram className="w-5 h-5 text-pink-600" />
                  Conectar sua Conta do Instagram
                </CardTitle>
                <CardDescription>
                  Insira seu token de acesso do Instagram para conectar sua conta
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="accessToken">Token de Acesso do Instagram</Label>
                    <Input
                      id="accessToken"
                      type="password"
                      value={accessToken}
                      onChange={(e) => setAccessToken(e.target.value)}
                      placeholder="Insira seu token de acesso aqui"
                      className="mt-2"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Você pode obter seu token de acesso através do Instagram Basic Display API.
                    </p>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-red-700 bg-red-50 p-3 rounded-lg">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span className="font-medium">{error}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      onClick={handleConnect}
                      disabled={connecting || !accessToken.trim()}
                      className="bg-pink-600 hover:bg-pink-700 text-white flex-1"
                    >
                      {connecting ? "Conectando..." : "Conectar Instagram"}
                    </Button>
                    
                    <Button 
                      onClick={handleGoToConfig}
                      variant="outline"
                      className="flex-1"
                    >
                      Configurações Avançadas
                    </Button>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <HelpCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900">Como obter seu token de acesso?</h4>
                        <ol className="list-decimal list-inside text-sm text-blue-800 mt-2 space-y-1">
                          <li>Acesse o <a href="https://developers.facebook.com/" target="_blank" rel="noopener noreferrer" className="underline">Facebook Developers</a></li>
                          <li>Crie um novo aplicativo ou selecione um existente</li>
                          <li>Adicione o produto "Instagram Basic Display"</li>
                          <li>Configure a URL de redirecionamento para: http://localhost:8080/instagram-connection</li>
                          <li>Gere um token de acesso usando a ferramenta de teste</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {instagramConnected && account && (
            <Card>
              <CardHeader>
                <CardTitle>Informações da Conta</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500">Nome de Usuário</p>
                    <p className="font-medium">@{account.username}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500">Tipo de Conta</p>
                    <p className="font-medium">{account.account_type || "Não especificado"}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500">Número de Mídias</p>
                    <p className="font-medium">{account.media_count || 0}</p>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-end">
                  <Button 
                    onClick={() => navigate("/")}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    Ir para o Dashboard
                  </Button>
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
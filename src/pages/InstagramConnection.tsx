"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Instagram, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  Loader2,
  User,
  Image,
  Calendar,
  Hash,
  Settings
} from "lucide-react";
import { getInstagramProfile, getInstagramMedia } from "@/utils/instagram";

export const InstagramConnection = () => {
  const navigate = useNavigate();
  const [connecting, setConnecting] = React.useState(false);
  const [account, setAccount] = React.useState(null);
  const [media, setMedia] = React.useState([]);
  const [error, setError] = React.useState<string | null>(null);
  const [instagramConnected, setInstagramConnected] = React.useState(false);

  React.useEffect(() => {
    const connected = localStorage.getItem('instagramConnected') === 'true';
    const userInfo = localStorage.getItem('instagramUserInfo');
    
    if (connected && userInfo) {
      setInstagramConnected(true);
      setAccount(JSON.parse(userInfo));
    }
  }, []);

  const handleConnect = async () => {
    setConnecting(true);
    setError(null);
    
    try {
      const userInfo = await getInstagramProfile();
      
      localStorage.setItem('instagramUserInfo', JSON.stringify(userInfo));
      localStorage.setItem('instagramConnected', 'true');
      
      setAccount(userInfo);
      setInstagramConnected(true);
      
      const recentMedia = await getInstagramMedia(6);
      setMedia(recentMedia);
      
    } catch (err) {
      if (err.message.includes("Credenciais do Instagram não configuradas")) {
        setError("Credenciais não encontradas. Por favor, configure-as primeiro.");
      } else {
        setError(err.message || "Falha ao conectar. Verifique suas credenciais na página de configuração.");
      }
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
    
    setAccount(null);
    setInstagramConnected(false);
    setMedia([]);
  };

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
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Conectar Instagram
              </h1>
              <Button variant="outline" size="sm" onClick={() => navigate("/instagram-config")}>
                <Settings className="w-4 h-4 mr-2" />
                Configurar Credenciais
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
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
                <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-green-50 rounded-lg gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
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
                <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-red-50 rounded-lg gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                      <XCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-red-900">Não Conectado</p>
                      <p className="text-sm text-red-700">Conecte sua conta para usar todas as funcionalidades.</p>
                    </div>
                  </div>
                  <Button 
                    onClick={handleConnect}
                    disabled={connecting}
                    className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
                  >
                    {connecting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    {connecting ? "Conectando..." : "Conectar Instagram"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {error && (
            <Card className="mb-8 border-red-200 bg-red-50">
              <CardContent className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-red-700">
                  <XCircle className="w-5 h-5" />
                  <span className="font-medium">{error}</span>
                </div>
                <Button onClick={() => navigate("/instagram-config")}>
                  Verificar Configurações
                </Button>
              </CardContent>
            </Card>
          )}

          {instagramConnected && account && (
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
                      <h3 className="font-bold text-lg">@{account.username}</h3>
                      <p className="text-sm text-gray-600">ID: {account.id}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg text-center">
                      <p className="text-2xl font-bold text-purple-600">{account.media_count || 0}</p>
                      <p className="text-sm text-gray-600">Publicações</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg text-center">
                      <p className="text-2xl font-bold text-pink-600">{account.followers_count || 0}</p>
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
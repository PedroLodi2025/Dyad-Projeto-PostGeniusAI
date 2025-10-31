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
  Hash
} from "lucide-react";
import { INSTAGRAM_CONFIG, getInstagramProfile, getInstagramMedia } from "@/utils/instagram";

export const InstagramConnection = () => {
  const navigate = useNavigate();
  const [connecting, setConnecting] = React.useState(false);
  const [account, setAccount] = React.useState(null);
  const [media, setMedia] = React.useState([]);
  const [error, setError] = React.useState(null);
  const [instagramConnected, setInstagramConnected] = React.useState(false);

  React.useEffect(() => {
    // Verifica se já existe uma conexão ativa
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
      // Obtém informações do usuário usando as credenciais configuradas
      const userInfo = await getInstagramProfile();
      
      // Salva as informações no localStorage
      localStorage.setItem('instagramUserInfo', JSON.stringify(userInfo));
      localStorage.setItem('instagramConnected', 'true');
      
      setAccount(userInfo);
      setInstagramConnected(true);
      
      // Obtém mídias recentes
      const recentMedia = await getInstagramMedia(6);
      setMedia(recentMedia);
      
    } catch (err) {
      setError(err.message || "Falha ao conectar com o Instagram. Verifique as credenciais.");
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = () => {
    // Remove as informações do localStorage
    localStorage.removeItem('instagramUserInfo');
    localStorage.removeItem('instagramConnected');
    
    setAccount(null);
    setInstagramConnected(false);
    setMedia([]);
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
        <div className="max-w-6xl mx-auto">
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
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-1 bg-white px-3 py-1 rounded-full">
                      <Hash className="w-4 h-4 text-gray-600" />
                      <span className="font-medium">{account.media_count || 0}</span>
                      <span className="text-gray-600">posts</span>
                    </div>
                    <div className="flex items-center gap-1 bg-white px-3 py-1 rounded-full">
                      <User className="w-4 h-4 text-gray-600" />
                      <span className="font-medium">{account.account_type || "Conta"}</span>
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
                      <p className="text-sm text-red-700">Você precisa conectar sua conta do Instagram para usar todas as funcionalidades</p>
                    </div>
                  </div>
                  <Button 
                    onClick={handleConnect}
                    disabled={connecting}
                    className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
                  >
                    {connecting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Conectando...
                      </>
                    ) : (
                      "Conectar Instagram"
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Error Message */}
          {error && (
            <Card className="mb-8 border-red-200 bg-red-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-red-700">
                  <XCircle className="w-5 h-5" />
                  <span className="font-medium">{error}</span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Account Information */}
          {instagramConnected && account && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-1">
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
                      <p className="text-2xl font-bold text-pink-600">{account.account_type || "Conta"}</p>
                      <p className="text-sm text-gray-600">Tipo</p>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => navigate("/")}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    Ir para o Dashboard
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Media */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Image className="w-5 h-5 text-pink-600" />
                    Publicações Recentes
                  </CardTitle>
                  <CardDescription>
                    Suas últimas publicações no Instagram
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {media.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {media.map((item) => (
                        <div key={item.id} className="bg-gray-50 rounded-lg overflow-hidden">
                          <div className="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                            {item.media_type === "IMAGE" ? (
                              <Image className="w-8 h-8 text-pink-500" />
                            ) : (
                              <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs font-bold">V</span>
                              </div>
                            )}
                          </div>
                          <div className="p-3">
                            <p className="text-xs text-gray-600 line-clamp-2">
                              {item.caption || "Sem legenda"}
                            </p>
                            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                              <Calendar className="w-3 h-3" />
                              <span>
                                {new Date(item.timestamp).toLocaleDateString('pt-BR')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Image className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>Nenhuma publicação encontrada</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Connection Instructions */}
          {!instagramConnected && (
            <Card>
              <CardHeader>
                <CardTitle>Como Conectar sua Conta</CardTitle>
                <CardDescription>
                  Siga estas etapas para conectar sua conta do Instagram
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <h3 className="font-medium mb-2">Credenciais Configuradas</h3>
                    <p className="text-sm text-gray-600">
                      Suas credenciais já estão configuradas no sistema
                    </p>
                  </div>
                  
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <h3 className="font-medium mb-2">Clique em Conectar</h3>
                    <p className="text-sm text-gray-600">
                      Clique no botão "Conectar Instagram" para iniciar a conexão
                    </p>
                  </div>
                  
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <h3 className="font-medium mb-2">Acesso Liberado</h3>
                    <p className="text-sm text-gray-600">
                      Após conectar, você poderá publicar diretamente no Instagram
                    </p>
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
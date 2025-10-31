"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Instagram, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  Loader2,
  Smartphone,
  Globe,
  Share2,
  Heart,
  MessageCircle,
  Eye,
  TrendingUp,
  Users,
  Calendar,
  Clock,
  AlertCircle
} from "lucide-react";

interface InstagramAccount {
  id: string;
  username: string;
  profile_picture: string;
  followers_count: number;
  following_count: number;
  media_count: number;
  is_connected: boolean;
  last_connected?: string;
}

interface InstagramMetrics {
  followers: number;
  engagement_rate: number;
  reach: number;
  impressions: number;
  top_posts: Array<{
    id: string;
    likes: number;
    comments: number;
    reach: number;
    caption: string;
    media_url: string;
  }>;
  best_time_to_post: string;
  best_day_to_post: string;
}

export const InstagramConnection = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [connecting, setConnecting] = React.useState(false);
  const [account, setAccount] = React.useState<InstagramAccount | null>(null);
  const [metrics, setMetrics] = React.useState<InstagramMetrics | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  // Simulação de dados de conta do Instagram
  const mockAccount: InstagramAccount = {
    id: "1234567890",
    username: "seu_perfil",
    profile_picture: "https://i.imgur.com/UPly5RX.png",
    followers_count: 12500,
    following_count: 350,
    media_count: 156,
    is_connected: false,
    last_connected: undefined
  };

  const mockMetrics: InstagramMetrics = {
    followers: 12500,
    engagement_rate: 8.5,
    reach: 45000,
    impressions: 120000,
    top_posts: [
      {
        id: "1",
        likes: 1250,
        comments: 89,
        reach: 8500,
        caption: "Dica de marketing digital para iniciantes",
        media_url: "https://i.imgur.com/UPly5RX.png"
      },
      {
        id: "2",
        likes: 980,
        comments: 45,
        reach: 7200,
        caption: "Behind the scenes do nosso trabalho",
        media_url: "https://i.imgur.com/UPly5RX.png"
      },
      {
        id: "3",
        likes: 750,
        comments: 32,
        reach: 5600,
        caption: "Tutorial rápido de design",
        media_url: "https://i.imgur.com/UPly5RX.png"
      }
    ],
    best_time_to_post: "14:00 - 16:00",
    best_day_to_post: "Quarta-feira"
  };

  const connectInstagram = async () => {
    setConnecting(true);
    setError(null);
    
    try {
      // Simulação do processo de conexão com Instagram
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulando sucesso na conexão
      const connectedAccount = { ...mockAccount, is_connected: true, last_connected: new Date().toLocaleString() };
      setAccount(connectedAccount);
      setMetrics(mockMetrics);
      
      alert("Instagram conectado com sucesso!");
      navigate("/");
      
    } catch (err) {
      setError("Falha ao conectar com o Instagram. Verifique suas credenciais e tente novamente.");
    } finally {
      setConnecting(false);
    }
  };

  const disconnectInstagram = async () => {
    setConnecting(true);
    setError(null);
    
    try {
      // Simulação do processo de desconexão
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const disconnectedAccount = { ...mockAccount, is_connected: false, last_connected: undefined };
      setAccount(disconnectedAccount);
      setMetrics(null);
      
      alert("Instagram desconectado com sucesso!");
      
    } catch (err) {
      setError("Falha ao desconectar do Instagram.");
    } finally {
      setConnecting(false);
    }
  };

  const simulatePost = async (postContent: any, scheduleTime?: string) => {
    setConnecting(true);
    setError(null);
    
    try {
      // Simulação do processo de postagem
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      if (scheduleTime) {
        alert(`Post agendado para ${scheduleTime} com sucesso!`);
      } else {
        alert("Post publicado com sucesso!");
      }
      
      navigate("/");
      
    } catch (err) {
      setError("Falha ao postar no Instagram. Tente novamente.");
    } finally {
      setConnecting(false);
    }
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
              {account ? (
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">Conectado</p>
                      <p className="text-sm text-green-700">@{account.username}</p>
                      {account.last_connected && (
                        <p className="text-xs text-green-600">Última conexão: {account.last_connected}</p>
                      )}
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={disconnectInstagram}
                    disabled={connecting}
                  >
                    {connecting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      "Desconectar"
                    )}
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
                  <Button 
                    onClick={connectInstagram}
                    disabled={connecting}
                    className="bg-pink-600 hover:bg-pink-700 text-white"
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

          {/* Connection Instructions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                Como Conectar sua Conta
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-600 font-semibold">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Clique em "Conectar Instagram"</h4>
                    <p className="text-sm text-gray-600">Botão localizado acima para iniciar o processo</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-600 font-semibold">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Autorize o acesso</h4>
                    <p className="text-sm text-gray-600">Você será redirecionado para o Instagram para autorizar o acesso ao seu perfil</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-600 font-semibold">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Pronto para usar!</h4>
                    <p className="text-sm text-gray-600">Após a conexão, você poderá postar e agendar conteúdo diretamente do PostGenius AI</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Benefits */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Benefícios da Conexão
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">Importar Métricas</span>
                  </div>
                  <p className="text-sm text-gray-600">Acesse dados de seguidores, engajamento e alcance do seu Instagram</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-purple-600" />
                    <span className="font-medium">Postar Imediatamente</span>
                  </div>
                  <p className="text-sm text-gray-600">Publique conteúdo diretamente no seu perfil em tempo real</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-orange-600" />
                    <span className="font-medium">Agendar Posts</span>
                  </div>
                  <p className="text-sm text-gray-600">Planeje sua estratégia de conteúdo com agendamento automático</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-green-600" />
                    <span className="font-medium">Análise de Performance</span>
                  </div>
                  <p className="text-sm text-gray-600">Monitore o desempenho de seus posts com métricas detalhadas</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Preview */}
          {account && metrics && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-pink-600" />
                  Prévia do Perfil
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Profile Info */}
                  <div className="text-center">
                    <img 
                      src={account.profile_picture} 
                      alt={account.username}
                      className="w-20 h-20 rounded-full mx-auto mb-3"
                    />
                    <h3 className="font-bold text-lg">@{account.username}</h3>
                    <p className="text-sm text-gray-600">{account.media_count} posts</p>
                  </div>
                  
                  {/* Metrics */}
                  <div className="space-y-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{account.followers_count.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">Seguidores</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{metrics.engagement_rate}%</p>
                      <p className="text-sm text-gray-600">Engajamento</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-purple-600">{metrics.reach.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">Alcance</p>
                    </div>
                  </div>
                  
                  {/* Best Time to Post */}
                  <div className="space-y-3">
                    <div className="text-center">
                      <p className="text-lg font-bold text-orange-600">{metrics.best_time_to_post}</p>
                      <p className="text-sm text-gray-600">Melhor horário</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-pink-600">{metrics.best_day_to_post}</p>
                      <p className="text-sm text-gray-600">Melhor dia</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Error Message */}
          {error && (
            <Card className="mb-8 border-red-200 bg-red-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">{error}</span>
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
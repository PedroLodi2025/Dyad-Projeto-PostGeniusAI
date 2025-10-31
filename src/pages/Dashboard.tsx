"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, 
  Users, 
  Heart, 
  Eye, 
  MessageCircle, 
  TrendingUp,
  Calendar,
  Sparkles,
  Image,
  FileText,
  Video,
  Download,
  Share2,
  Plus,
  Clock,
  Home,
  Settings,
  LogOut,
  User,
  Instagram,
  AlertCircle,
  CheckCircle,
  XCircle
} from "lucide-react";

export const Dashboard = () => {
  const navigate = useNavigate();
  const [instagramConnected, setInstagramConnected] = React.useState(false);

  // Simulação de verificação de conexão do Instagram
  const checkInstagramConnection = () => {
    const isConnected = localStorage.getItem('instagramConnected') === 'true';
    setInstagramConnected(isConnected);
    return isConnected;
  };

  React.useEffect(() => {
    checkInstagramConnection();
  }, []);

  const stats = [
    { title: "Total de Posts", value: "156", icon: Image, color: "text-blue-600" },
    { title: "Posts Este Mês", value: "23", icon: Calendar, color: "text-green-600" },
    { title: "Engajamento Médio", value: "8.5%", icon: TrendingUp, color: "text-purple-600" },
    { title: "Seguidores", value: "12.5K", icon: Users, color: "text-orange-600" }
  ];

  const recentPosts = [
    {
      id: 1,
      type: "image",
      title: "Post de Produto",
      content: "Lançamento do novo produto X com 20% de desconto",
      likes: 1250,
      comments: 89,
      reach: 8500,
      timestamp: "2 horas atrás"
    },
    {
      id: 2,
      type: "text",
      title: "Dica de Marketing",
      content: "5 dicas de marketing digital para iniciantes",
      likes: 980,
      comments: 45,
      reach: 7200,
      timestamp: "1 dia atrás"
    },
    {
      id: 3,
      type: "video",
      title: "Tutorial Rápido",
      content: "Como criar conteúdo viral em 3 passos",
      likes: 750,
      comments: 32,
      reach: 5600,
      timestamp: "3 dias atrás"
    },
    {
      id: 4,
      type: "carousel",
      title: "Carrossel Educativo",
      content: "Guia completo de Instagram Marketing",
      likes: 2100,
      comments: 156,
      reach: 12500,
      timestamp: "5 dias atrás"
    },
    {
      id: 5,
      type: "story",
      title: "Story Interativo",
      content: "Perguntas e respostas ao vivo",
      likes: 890,
      comments: 67,
      reach: 6800,
      timestamp: "1 semana atrás"
    }
  ];

  const handleCreatePost = () => {
    navigate("/studio");
  };

  const connectInstagram = () => {
    navigate("/instagram-connection");
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col items-center">
            <img 
              src="https://i.imgur.com/UPly5RX.png" 
              alt="PostGeniusAI Logo" 
              className="w-32 h-32 mb-4 object-contain"
            />
            <h1 className="text-xl font-bold text-gray-900">PostGeniusAI</h1>
          </div>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Home className="w-5 h-5" />
                <span>Início</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Sparkles className="w-5 h-5" />
                <span>Estúdio Criativo</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Calendar className="w-5 h-5" />
                <span>Calendário</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Image className="w-5 h-5" />
                <span>Meus Posts</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Settings className="w-5 h-5" />
                <span>Configurações</span>
              </a>
            </li>
          </ul>
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center space-x-3 px-4 py-3 text-red-600 rounded-lg hover:bg-red-50 transition-colors w-full">
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900">Painel Principal</h2>
          </div>

Vou continuar a implementação da integração completa com a API do Instagram. Vou atualizar o Dashboard para incluir o botão de conexão e finalizar a integração:

<dyad-write path="src/pages/Dashboard.tsx" description="Updating Dashboard to include Instagram connection button">
"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, 
  Users, 
  Heart, 
  Eye, 
  MessageCircle, 
  TrendingUp,
  Calendar,
  Sparkles,
  Image,
  FileText,
  Video,
  Download,
  Share2,
  Plus,
  Clock,
  Home,
  Settings,
  LogOut,
  User,
  Instagram,
  AlertCircle,
  CheckCircle,
  XCircle
} from "lucide-react";

export const Dashboard = () => {
  const navigate = useNavigate();
  const [instagramConnected, setInstagramConnected] = React.useState(false);

  // Simulação de verificação de conexão do Instagram
  const checkInstagramConnection = () => {
    const isConnected = localStorage.getItem('instagramConnected') === 'true';
    setInstagramConnected(isConnected);
    return isConnected;
  };

  React.useEffect(() => {
    checkInstagramConnection();
  }, []);

  const stats = [
    { title: "Total de Posts", value: "156", icon: Image, color: "text-blue-600" },
    { title: "Posts Este Mês", value: "23", icon: Calendar, color: "text-green-600" },
    { title: "Engajamento Médio", value: "8.5%", icon: TrendingUp, color: "text-purple-600" },
    { title: "Seguidores", value: "12.5K", icon: Users, color: "text-orange-600" }
  ];

  const recentPosts = [
    {
      id: 1,
      type: "image",
      title: "Post de Produto",
      content: "Lançamento do novo produto X com 20% de desconto",
      likes: 1250,
      comments: 89,
      reach: 8500,
      timestamp: "2 horas atrás"
    },
    {
      id: 2,
      type: "text",
      title: "Dica de Marketing",
      content: "5 dicas de marketing digital para iniciantes",
      likes: 980,
      comments: 45,
      reach: 7200,
      timestamp: "1 dia atrás"
    },
    {
      id: 3,
      type: "video",
      title: "Tutorial Rápido",
      content: "Como criar conteúdo viral em 3 passos",
      likes: 750,
      comments: 32,
      reach: 5600,
      timestamp: "3 dias atrás"
    },
    {
      id: 4,
      type: "carousel",
      title: "Carrossel Educativo",
      content: "Guia completo de Instagram Marketing",
      likes: 2100,
      comments: 156,
      reach: 12500,
      timestamp: "5 dias atrás"
    },
    {
      id: 5,
      type: "story",
      title: "Story Interativo",
      content: "Perguntas e respostas ao vivo",
      likes: 890,
      comments: 67,
      reach: 6800,
      timestamp: "1 semana atrás"
    }
  ];

  const handleCreatePost = () => {
    navigate("/studio");
  };

  const connectInstagram = () => {
    navigate("/instagram-connection");
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col items-center">
            <img 
              src="https://i.imgur.com/UPly5RX.png" 
              alt="PostGeniusAI Logo" 
              className="w-32 h-32 mb-4 object-contain"
            />
            <h1 className="text-xl font-bold text-gray-900">PostGeniusAI</h1>
          </div>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Home className="w-5 h-5" />
                <span>Início</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Sparkles className="w-5 h-5" />
                <span>Estúdio Criativo</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Calendar className="w-5 h-5" />
                <span>Calendário</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Image className="w-5 h-5" />
                <span>Meus Posts</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Settings className="w-5 h-5" />
                <span>Configurações</span>
              </a>
            </li>
          </ul>
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center space-x-3 px-4 py-3 text-red-600 rounded-lg hover:bg-red-50 transition-colors w-full">
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900">Painel Principal</h2>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Instagram Connection Status */}
            <div className="flex items-center space-x-2">
              {instagramConnected ? (
                <div className="flex items-center space-x-2 bg-green-100 px-3 py-1 rounded-full">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-700">Instagram Conectado</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 bg-yellow-100 px-3 py-1 rounded-full">
                  <AlertCircle className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm text-yellow-700">Instagram Não Conectado</span>
                </div>
              )}
            </div>
            
            <Button 
              onClick={connectInstagram}
              variant={instagramConnected ? "outline" : "default"}
              className={instagramConnected ? "border-green-600 text-green-600 hover:bg-green-50" : "bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"}
            >
              {instagramConnected ? "Gerenciar Conexão" : "Conectar Instagram"}
            </Button>
            
            <Button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold" onClick={handleCreatePost}>
              Criar Novo Post
            </Button>
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-8 overflow-y-auto">
          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-white border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-lg bg-gray-100`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Performance Chart */}
            <Card className="bg-white border border-gray-200">
              <CardHeader>
                <CardTitle>Desempenho dos Últimos 30 Dias</CardTitle>
                <CardDescription>
                  Gráfico de engajamento e alcance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Gráfico de desempenho</p>
                    <p className="text-sm text-gray-400">Recharts integration</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <Card className="bg-white border border-gray-200">
              <CardHeader>
                <CardTitle>Últimos Posts</CardTitle>
                <CardDescription>
                  Seus posts mais recentes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <div key={post.id} className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        {post.type === "image" && <Image className="w-8 h-8 text-purple-600" />}
                        {post.type === "text" && <FileText className="w-8 h-8 text-blue-600" />}
                        {post.type === "video" && <Video className="w-8 h-8 text-green-600" />}
                        {post.type === "carousel" && <Image className="w-8 h-8 text-orange-600" />}
                        {post.type === "story" && <Video className="w-8 h-8 text-purple-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate">{post.title}</h4>
                        <p className="text-sm text-gray-500 truncate">{post.content}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-xs text-gray-400">{post.timestamp}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-gray-500 flex items-center">
                              <Heart className="w-3 h-3 mr-1" />
                              {post.likes}
                            </span>
                            <span className="text-xs text-gray-500 flex items-center">
                              <MessageCircle className="w-3 h-3 mr-1" />
                              {post.comments}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar } from "@/components/Sidebar";
import { 
  BarChart3, 
  Users, 
  Image,
  Calendar,
  TrendingUp,
  Sparkles,
  Settings,
  LogOut,
  User,
  AlertCircle,
  CheckCircle,
  Instagram,
  Clock,
  Heart,
  MessageCircle,
  Eye
} from "lucide-react";

export const Dashboard = () => {
  const navigate = useNavigate();
  const [instagramConnected, setInstagramConnected] = React.useState(false);

  React.useEffect(() => {
    const isConnected = localStorage.getItem('instagramConnected') === 'true';
    setInstagramConnected(isConnected);
  }, []);

  const stats = [
    { title: "Total de Posts", value: "156", icon: Image, color: "text-blue-600" },
    { title: "Posts Este Mês", value: "23", icon: Calendar, color: "text-green-600" },
    { title: "Engajamento Médio", value: "8.5%", icon: TrendingUp, color: "text-purple-600" },
    { title: "Seguidores", value: "12.5K", icon: Users, color: "text-orange-600" }
  ];

  const handleNavigation = (path: string) => {
    if (!instagramConnected) {
      navigate("/instagram-connection");
    } else {
      navigate(path);
    }
  };

  // Dados mock para posts upados
  const uploadedPosts = [
    { id: 1, title: "Lançamento do novo produto", date: "2024-01-15", time: "09:00", status: "Publicado", image: "https://picsum.photos/seed/post1/100/100" },
    { id: 2, title: "Dica de marketing digital", date: "2024-01-14", time: "14:30", status: "Publicado", image: "https://picsum.photos/seed/post2/100/100" },
    { id: 3, title: "Behind the scenes", date: "2024-01-13", time: "16:45", status: "Publicado", image: "https://picsum.photos/seed/post3/100/100" },
    { id: 4, title: "Tutorial rápido", date: "2024-01-12", time: "11:20", status: "Publicado", image: "https://picsum.photos/seed/post4/100/100" },
  ];

  // Dados mock para últimos posts do perfil
  const recentPosts = [
    { id: 1, content: "Novo produto disponível! 🚀", likes: 1250, comments: 89, date: "2 horas atrás", image: "https://picsum.photos/seed/recent1/150/150" },
    { id: 2, content: "Dica do dia: marketing digital", likes: 980, comments: 45, date: "5 horas atrás", image: "https://picsum.photos/seed/recent2/150/150" },
    { id: 3, content: "Agradecemos a comunidade! ❤️", likes: 2100, comments: 156, date: "1 dia atrás", image: "https://picsum.photos/seed/recent3/150/150" },
    { id: 4, content: "Novo tutorial disponível", likes: 750, comments: 32, date: "2 dias atrás", image: "https://picsum.photos/seed/recent4/150/150" },
    { id: 5, content: "Promoção relâmpago! ⚡", likes: 3200, comments: 234, date: "3 dias atrás", image: "https://picsum.photos/seed/recent5/150/150" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">Painel de Controle</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button onClick={() => handleNavigation("/create-post")} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              <Sparkles className="w-4 h-4 mr-2" />
              Criar Novo Post
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => navigate("/login")}>
              <LogOut className="w-5 h-5 text-red-600" />
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-8">
          {/* Connection Status Banner */}
          <Card className={`mb-8 border-2 ${instagramConnected ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {instagramConnected ? <CheckCircle className="w-8 h-8 text-green-600" /> : <AlertCircle className="w-8 h-8 text-red-600" />}
                <div>
                  <h3 className={`font-bold ${instagramConnected ? 'text-green-800' : 'text-red-800'}`}>
                    {instagramConnected ? "Instagram Conectado" : "Ação Necessária"}
                  </h3>
                  <p className={`text-sm ${instagramConnected ? 'text-green-700' : 'text-red-700'}`}>
                    {instagramConnected ? "Você está pronto para criar e agendar posts." : "Conecte sua conta do Instagram para começar."}
                  </p>
                </div>
              </div>
              <Button onClick={() => navigate("/instagram-connection")}>
                {instagramConnected ? "Gerenciar Conexão" : "Conectar Agora"}
              </Button>
            </CardContent>
          </Card>

          {/* Stats Section - Primeira Linha */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-gray-100`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Calendário de Posts Upados - Segunda Linha */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Calendário de Posts Upados
              </CardTitle>
              <CardDescription>
                Últimos posts criados e publicados no Instagram
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {uploadedPosts.map((post) => (
                  <div key={post.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-4">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="font-medium text-gray-900">{post.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                        {post.status}
                      </span>
                      <Button variant="outline" size="sm">
                        Ver no Instagram
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Seus últimos Posts - Terceira Linha */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Image className="w-5 h-5 text-purple-600" />
                Seus últimos Posts
              </CardTitle>
              <CardDescription>
                Posts mais recentes publicados em seu perfil do Instagram
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {recentPosts.map((post) => (
                  <div key={post.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <img 
                      src={post.image} 
                      alt="Post" 
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-3">
                      <p className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">{post.content}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {post.comments}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">{post.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
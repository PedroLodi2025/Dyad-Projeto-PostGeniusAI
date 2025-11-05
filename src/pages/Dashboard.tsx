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
  Eye,
  Loader2
} from "lucide-react";
import { getInstagramMedia, getInstagramProfile } from "@/utils/instagram";

export const Dashboard = () => {
  const navigate = useNavigate();
  const [instagramConnected, setInstagramConnected] = React.useState(false);
  const [account, setAccount] = React.useState<any>(null);
  const [recentPosts, setRecentPosts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const checkConnection = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Buscar perfil do Instagram
        const profile = await getInstagramProfile();
        console.log("Instagram Profile:", profile);
        
        // Buscar mídias recentes
        const media = await getInstagramMedia(10);
        console.log("Instagram Media:", media);
        
        setAccount(profile);
        setRecentPosts(media);
        setInstagramConnected(true);
        localStorage.setItem('instagramConnected', 'true');
        localStorage.setItem('instagramUserInfo', JSON.stringify(profile));
        
      } catch (error: any) {
        console.error("Instagram connection error:", error);
        setError(error.message || "Erro ao conectar com Instagram");
        setInstagramConnected(false);
        localStorage.setItem('instagramConnected', 'false');
      } finally {
        setLoading(false);
      }
    };

    checkConnection();
  }, []);

  // Calcular estatísticas com base nos dados reais
  const calculateStats = () => {
    if (!account || !recentPosts.length) {
      return [
        { title: "Total de Posts", value: "0", icon: Image, color: "text-blue-600" },
        { title: "Posts Este Mês", value: "0", icon: Calendar, color: "text-green-600" },
        { title: "Engajamento Médio", value: "0%", icon: TrendingUp, color: "text-purple-600" },
        { title: "Seguidores", value: "0", icon: Users, color: "text-orange-600" }
      ];
    }

    // Calcular posts deste mês
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const postsThisMonth = recentPosts.filter(post => {
      const postDate = new Date(post.timestamp);
      return postDate.getMonth() === currentMonth && postDate.getFullYear() === currentYear;
    }).length;

    // Calcular engajamento médio
    const totalLikes = recentPosts.reduce((sum, post) => sum + (post.like_count || 0), 0);
    const totalComments = recentPosts.reduce((sum, post) => sum + (post.comments_count || 0), 0);
    const totalEngagement = totalLikes + totalComments;
    const avgEngagement = recentPosts.length > 0 ? (totalEngagement / recentPosts.length).toFixed(1) : 0;

    return [
      { title: "Total de Posts", value: account.media_count?.toLocaleString() || "0", icon: Image, color: "text-blue-600" },
      { title: "Posts Este Mês", value: postsThisMonth.toString(), icon: Calendar, color: "text-green-600" },
      { title: "Engajamento Médio", value: `${avgEngagement}`, icon: TrendingUp, color: "text-purple-600" },
      { title: "Seguidores", value: account.followers_count?.toLocaleString() || "0", icon: Users, color: "text-orange-600" }
    ];
  };

  const stats = calculateStats();

  const handleNavigation = (path: string) => {
    if (!instagramConnected) {
      navigate("/instagram-connection");
    } else {
      navigate(path);
    }
  };

  // Formatar posts reais do Instagram
  const formattedRecentPosts = recentPosts.map((post) => ({
    id: post.id,
    content: post.caption || "Sem legenda",
    likes: post.like_count || 0,
    comments: post.comments_count || 0,
    date: new Date(post.timestamp).toLocaleDateString('pt-BR'),
    time: new Date(post.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    image: post.media_url || "https://picsum.photos/seed/instagram/150/150",
    permalink: post.permalink || "#",
    media_type: post.media_type || "IMAGE"
  }));

  // Posts upados (mockados para exemplo)
  const uploadedPosts = [
    { id: 1, title: "Lançamento do novo produto", date: "2024-01-15", time: "09:00", status: "Publicado", image: "https://picsum.photos/seed/post1/100/100" },
    { id: 2, title: "Dica de marketing digital", date: "2024-01-14", time: "14:30", status: "Publicado", image: "https://picsum.photos/seed/post2/100/100" },
    { id: 3, title: "Behind the scenes", date: "2024-01-13", time: "16:45", status: "Publicado", image: "https://picsum.photos/seed/post3/100/100" },
    { id: 4, title: "Tutorial rápido", date: "2024-01-12", time: "11:20", status: "Publicado", image: "https://picsum.photos/seed/post4/100/100" },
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
            {account && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Instagram className="w-4 h-4 text-pink-600" />
                <span>@{account.username}</span>
              </div>
            )}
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
                {loading ? (
                  <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                ) : instagramConnected ? (
                  <CheckCircle className="w-8 h-8 text-green-600" />
                ) : (
                  <AlertCircle className="w-8 h-8 text-red-600" />
                )}
                <div>
                  <h3 className={`font-bold ${instagramConnected ? 'text-green-800' : 'text-red-800'}`}>
                    {loading ? "Verificando conexão..." : instagramConnected ? "Instagram Conectado" : "Ação Necessária"}
                  </h3>
                  <p className={`text-sm ${instagramConnected ? 'text-green-700' : 'text-red-700'}`}>
                    {loading ? "Verificando credenciais..." : 
                     instagramConnected ? `Conectado como @${account?.username || 'usuario'} • ${account?.media_count || 0} posts` : 
                     error || "Verifique suas credenciais no arquivo .env"}
                  </p>
                </div>
              </div>
              <Button onClick={() => navigate("/instagram-connection")}>
                {instagramConnected ? "Gerenciar Conexão" : "Verificar Configurações"}
              </Button>
            </CardContent>
          </Card>

          {/* Stats Section */}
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

          {/* Posts Recentes do Instagram */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Instagram className="w-5 h-5 text-pink-600" />
                Posts Recentes do Instagram
              </CardTitle>
              <CardDescription>
                {formattedRecentPosts.length > 0 
                  ? `Últimos ${formattedRecentPosts.length} posts publicados em seu perfil`
                  : "Nenhum post encontrado ou erro ao carregar posts"
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                  <span className="ml-2 text-gray-600">Carregando posts...</span>
                </div>
              ) : formattedRecentPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {formattedRecentPosts.map((post) => (
                    <div key={post.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                      {post.media_type === "IMAGE" ? (
                        <img 
                          src={post.image} 
                          alt="Post" 
                          className="w-full h-32 object-cover"
                        />
                      ) : (
                        <div className="w-full h-32 bg-gray-200 flex items-center justify-center">
                          <Instagram className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                      <div className="p-3">
                        <p className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">{post.content}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                          <span className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            {post.likes.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            {post.comments.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400">{post.date} • {post.time}</p>
                        <a 
                          href={post.permalink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="block mt-2 text-xs text-blue-600 hover:text-blue-800"
                        >
                          Ver no Instagram →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Instagram className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Nenhum post encontrado</p>
                  {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Calendário de Posts Upados */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Calendário de Posts Criados
              </CardTitle>
              <CardDescription>
                Posts criados através da plataforma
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
                        Ver Detalhes
                      </Button>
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
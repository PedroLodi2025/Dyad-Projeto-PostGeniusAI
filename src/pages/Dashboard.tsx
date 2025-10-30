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
  Plus
} from "lucide-react";

export const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { title: "Seguidores", value: "12.5K", change: "+12%", icon: Users, color: "text-blue-600" },
    { title: "Engajamento", value: "8.5%", change: "+2.3%", icon: Heart, color: "text-red-600" },
    { title: "Alcance", value: "45K", change: "+8%", icon: Eye, color: "text-green-600" },
    { title: "Impressões", value: "120K", change: "+15%", icon: TrendingUp, color: "text-purple-600" }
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
    }
  ];

  const scheduledPosts = [
    {
      id: 1,
      title: "Post de Natal",
      content: "Ofertas especiais de Natal",
      date: "2024-12-25",
      time: "09:00",
      platform: "Instagram"
    },
    {
      id: 2,
      title: "Conteúdo Educativo",
      content: "Novas tendências de marketing 2025",
      date: "2024-12-26",
      time: "14:00",
      platform: "Instagram"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                PostGenius AI
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Agendar
              </Button>
              <Button onClick={() => navigate("/login")} variant="outline" size="sm">
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo de volta!</h2>
          <p className="text-gray-600">Aqui está seu resumo de performance e insights</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-sm border border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-green-600 font-medium">{stat.change}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-gray-100`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="content" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="content">Criar Conteúdo</TabsTrigger>
            <TabsTrigger value="gallery">Galeria</TabsTrigger>
            <TabsTrigger value="analytics">Análise</TabsTrigger>
            <TabsTrigger value="schedule">Agendamentos</TabsTrigger>
          </TabsList>

          {/* Create Content Tab */}
          <TabsContent value="content" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  Criar Novo Conteúdo
                </CardTitle>
                <CardDescription>
                  Use a IA para gerar posts incríveis para suas redes sociais
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    className="h-32 flex flex-col gap-2 bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200"
                    onClick={() => navigate("/studio")}
                  >
                    <Image className="w-8 h-8 text-purple-600" />
                    <span className="font-medium">Gerar Imagem</span>
                    <span className="text-xs text-gray-600">Crie imagens com IA</span>
                  </Button>
                  <Button 
                    className="h-32 flex flex-col gap-2 bg-gradient-to-r from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200"
                    onClick={() => navigate("/studio")}
                  >
                    <FileText className="w-8 h-8 text-blue-600" />
                    <span className="font-medium">Gerar Texto</span>
                    <span className="text-xs text-gray-600">Crie textos com IA</span>
                  </Button>
                  <Button 
                    className="h-32 flex flex-col gap-2 bg-gradient-to-r from-green-100 to-emerald-100 hover:from-green-200 hover:to-emerald-200"
                    onClick={() => navigate("/studio")}
                  >
                    <Video className="w-8 h-8 text-green-600" />
                    <span className="font-medium">Gerar Vídeo</span>
                    <span className="text-xs text-gray-600">Crie vídeos com IA</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <Card key={post.id} className="bg-white/80 backdrop-blur-sm border border-white/20 overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                    {post.type === "image" && (
                      <Image className="w-16 h-16 text-purple-600" />
                    )}
                    {post.type === "text" && (
                      <FileText className="w-16 h-16 text-blue-600" />
                    )}
                    {post.type === "video" && (
                      <Video className="w-16 h-16 text-green-600" />
                    )}
                    <Badge className="absolute top-2 right-2">
                      {post.type === "image" ? "Imagem" : post.type === "text" ? "Texto" : "Vídeo"}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{post.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{post.content}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>{post.timestamp}</span>
                      <div className="flex gap-3">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {post.comments}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {post.reach}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Download className="w-4 h-4 mr-1" />
                        Baixar
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Share2 className="w-4 h-4 mr-1" />
                        Compartilhar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    Insights
                  </CardTitle>
                  <CardDescription>
                    Melhores horários e dias para postar
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Melhor horário</span>
                    <Badge className="bg-green-100 text-green-800">14:00 - 16:00</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Melhor dia</span>
                    <Badge className="bg-blue-100 text-blue-800">Quarta-feira</Badge>
                  </div>
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Recomendações</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Publique entre 14h e 16h para melhor engajamento</li>
                      <li>• Quarta-feiras são os dias com mais interações</li>
                      <li>• Use hashtags relevantes para aumentar alcance</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle>Posts Mais Populares</CardTitle>
                  <CardDescription>
                    Seus posts com melhor performance
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentPosts.slice(0, 3).map((post, index) =>
Vou continuar a refazer as páginas com base nas imagens fornecidas. Primeiro, vou criar a página do Dashboard principal.

<dyad-write path="src/pages/Dashboard.tsx" description="Creating main dashboard page based on the provided image">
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
  Plus
} from "lucide-react";

export const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { title: "Seguidores", value: "12.5K", change: "+12%", icon: Users, color: "text-blue-600" },
    { title: "Engajamento", value: "8.5%", change: "+2.3%", icon: Heart, color: "text-red-600" },
    { title: "Alcance", value: "45K", change: "+8%", icon: Eye, color: "text-green-600" },
    { title: "Impressões", value: "120K", change: "+15%", icon: TrendingUp, color: "text-purple-600" }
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
    }
  ];

  const scheduledPosts = [
    {
      id: 1,
      title: "Post de Natal",
      content: "Ofertas especiais de Natal",
      date: "2024-12-25",
      time: "09:00",
      platform: "Instagram"
    },
    {
      id: 2,
      title: "Conteúdo Educativo",
      content: "Novas tendências de marketing 2025",
      date: "2024-12-26",
      time: "14:00",
      platform: "Instagram"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                PostGenius AI
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Agendar
              </Button>
              <Button onClick={() => navigate("/login")} variant="outline" size="sm">
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo de volta!</h2>
          <p className="text-gray-600">Aqui está seu resumo de performance e insights</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-sm border border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-green-600 font-medium">{stat.change}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-gray-100`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="content" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="content">Criar Conteúdo</TabsTrigger>
            <TabsTrigger value="gallery">Galeria</TabsTrigger>
            <TabsTrigger value="analytics">Análise</TabsTrigger>
            <TabsTrigger value="schedule">Agendamentos</TabsTrigger>
          </TabsList>

          {/* Create Content Tab */}
          <TabsContent value="content" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  Criar Novo Conteúdo
                </CardTitle>
                <CardDescription>
                  Use a IA para gerar posts incríveis para suas redes sociais
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    className="h-32 flex flex-col gap-2 bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200"
                    onClick={() => navigate("/studio")}
                  >
                    <Image className="w-8 h-8 text-purple-600" />
                    <span className="font-medium">Gerar Imagem</span>
                    <span className="text-xs text-gray-600">Crie imagens com IA</span>
                  </Button>
                  <Button 
                    className="h-32 flex flex-col gap-2 bg-gradient-to-r from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200"
                    onClick={() => navigate("/studio")}
                  >
                    <FileText className="w-8 h-8 text-blue-600" />
                    <span className="font-medium">Gerar Texto</span>
                    <span className="text-xs text-gray-600">Crie textos com IA</span>
                  </Button>
                  <Button 
                    className="h-32 flex flex-col gap-2 bg-gradient-to-r from-green-100 to-emerald-100 hover:from-green-200 hover:to-emerald-200"
                    onClick={() => navigate("/studio")}
                  >
                    <Video className="w-8 h-8 text-green-600" />
                    <span className="font-medium">Gerar Vídeo</span>
                    <span className="text-xs text-gray-600">Crie vídeos com IA</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <Card key={post.id} className="bg-white/80 backdrop-blur-sm border border-white/20 overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                    {post.type === "image" && (
                      <Image className="w-16 h-16 text-purple-600" />
                    )}
                    {post.type === "text" && (
                      <FileText className="w-16 h-16 text-blue-600" />
                    )}
                    {post.type === "video" && (
                      <Video className="w-16 h-16 text-green-600" />
                    )}
                    <Badge className="absolute top-2 right-2">
                      {post.type === "image" ? "Imagem" : post.type === "text" ? "Texto" : "Vídeo"}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{post.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{post.content}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>{post.timestamp}</span>
                      <div className="flex gap-3">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {post.comments}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {post.reach}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Download className="w-4 h-4 mr-1" />
                        Baixar
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Share2 className="w-4 h-4 mr-1" />
                        Compartilhar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    Insights
                  </CardTitle>
                  <CardDescription>
                    Melhores horários e dias para postar
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Melhor horário</span>
                    <Badge className="bg-green-100 text-green-800">14:00 - 16:00</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Melhor dia</span>
                    <Badge className="bg-blue-100 text-blue-800">Quarta-feira</Badge>
                  </div>
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Recomendações</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Publique entre 14h e 16h para melhor engajamento</li>
                      <li>• Quarta-feiras são os dias com mais interações</li>
                      <li>• Use hashtags relevantes para aumentar alcance</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle>Posts Mais Populares</CardTitle>
                  <CardDescription>
                    Seus posts com melhor performance
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentPosts.slice(0, 3).map((post, index) => (
                    <div key={post.id} className="flex items-start justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline">#{index + 1}</Badge>
                          <span className="text-sm font-medium">{post.title}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            {post.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            {post.comments}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {post.reach}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5 text-purple-600" />
                    Novo Agendamento
                  </CardTitle>
                  <CardDescription>
                    Agende seu post para ser publicado automaticamente
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Data</label>
                      <input 
                        type="date" 
                        className="w-full p-2 border rounded-md mt-1"
                        defaultValue="2024-12-25"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Hora</label>
                      <input 
                        type="time" 
                        className="w-full p-2 border rounded-md mt-1"
                        defaultValue="09:00"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Plataforma</label>
                    <select className="w-full p-2 border rounded-md mt-1">
                      <option>Instagram</option>
                      <option>Facebook</option>
                      <option>Twitter</option>
                    </select>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    Agendar Post
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-purple-600" />
                    Posts Agendados
                  </CardTitle>
                  <CardDescription>
                    {scheduledPosts.length} post{scheduledPosts.length !== 1 ? 's' : ''} agendado{scheduledPosts.length !== 1 ? 's' : ''}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {scheduledPosts.map((post) => (
                    <div key={post.id} className="border rounded-lg p-4 space-y-2">
                      <div>
                        <h4 className="font-medium">{post.title}</h4>
                        <p className="text-sm text-gray-600">{post.content}</p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.time}
                        </span>
                        <Badge variant="outline">{post.platform}</Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
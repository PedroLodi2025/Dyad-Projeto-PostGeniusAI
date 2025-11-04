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
  Instagram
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

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h1 className="text-2xl font-bold text-gray-900">PostGeniusAI</h1>
          </div>
          
          <div className="flex items-center space-x-4">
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

          {/* Actions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Estúdio Criativo</CardTitle>
                <CardDescription>Crie posts incríveis com a ajuda da nossa IA.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={() => handleNavigation("/create-post")}>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Criar Novo Post
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Agendamento</CardTitle>
                <CardDescription>Planeje sua estratégia de conteúdo com antecedência.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" onClick={() => handleNavigation("/schedule")}>
                  <Calendar className="w-4 h-4 mr-2" />
                  Ver Agendamento
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Análise de Performance</CardTitle>
                <CardDescription>Veja as métricas e o desempenho dos seus posts.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" onClick={() => handleNavigation("/analytics")}>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Ver Análises
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Modelos</CardTitle>
                <CardDescription>Escolha entre centenas de templates profissionais.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" onClick={() => handleNavigation("/templates")}>
                  <Image className="w-4 h-4 mr-2" />
                  Ver Modelos
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
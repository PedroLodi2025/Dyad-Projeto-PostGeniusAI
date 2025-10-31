"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Users, Heart, Eye, MessageCircle, Share2 } from "lucide-react";

const analyticsData = {
  followers: 12500,
  engagement: 8.5,
  reach: 45000,
  impressions: 120000,
  topPosts: [
    { id: 1, likes: 1250, comments: 89, reach: 8500, content: "Dica de marketing digital" },
    { id: 2, likes: 980, comments: 45, reach: 7200, content: "Behind the scenes" },
    { id: 3, likes: 750, comments: 32, reach: 5600, content: "Tutorial rápido" }
  ],
  bestTime: "14:00 - 16:00",
  bestDay: "Quarta-feira"
};

export const Analytics = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Análise de Performance</h1>
          <p className="text-gray-600">Métricas detalhadas do seu Instagram</p>
        </div>
        <Button onClick={() => navigate("/")}>
          Voltar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Seguidores</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.followers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engajamento</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.engagement}%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.3%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alcance</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.reach.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Impressões</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.impressions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+15%</span> vs mês anterior
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Melhores Horários</CardTitle>
            <CardDescription>
              Quando seus posts têm melhor performance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Melhor horário</span>
              <Badge className="bg-green-100 text-green-800">
                {analyticsData.bestTime}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Melhor dia</span>
              <Badge className="bg-blue-100 text-blue-800">
                {analyticsData.bestDay}
              </Badge>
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

        <Card>
          <CardHeader>
            <CardTitle>Posts Mais Populares</CardTitle>
            <CardDescription>
              Seus posts com melhor performance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {analyticsData.topPosts.map((post, index) => (
              <div key={post.id} className="flex items-start justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline">#{index + 1}</Badge>
                    <span className="text-sm font-medium">{post.content}</span>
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
    </div>
  );
};

export default Analytics;
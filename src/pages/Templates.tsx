"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Image, LayoutTemplate, Sparkles } from "lucide-react";

const templates = [
  {
    id: 1,
    name: "Feed Minimalista",
    description: "Design limpo e moderno para seu feed",
    category: "Feed",
    preview: "https://picsum.photos/300/300?random=1",
    popular: true
  },
  {
    id: 2,
    name: "Stories Vibrantes",
    description: "Templates coloridos para stories",
    category: "Stories",
    preview: "https://picsum.photos/300/300?random=2",
    popular: true
  },
  {
    id: 3,
    name: "Carrossel Profissional",
    description: "Slides elegantes para apresentações",
    category: "Carrossel",
    preview: "https://picsum.photos/300/300?random=3"
  },
  {
    id: 4,
    name: "Reels Dinâmicos",
    description: "Templates para vídeos curtos",
    category: "Reels",
    preview: "https://picsum.photos/300/300?random=4"
  },
  {
    id: 5,
    name: "Feed Corporativo",
    description: "Design profissional para negócios",
    category: "Feed",
    preview: "https://picsum.photos/300/300?random=5"
  },
  {
    id: 6,
    name: "Stories Interativos",
    description: "Templates com elementos interativos",
    category: "Stories",
    preview: "https://picsum.photos/300/300?random=6"
  }
];

export const Templates = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Modelos de Post</h1>
          <p className="text-gray-600">Escolha entre centenas de templates profissionais</p>
        </div>
        <Button onClick={() => navigate("/")}>
          Voltar
        </Button>
      </div>

      <div className="mb-6">
        <div className="flex gap-2 flex-wrap">
          <Badge variant="default">Todos</Badge>
          <Badge variant="outline">Feed</Badge>
          <Badge variant="outline">Stories</Badge>
          <Badge variant="outline">Carrossel</Badge>
          <Badge variant="outline">Reels</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <Card key={template.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img 
                src={template.preview} 
                alt={template.name} 
                className="w-full h-48 object-cover"
              />
              {template.popular && (
                <Badge className="absolute top-2 left-2 bg-orange-500">
                  Popular
                </Badge>
              )}
              <Badge className="absolute top-2 right-2 bg-white/90">
                {template.category}
              </Badge>
            </div>
            <CardHeader>
              <CardTitle className="text-lg">{template.name}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button className="flex-1" size="sm">
                  <LayoutTemplate className="w-4 h-4 mr-1" />
                  Usar Template
                </Button>
                <Button variant="outline" size="sm">
                  <Sparkles className="w-4 h-4" />
                  IA
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Templates;
"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, 
  Image, 
  FileText, 
  Video, 
  Download, 
  Share2, 
  Palette,
  Settings,
  Wand2,
  Eye,
  Trash2,
  Plus
} from "lucide-react";

export const Studio = () => {
  const [prompt, setPrompt] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [generatedContent, setGeneratedContent] = React.useState<any>(null);
  const navigate = useNavigate();

  const generateContent = async (type: "image" | "text" | "video") => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    
    // Simulação de geração de conteúdo por IA
    setTimeout(() => {
      const newContent = {
        id: Date.now(),
        type,
        title: `Conteúdo ${type === "image" ? "Visual" : type === "text" ? "Textual" : "Vídeo"}`,
        description: prompt,
        timestamp: new Date().toLocaleString(),
        stats: {
          likes: Math.floor(Math.random() * 1000),
          comments: Math.floor(Math.random() * 100),
          reach: Math.floor(Math.random() * 10000)
        }
      };
      
      setGeneratedContent(newContent);
      setLoading(false);
      setPrompt("");
    }, 3000);
  };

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
                Estúdio Criativo
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Configurações
              </Button>
              <Button onClick={() => navigate("/")} variant="outline" size="sm">
                Voltar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Crie Conteúdo com IA</h2>
          <p className="text-gray-600">Transforme suas ideias em posts incríveis para redes sociais</p>
        </div>

        {/* Content Type Selection */}
        <Tabs defaultValue="image" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="image" className="flex items-center gap-2">
              <Image className="w-4 h-4" />
              Imagem
            </TabsTrigger>
            <TabsTrigger value="text" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Texto
            </TabsTrigger>
            <TabsTrigger value="video" className="flex items-center gap-2">
              <Video className="w-4 h-4" />
              Vídeo
            </TabsTrigger>
          </TabsList>

          {/* Image Generation */}
          <TabsContent value="image" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-purple-600" />
                  Gerar Imagem com IA
                </CardTitle>
                <CardDescription>
                  Descreva a imagem que você quer criar e a IA irá gerá-la para você
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="prompt">Descrição da Imagem</Label>
                  <Textarea
                    id="prompt"
                    placeholder="Ex: Uma foto de praia ensolarada com pessoas se divertindo, estilo tropical e vibrante..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Logo moderno para startup de tecnologia")}>
                    Logo Tech
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Banner para rede social com cores vibrantes")}>
                    Banner Social
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Foto de produto com fundo minimalista")}>
                    Produto
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Paisagem natural com montanhas e céu azul")}>
                    Natureza
                  </Button>
                </div>
                <Button 
                  onClick={() => generateContent("image")} 
                  disabled={loading || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {loading ? "Gerando Imagem..." : "Gerar Imagem com IA"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Text Generation */}
          <TabsContent value="text" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-blue-600" />
                  Gerar Texto com IA
                </CardTitle>
                <CardDescription>
                  Descreva o tipo de texto que você quer criar e a IA irá gerá-lo para você
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="prompt">Descrição do Texto</Label>
                  <Textarea
                    id="prompt"
                    placeholder="Ex: Um post motivacional sobre superação e crescimento pessoal..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Post motivacional sobre superação")}>
                    Motivação
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Dica rápida de produtividade")}>
                    Produtividade
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Conteúdo educativo sobre marketing digital")}>
                    Educativo
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Humor leve e descontraído")}>
                    Humor
                  </Button>
                </div>
                <Button 
                  onClick={() => generateContent("text")} 
                  disabled={loading || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                >
                  {loading ? "Gerando Texto..." : "Gerar Texto com IA"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Video Generation */}
          <TabsContent value="video" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-green-600" />
                  Gerar Vídeo com IA
                </CardTitle>
                <CardDescription>
                  Descreva o tipo de vídeo que você quer criar e a IA irá gerá-lo para você
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="prompt">Descrição do Vídeo</Label>
                  <Textarea
                    id="prompt"
                    placeholder="Ex: Um vídeo rápido mostrando o processo de criação de um logo..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Vídeo tutorial rápido de 30 segundos")}>
                    Tutorial
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Vídeo de produto em time-lapse")}>
                    Produto
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Vídeo de transição dinâmica")}>
                    Transição
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setPrompt("Vídeo de fundo animado")}>
                    Background
                  </Button>
                </div>
                <Button 
                  onClick={() => generateContent("video")} 
                  disabled={loading || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  {loading ? "Gerando Vídeo..." : "Gerar Vídeo com IA"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Generated Content Preview */}
        {generatedContent && (
          <Card className="bg-white/80 backdrop-blur-sm border border-white/20 mt-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-600" />
                  Prévia do Conteúdo
                </span>
                <Badge variant={generatedContent.type === "image" ? "default" : generatedContent.type === "text" ? "secondary" : "outline"}>
                  {generatedContent.type === "image" ? "Imagem" : generatedContent.type === "text" ? "Texto" : "Vídeo"}
                </Badge>
              </CardTitle>
              <CardDescription>
                Conteúdo gerado em {generatedContent.timestamp}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-8 min-h-[300px] flex items-center justify-center">
                {generatedContent.type === "image" && (
                  <div className="text-center">
                    <Image className="w-24 h-24 mx-auto text-purple-600 mb-4" />
                    <p className="text-gray-700">Imagem gerada com base na sua descrição</p>
                  </div>
                )}
                {generatedContent.type === "text" && (
                  <div className="text-center max-w-md">
                    <FileText className="w-24 h-24 mx-auto text-blue-600 mb-4" />
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {generatedContent.description}
                    </p>
                  </div>
                )}
                {generatedContent.type === "video" && (
                  <div className="text-center">
                    <Video className="w-24 h-24 mx-auto text-green-600 mb-4" />
                    <p className="text-gray-700">Vídeo gerado com base na sua descrição</p>
                  </div>
                )}
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>{generatedContent.title}</span>
                <div className="flex gap-4">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {generatedContent.stats.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    {generatedContent.stats.comments}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {generatedContent.stats.reach}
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
                <Button size="sm" variant="outline" onClick={() => setGeneratedContent(null)}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  Descartar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Studio;
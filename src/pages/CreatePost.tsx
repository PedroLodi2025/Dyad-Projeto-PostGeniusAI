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
  Image as ImageIcon, 
  FileText, 
  Video, 
  Download, 
  Share2, 
  Eye,
  Heart,
  MessageCircle,
  Plus,
  ArrowLeft,
  Sparkles,
  Wand2
} from "lucide-react";

interface CreatePostProps {
  contentType: "single" | "carousel" | "story";
}

export const CreatePost = ({ contentType }: CreatePostProps) => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [generatedContent, setGeneratedContent] = React.useState<any>(null);

  const generateContent = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    
    // Simulação de geração de conteúdo por IA
    setTimeout(() => {
      const newContent = {
        id: Date.now(),
        type: contentType,
        title: `Conteúdo ${contentType === "single" ? "Único" : contentType === "carousel" ? "de Carrossel" : "de Story"}`,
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
    }, 3000);
  };

  const handleDownload = () => {
    // Simulação de download
    alert("Download iniciado! O arquivo será salvo em seu dispositivo.");
  };

  const handleShare = () => {
    // Simulação de compartilhamento
    alert("Compartilhamento aberto! Escolha onde deseja compartilhar.");
  };

  const handlePublish = () => {
    // Simulação de publicação
    alert("Post publicado com sucesso!");
    navigate("/");
  };

  const getContentTypeInfo = () => {
    switch (contentType) {
      case "single":
        return {
          title: "Criar Post Único",
          description: "Crie um post com uma única imagem ou texto",
          icon: ImageIcon,
          color: "text-blue-600",
          bgColor: "bg-blue-50"
        };
      case "carousel":
        return {
          title: "Criar Carrossel",
          description: "Crie um post com múltiplas imagens em sequência",
          icon: ImageIcon,
          color: "text-green-600",
          bgColor: "bg-green-50"
        };
      case "story":
        return {
          title: "Criar Story",
          description: "Crie uma story temporária para seus seguidores",
          icon: Video,
          color: "text-purple-600",
          bgColor: "bg-purple-50"
        };
    }
  };

  const contentTypeInfo = getContentTypeInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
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
                <contentTypeInfo.icon className={`w-6 h-6 ${contentTypeInfo.color}`} />
                <h1 className="text-2xl font-bold text-gray-900">{contentTypeInfo.title}</h1>
              </div>
            </div>
            <Button onClick={handlePublish} className="bg-green-600 hover:bg-green-700 text-white">
              Publicar Agora
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Content Creation */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-purple-600" />
                  Gerar Conteúdo com IA
                </CardTitle>
                <CardDescription>
                  Descreva o que você quer criar e a IA irá gerá-lo para você
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="prompt">Descrição do Conteúdo</Label>
                  <Textarea
                    id="prompt"
                    placeholder={`Ex: ${contentType === "single" ? "Uma foto de praia ensolarada..." : contentType === "carousel" ? "Um carrossel mostrando o processo de criação..." : "Uma story divertida sobre o dia a dia..."}`}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] mt-2"
                  />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setPrompt("Conteúdo inspirador e motivacional")}
                  >
                    Motivação
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setPrompt("Dica rápida e útil")}
                  >
                    Dica
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setPrompt("Conteúdo educativo")}
                  >
                    Educativo
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setPrompt("Conteúdo divertido")}
                  >
                    Humor
                  </Button>
                </div>
                <Button 
                  onClick={generateContent} 
                  disabled={loading || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {loading ? "Gerando Conteúdo..." : "Gerar com IA"}
                </Button>
              </CardContent>
            </Card>

            {/* Manual Content Upload */}
            <Card>
              <CardHeader>
                <CardTitle>Upload Manual</CardTitle>
                <CardDescription>
                  Faça upload das suas próprias imagens ou vídeos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Plus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Arraste arquivos para cá ou clique para selecionar</p>
                  <Button variant="outline">
                    Selecionar Arquivos
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Preview */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-600" />
                  Prévia do Post
                </CardTitle>
              </CardHeader>
              <CardContent>
                {generatedContent ? (
                  <div className="space-y-4">
                    <div className={`rounded-lg p-6 min-h-[200px] flex items-center justify-center ${contentTypeInfo.bgColor}`}>
                      {contentType === "single" && (
                        <div className="text-center">
                          <ImageIcon className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                          <p className="text-gray-700">Imagem gerada com base na sua descrição</p>
                        </div>
                      )}
                      {contentType === "carousel" && (
                        <div className="text-center">
                          <ImageIcon className="w-16 h-16 text-green-600 mx-auto mb-4" />
                          <p className="text-gray-700">Carrossel gerado com base na sua descrição</p>
                        </div>
                      )}
                      {contentType === "story" && (
                        <div className="text-center">
                          <Video className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                          <p className="text-gray-700">Story gerada com base na sua descrição</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-center">
                      <h4 className="font-medium text-gray-900">{generatedContent.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{generatedContent.description}</p>
                    </div>
                    
                    <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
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
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1" onClick={handleDownload}>
                        <Download className="w-4 h-4 mr-1" />
                        Baixar
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1" onClick={handleShare}>
                        <Share2 className="w-4 h-4 mr-1" />
                        Compartilhar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>Nenhum conteúdo gerado ainda</p>
                    <p className="text-sm text-gray-400">Use a IA para criar seu conteúdo</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Post Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Configurações do Post</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="caption">Legenda</Label>
                  <Textarea
                    id="caption"
                    placeholder="Escreva uma legenda para seu post..."
                    className="min-h-[80px] mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="hashtags">Hashtags</Label>
                  <Input
                    id="hashtags"
                    placeholder="#marketing #digital #conteúdo"
                    className="mt-2"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="schedule">Agendar Publicação</Label>
                  <input type="checkbox" id="schedule" className="rounded" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreatePost;
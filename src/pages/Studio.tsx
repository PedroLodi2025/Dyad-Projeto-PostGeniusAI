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
  Plus,
  ArrowLeft,
  Loader2,
  Calendar,
  LayoutTemplate,
  Film,
  Heart,
  MessageCircle
} from "lucide-react";
import { generateImage, generateText, generateCarouselImages, PollinationsImageOptions, PollinationsTextOptions } from "@/utils/pollinations";

interface GeneratedContent {
  id: number;
  type: "single" | "carousel" | "story";
  title: string;
  description: string;
  images: string[];
  text: string;
  timestamp: string;
  stats: {
    likes: number;
    comments: number;
    reach: number;
  };
}

export const Studio = () => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [generatedContent, setGeneratedContent] = React.useState<GeneratedContent | null>(null);
  const [carouselImages, setCarouselImages] = React.useState<string[]>([]);
  const [activeTab, setActiveTab] = React.useState("single");

  const generateContent = async (type: "single" | "carousel" | "story") => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    
    try {
      let images: string[] = [];
      let text = "";
      
      if (type === "single") {
        // Gerar imagem única
        const imageOptions: PollinationsImageOptions = {
          prompt,
          width: 1080,
          height: 1080,
          model: "flux"
        };
        const imageUrl = await generateImage(imageOptions);
        images = [imageUrl];
        
        // Gerar texto descritivo
        const textOptions: PollinationsTextOptions = {
          prompt: `Crie uma legenda curta e engajadora para esta imagem: "${prompt}"`,
          max_tokens: 150,
          temperature: 0.8
        };
        text = await generateText(textOptions);
        
      } else if (type === "carousel") {
        // Gerar múltiplas imagens para carrossel
        const imageOptions: PollinationsImageOptions = {
          prompt,
          width: 1080,
          height: 1080,
          model: "flux"
        };
        images = await generateCarouselImages(imageOptions, 3);
        
        // Gerar texto para o carrossel
        const textOptions: PollinationsTextOptions = {
          prompt: `Crie uma legenda curta e engajadora para este carrossel: "${prompt}"`,
          max_tokens: 200,
          temperature: 0.8
        };
        text = await generateText(textOptions);
        
      } else if (type === "story") {
        // Gerar imagens para story
        const imageOptions: PollinationsImageOptions = {
          prompt,
          width: 1080,
          height: 1920,
          model: "flux"
        };
        images = await generateCarouselImages(imageOptions, 3);
        
        // Gerar texto para story
        const textOptions: PollinationsTextOptions = {
          prompt: `Crie uma legenda curta e divertida para esta story: "${prompt}"`,
          max_tokens: 100,
          temperature: 0.9
        };
        text = await generateText(textOptions);
      }
      
      const newContent: GeneratedContent = {
        id: Date.now(),
        type,
        title: `Conteúdo ${type === "single" ? "Único" : type === "carousel" ? "de Carrossel" : "de Story"}`,
        description: prompt,
        images,
        text,
        timestamp: new Date().toLocaleString(),
        stats: {
          likes: Math.floor(Math.random() * 1000),
          comments: Math.floor(Math.random() * 100),
          reach: Math.floor(Math.random() * 10000)
        }
      };
      
      setGeneratedContent(newContent);
      setCarouselImages(images);
      setActiveTab(type);
      
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Erro ao gerar conteúdo. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (index: number = 0) => {
    if (!generatedContent?.images[index]) return;
    
    const link = document.createElement('a');
    link.href = generatedContent.images[index];
    link.download = `postgenius-${generatedContent.type}-${Date.now()}-${index + 1}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = () => {
    if (!generatedContent) return;
    
    const shareText = `Confira meu post criado com PostGenius AI: ${generatedContent.text}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'PostGenius AI',
        text: shareText,
        url: window.location.href
      });
    } else {
      // Fallback para copiar para clipboard
      navigator.clipboard.writeText(shareText).then(() => {
        alert('Texto copiado para clipboard!');
      });
    }
  };

  const handlePublish = () => {
    if (!generatedContent) {
      alert('Por favor, gere conteúdo primeiro antes de publicar.');
      return;
    }
    
    // Simulação de publicação
    alert('Post publicado com sucesso!');
    navigate("/");
  };

  const handleCreatePost = (type: "single" | "carousel" | "story") => {
    setActiveTab(type);
    if (prompt.trim()) {
      generateContent(type);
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
                <Sparkles className="w-6 h-6 text-purple-600" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Estúdio Criativo
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Configurações
              </Button>
              <Button onClick={handlePublish} disabled={!generatedContent} className="bg-green-600 hover:bg-green-700 text-white">
                Publicar Agora
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Crie Conteúdo com IA</h2>
          <p className="text-gray-600">Transforme suas ideias em posts incríveis para redes sociais usando Pollinations.AI</p>
        </div>

        {/* Content Type Selection */}
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "single" | "carousel" | "story")} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto">
            <TabsTrigger value="single" className="flex items-center gap-2">
              <Image className="w-4 h-4" />
              Post Único
            </TabsTrigger>
            <TabsTrigger value="carousel" className="flex items-center gap-2">
              <LayoutTemplate className="w-4 h-4" />
              Carrossel
            </TabsTrigger>
            <TabsTrigger value="story" className="flex items-center gap-2">
              <Film className="w-4 h-4" />
              Story
            </TabsTrigger>
          </TabsList>

          {/* Content Generation Area */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Panel - Content Creation */}
            <div className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wand2 className="w-5 h-5 text-purple-600" />
                    Gerar Conteúdo com IA (Pollinations.AI)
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
                      placeholder={activeTab === "single" ? 
                        "Ex: Uma foto de praia ensolarada com pessoas se divertindo..." : 
                        activeTab === "carousel" ? 
                        "Ex: Um carrossel mostrando o processo de criação de um logo..." : 
                        "Ex: Uma story divertida sobre o dia a dia de um designer..."
                      }
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      className="min-h-[120px] mt-2"
                    />
                  </div>
                  
                  {/* Quick Prompts */}
                  <div className="grid grid-cols-2 gap-2">
                    {activeTab === "single" && (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Uma foto inspiradora de montanhas ao pôr do sol")}
                        >
                          Natureza
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Logo moderno para startup de tecnologia")}
                        >
                          Logo
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Retrato profissional em estúdio")}
                        >
                          Retrato
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Comida apetitosa e bem apresentada")}
                        >
                          Food
                        </Button>
                      </>
                    )}
                    {activeTab === "carousel" && (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Processo de criação de um website")}
                        >
                          Tutorial
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Etapas de um projeto de design")}
                        >
                          Design
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Dicas de marketing digital")}
                        >
                          Marketing
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Passos para iniciar um negócio")}
                        >
                          Negócios
                        </Button>
                      </>
                    )}
                    {activeTab === "story" && (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Story motivacional sobre superação")}
                        >
                          Motivação
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Story divertida do dia a dia")}
                        >
                          Humor
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Story educativa sobre tecnologia")}
                        >
                          Educativo
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setPrompt("Story de bastidores do trabalho")}
                        >
                          Behind
                        </Button>
                      </>
                    )}
                  </div>
                  
                  <Button 
                    onClick={() => generateContent(activeTab as "single" | "carousel" | "story")} 
                    disabled={loading || !prompt.trim()}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Gerando com Pollinations.AI...
                      </>
                    ) : (
                      "Gerar Conteúdo"
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Manual Content Upload */}
              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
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
              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-purple-600" />
                    Prévia do Post
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {generatedContent ? (
                    <div className="space-y-4">
                      {/* Image Preview */}
                      {generatedContent.type === "single" && (
                        <div className="rounded-lg overflow-hidden">
                          <img 
                            src={generatedContent.images[0]} 
                            alt={generatedContent.title}
                            className="w-full h-64 object-cover"
                          />
                        </div>
                      )}
                      
                      {generatedContent.type === "carousel" && (
                        <div className="space-y-2">
                          {generatedContent.images.map((image, index) => (
                            <div key={index} className="rounded-lg overflow-hidden">
                              <img 
                                src={image} 
                                alt={`Slide ${index + 1}`}
                                className="w-full h-48 object-cover"
                              />
                              <div className="p-2 text-center text-sm text-gray-600">
                                Slide {index + 1}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {generatedContent.type === "story" && (
                        <div className="space-y-2">
                          {generatedContent.images.map((image, index) => (
                            <div key={index} className="rounded-lg overflow-hidden">
                              <img 
                                src={image} 
                                alt={`Story ${index + 1}`}
                                className="w-full h-64 object-cover"
                              />
                              <div className="p-2 text-center text-sm text-gray-600">
                                Story {index + 1}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {/* Generated Text */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-2">Legenda Gerada:</h4>
                        <p className="text-sm text-gray-700">{generatedContent.text}</p>
                      </div>
                      
                      {/* Stats */}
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
                      
                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => handleDownload(0)}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Baixar
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1"
                          onClick={handleShare}
                        >
                          <Share2 className="w-4 h-4 mr-1" />
                          Compartilhar
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>Nenhum conteúdo gerado ainda</p>
                      <p className="text-sm text-gray-400">Use a IA Pollinations.AI para criar seu conteúdo</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Post Settings */}
              <Card className="bg-white/80 backdrop-blur-sm border border-white/20">
                <CardHeader>
                  <CardTitle>Configurações do Post</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="caption">Legenda Personalizada</Label>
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
        </Tabs>
      </main>
    </div>
  );
};

export default Studio;
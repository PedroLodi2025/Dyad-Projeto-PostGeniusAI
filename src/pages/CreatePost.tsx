"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Sparkles, Loader2, Instagram, Image as ImageIcon, LayoutTemplate, Film, Download, Share2, Heart, MessageCircle, Eye, Settings } from "lucide-react";
import { generateImage, generateText, generateCarouselImages } from "@/utils/pollinations";
import { postToInstagram } from "@/utils/instagram";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";

const quickPrompts = {
  single: ["Um gato astronauta no espaço", "Floresta encantada com luz neon", "Cidade futurista ao pôr do sol", "Retrato abstrato em aquarela"],
  carousel: ["Passo a passo de uma receita", "5 dicas de produtividade", "Antes e depois de uma reforma", "Momentos de uma viagem"],
  story: ["Promoção por tempo limitado", "Bastidores do nosso trabalho", "Enquete: qual você prefere?", "Caixa de perguntas (Q&A)"]
};

export const CreatePost = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState("single");
  const [prompt, setPrompt] = React.useState("");
  const [generatedImages, setGeneratedImages] = React.useState<string[]>([]);
  const [generatedCaption, setGeneratedCaption] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [isPosting, setIsPosting] = React.useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      showError("Por favor, descreva o conteúdo que você quer criar.");
      return;
    }
    setIsGenerating(true);
    setGeneratedImages([]);
    setGeneratedCaption("");
    const loadingToast = showLoading("Nossa IA está criando seu conteúdo...");

    try {
      let images: string[] = [];
      const caption = await generateText({ prompt: `Crie uma legenda para um post no Instagram sobre: ${prompt}` });

      if (activeTab === 'single') {
        const url = await generateImage({ prompt, width: 1080, height: 1080 });
        images.push(url);
      } else if (activeTab === 'carousel') {
        images = await generateCarouselImages({ prompt, width: 1080, height: 1080 }, 3);
      } else if (activeTab === 'story') {
        images = await generateCarouselImages({ prompt, width: 1080, height: 1920 }, 3);
      }

      setGeneratedImages(images);
      setGeneratedCaption(caption);
      showSuccess("Conteúdo gerado com sucesso!");
    } catch (error) {
      console.error(error);
      showError("Falha ao gerar conteúdo. Tente novamente.");
    } finally {
      dismissToast(loadingToast as string);
      setIsGenerating(false);
    }
  };

  const handlePost = async () => {
    if (generatedImages.length === 0) {
      showError("Gere um conteúdo antes de publicar.");
      return;
    }
    if (activeTab !== 'single') {
      showError("A publicação de carrosséis e stories ainda não está disponível.");
      return;
    }
    setIsPosting(true);
    const loadingToast = showLoading("Publicando no Instagram...");
    try {
      const result = await postToInstagram(generatedImages[0], generatedCaption);
      if (result.success) {
        showSuccess("Post publicado com sucesso!");
        navigate("/");
      } else {
        throw new Error(result.message || "Ocorreu um erro desconhecido.");
      }
    } catch (error: any) {
      showError(`Falha ao publicar: ${error.message}`);
    } finally {
      dismissToast(loadingToast as string);
      setIsPosting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                PostGeniusAI
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </Button>
            <Button onClick={handlePost} disabled={isPosting || generatedImages.length === 0}>
              {isPosting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Instagram className="w-4 h-4 mr-2" />}
              Publicar Agora
            </Button>
          </div>
        </header>

        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800">Crie Conteúdo com IA</h2>
          <p className="text-gray-600 mt-2">
            Utilizamos a tecnologia da Pollinations.AI para gerar imagens e textos únicos para suas redes sociais.
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-8">
          <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto">
            <TabsTrigger value="single"><ImageIcon className="w-4 h-4 mr-2" />Post Único</TabsTrigger>
            <TabsTrigger value="carousel"><LayoutTemplate className="w-4 h-4 mr-2" />Carrossel</TabsTrigger>
            <TabsTrigger value="story"><Film className="w-4 h-4 mr-2" />Story</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Creation */}
          <div className="space-y-8">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Geração com IA</CardTitle>
                <CardDescription>Descreva o que você quer criar e nossa IA fará o resto.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Ex: Um astronauta surfando em uma onda cósmica, arte digital."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px]"
                  disabled={isGenerating}
                />
                <div className="space-y-2">
                  <Label className="text-xs text-gray-500">Ou tente um prompt rápido:</Label>
                  <div className="flex flex-wrap gap-2">
                    {quickPrompts[activeTab as keyof typeof quickPrompts].map(p => (
                      <Button key={p} variant="outline" size="sm" onClick={() => setPrompt(p)} disabled={isGenerating}>
                        {p}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
                  {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                  {isGenerating ? "Gerando..." : "Gerar Conteúdo"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Preview */}
          <div className="space-y-8">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Prévia do Conteúdo</CardTitle>
                <CardDescription>Veja como seu conteúdo ficará.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className={`w-full bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden ${activeTab === 'story' ? 'aspect-[9/16]' : 'aspect-square'}`}>
                  {isGenerating && <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />}
                  {!isGenerating && generatedImages.length > 0 && (
                    <img src={generatedImages[0]} alt="Conteúdo gerado por IA" className="w-full h-full object-cover" />
                  )}
                  {!isGenerating && generatedImages.length === 0 && (
                    <p className="text-sm text-gray-500 p-4 text-center">A prévia do seu conteúdo aparecerá aqui</p>
                  )}
                </div>
                {generatedImages.length > 0 && (
                  <>
                    <div className="p-4 border rounded-lg space-y-2">
                      <p className="text-sm">{generatedCaption}</p>
                      <div className="flex items-center justify-between text-sm text-gray-600 pt-2 border-t">
                        <div className="flex gap-4">
                          <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> {Math.floor(Math.random() * 500)}</span>
                          <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4" /> {Math.floor(Math.random() * 50)}</span>
                          <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {Math.floor(Math.random() * 5000)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" onClick={() => window.open(generatedImages[0], '_blank')}>
                        <Download className="w-4 h-4 mr-2" /> Baixar
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Share2 className="w-4 h-4 mr-2" /> Compartilhar
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Configurações de Publicação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="custom-caption">Legenda Personalizada</Label>
                  <Textarea id="custom-caption" placeholder="Deixe em branco para usar a legenda da IA." className="min-h-[80px]" />
                </div>
                <div>
                  <Label htmlFor="hashtags">Hashtags</Label>
                  <Input id="hashtags" placeholder="#marketing #ai #socialmedia" />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="schedule" />
                  <Label htmlFor="schedule">Agendar publicação</Label>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
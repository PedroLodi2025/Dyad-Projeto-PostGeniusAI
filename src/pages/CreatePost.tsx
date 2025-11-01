"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Sparkles,
  ArrowLeft,
  Settings,
  Upload,
  Image as ImageIcon,
  LayoutGrid,
  Film,
  Loader2,
  Download,
  Share2,
  Heart,
  MessageCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { generateCarouselImages, generateText } from "@/utils/pollinations";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";
import { postToInstagram } from "@/utils/instagram";

type ContentType = "post" | "carousel" | "story";

const QUICK_PROMPTS: Record<ContentType, string[]> = {
  post: ["Arte digital 4K", "Foto realista", "Estilo fantasia", "Cores vibrantes"],
  carousel: ["Infográfico sobre marketing", "Passo a passo", "Dicas rápidas", "Linha do tempo"],
  story: ["Enquete interativa", "Caixa de perguntas", "Fundo para texto", "Anúncio de produto"],
};

const CreatePost = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState<ContentType>("post");
  const [prompt, setPrompt] = React.useState("");
  const [generatedImages, setGeneratedImages] = React.useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const [customCaption, setCustomCaption] = React.useState("");

  const handleGenerateContent = async () => {
    if (!prompt.trim()) {
      showError("Por favor, descreva o conteúdo que você quer criar.");
      return;
    }
    setIsLoading(true);
    setGeneratedImages([]);
    const loadingToast = showLoading("Nossa IA está criando seu conteúdo...");

    try {
      let imageOptions = { prompt, width: 1080, height: 1080 };
      let imageCount = 1;

      if (activeTab === "carousel") {
        imageCount = 3;
      } else if (activeTab === "story") {
        imageCount = 3;
        imageOptions.height = 1920;
      }

      const [images, caption] = await Promise.all([
        generateCarouselImages(imageOptions, imageCount),
        generateText({ prompt: `Escreva uma legenda para um post no Instagram sobre: ${prompt}` }),
      ]);

      if (images.length === 0) {
        throw new Error("A IA não conseguiu gerar as imagens. Tente um prompt diferente.");
      }

      setGeneratedImages(images);
      setCurrentImageIndex(0);
      setCustomCaption(caption);
      showSuccess("Conteúdo gerado com sucesso!");
    } catch (error: any) {
      showError(error.message || "Ocorreu um erro ao gerar o conteúdo.");
    } finally {
      dismissToast(loadingToast);
      setIsLoading(false);
    }
  };

  const handlePublish = async () => {
    if (activeTab !== 'post') {
      showError("A publicação de carrosséis e stories ainda não está disponível.");
      return;
    }
    if (generatedImages.length === 0) {
      showError("Gere um conteúdo antes de publicar.");
      return;
    }
    const loadingToast = showLoading("Publicando no Instagram...");
    try {
      const result = await postToInstagram(generatedImages[0], customCaption);
      if (result.success) {
        showSuccess("Post publicado com sucesso!");
        navigate("/");
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      showError(`Falha ao publicar: ${error.message}`);
    } finally {
      dismissToast(loadingToast);
    }
  };

  const renderPreview = () => {
    if (isLoading) {
      return <Loader2 className="w-10 h-10 text-gray-400 animate-spin" />;
    }
    if (generatedImages.length === 0) {
      return <p className="text-gray-500">Sua prévia aparecerá aqui</p>;
    }

    const handlePrev = () => {
      setCurrentImageIndex((prev) => (prev === 0 ? generatedImages.length - 1 : prev - 1));
    };

    const handleNext = () => {
      setCurrentImageIndex((prev) => (prev === generatedImages.length - 1 ? 0 : prev + 1));
    };

    return (
      <div className="relative w-full h-full bg-black">
        <img
          src={generatedImages[currentImageIndex]}
          alt={`Prévia ${currentImageIndex + 1}`}
          className="w-full h-full object-contain"
        />
        {generatedImages.length > 1 && (
          <>
            <Button
              onClick={handlePrev}
              variant="secondary"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleNext}
              variant="secondary"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>
    );
  };

  const renderContentGrid = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
      {/* Coluna da Esquerda - Criação */}
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>1. Descreva sua Ideia</CardTitle>
            <CardDescription>
              Diga à nossa IA o que você quer criar. Quanto mais detalhes, melhor!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Ex: Um gato astronauta flutuando no espaço com planetas de lã, estilo cartoon."
              className="min-h-[120px] mb-4"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <div className="mb-4">
              <Label className="text-xs text-gray-500">Sugestões rápidas:</Label>
              <div className="flex flex-wrap gap-2 mt-1">
                {QUICK_PROMPTS[activeTab].map((p) => (
                  <Button key={p} variant="outline" size="sm" onClick={() => setPrompt(prev => `${prev} ${p}`.trim())}>
                    {p}
                  </Button>
                ))}
              </div>
            </div>
            <Button onClick={handleGenerateContent} disabled={isLoading} className="w-full">
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
              {isLoading ? "Gerando..." : "Gerar Conteúdo"}
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Ou Faça Upload Manual</CardTitle>
            <CardDescription>
              Prefere usar suas próprias mídias? Sem problemas.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center py-10 border-2 border-dashed rounded-lg">
            <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
            <p className="text-gray-600">Arraste e solte seus arquivos aqui</p>
            <p className="text-xs text-gray-500 my-2">ou</p>
            <Button variant="outline">Selecionar Arquivos</Button>
          </CardContent>
        </Card>
      </div>

      {/* Coluna da Direita - Prévia */}
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>2. Prévia do Conteúdo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden mb-4 ${activeTab === 'story' ? 'aspect-[9/16]' : 'aspect-square'}`}>
              {renderPreview()}
            </div>
            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
              <div className="flex gap-4">
                <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> {generatedImages.length > 0 ? '1.2k' : 0}</span>
                <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4" /> {generatedImages.length > 0 ? 89 : 0}</span>
                <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {generatedImages.length > 0 ? '25k' : 0}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled={generatedImages.length === 0}><Download className="w-4 h-4 mr-1" /> Baixar</Button>
                <Button variant="outline" size="sm" disabled={generatedImages.length === 0}><Share2 className="w-4 h-4 mr-1" /> Compartilhar</Button>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>3. Ajustes Finais</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="caption">Legenda</Label>
                <Textarea
                  id="caption"
                  placeholder="Sua legenda gerada por IA aparecerá aqui..."
                  className="min-h-[100px]"
                  value={customCaption}
                  onChange={(e) => setCustomCaption(e.target.value)}
                  disabled={generatedImages.length === 0}
                />
              </div>
              <div>
                <Label htmlFor="hashtags">Hashtags</Label>
                <Input id="hashtags" placeholder="#marketing #ai #socialmedia" disabled={generatedImages.length === 0} />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="schedule" disabled={generatedImages.length === 0} />
                <Label htmlFor="schedule">Agendar publicação</Label>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <ArrowLeft />
            </Button>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-7 h-7 text-purple-600" />
              <h1 className="text-xl font-bold text-gray-900">PostGeniusAI</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4 mr-2" /> Configurações
            </Button>
            <Button onClick={handlePublish} disabled={isLoading || generatedImages.length === 0}>
              Publicar Agora
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Crie Conteúdo com IA</h2>
          <p className="text-gray-600">
            Gere posts, carrosséis e stories incríveis com o poder de Pollinations.AI.
          </p>
        </div>

        <Tabs defaultValue="post" value={activeTab} onValueChange={(v) => setActiveTab(v as ContentType)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto">
            <TabsTrigger value="post"><ImageIcon className="w-4 h-4 mr-2" />Post Único</TabsTrigger>
            <TabsTrigger value="carousel"><LayoutGrid className="w-4 h-4 mr-2" />Carrossel</TabsTrigger>
            <TabsTrigger value="story"><Film className="w-4 h-4 mr-2" />Story</TabsTrigger>
          </TabsList>
          <TabsContent value="post">{renderContentGrid()}</TabsContent>
          <TabsContent value="carousel">{renderContentGrid()}</TabsContent>
          <TabsContent value="story">{renderContentGrid()}</TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default CreatePost;
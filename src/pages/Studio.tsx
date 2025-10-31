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
  MessageCircle,
  Save,
  Clock,
  RefreshCw,
  Instagram,
  AlertCircle,
  CheckCircle,
  XCircle
} from "lucide-react";
import { generateImage, generateText, generateCarouselImages, PollinationsImageOptions, PollinationsTextOptions } from "@/utils/pollinations";

interface GeneratedContent {
  id: number;
  type: "single" | "carousel" | "story";
  title: string;
  description: string;
  images: string[];
  text: string;
  hashtags: string;
  timestamp: string;
  stats: {
    likes: number;
    comments: number;
    reach: number;
  };
}

interface InstagramAccount {
  id: string;
  username: string;
  profile_picture: string;
  followers_count: number;
  following_count: number;
  media_count: number;
  is_connected: boolean;
  last_connected?: string;
}

export const Studio = () => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = React.useState("");
  const [tone, setTone] = React.useState("Profissional");
  const [audience, setAudience] = React.useState("Geral");
  const [visualStyle, setVisualStyle] = React.useState("Fotografia realista");
  const [loading, setLoading] = React.useState(false);
  const [generatedContent, setGeneratedContent] = React.useState<GeneratedContent | null>(null);
  const [activeTab, setActiveTab] = React.useState("single");
  const [instagramConnected, setInstagramConnected] = React.useState(false);
  const [posting, setPosting] = React.useState(false);
  const [scheduleDate, setScheduleDate] = React.useState("");
  const [scheduleTime, setScheduleTime] = React.useState("");

  // Simulação de verificação de conexão do Instagram
  const checkInstagramConnection = () => {
    // Verificar se o usuário tem uma conexão ativa
    const isConnected = localStorage.getItem('instagramConnected') === 'true';
    setInstagramConnected(isConnected);
    return isConnected;
  };

  React.useEffect(() => {
    checkInstagramConnection();
  }, []);

  const toneOptions = ["Profissional", "Casual", "Educativo", "Inspirador"];
  const audienceOptions = ["Geral", "Empreendedores", "Saúde", "Educação", "Lifestyle", "Tecnologia"];
  const visualStyleOptions = ["Fotografia realista", "Flat design", "Ilustração", "Minimalista", "Colorido"];

  const buildImagePrompt = () => {
    let fullPrompt = prompt;
    
    // Adicionar tom da mensagem
    if (tone === "Profissional") {
      fullPrompt += ", professional corporate style";
    } else if (tone === "Casual") {
      fullPrompt += ", casual and relaxed style";
    } else if (tone === "Educativo") {
      fullPrompt += ", educational and informative style";
    } else if (tone === "Inspirador") {
      fullPrompt += ", inspirational and motivational style";
    }
    
    // Adicionar tipo de público
    if (audience === "Empreendedores") {
      fullPrompt += ", business and entrepreneurship focused";
    } else if (audience === "Saúde") {
      fullPrompt += ", health and wellness focused";
    } else if (audience === "Educação") {
      fullPrompt += ", education and learning focused";
    } else if (audience === "Lifestyle") {
      fullPrompt += ", lifestyle and quality of life focused";
    } else if (audience === "Tecnologia") {
      fullPrompt += ", technology and innovation focused";
    }
    
    // Adicionar estilo visual
    if (visualStyle === "Fotografia realista") {
      fullPrompt += ", high quality realistic photography, professional lighting, sharp focus, 8k resolution";
    } else if (visualStyle === "Flat design") {
      fullPrompt += ", flat design, modern and clean, vector art, minimalistic";
    } else if (visualStyle === "Ilustração") {
      fullPrompt += ", creative illustration, artistic style, detailed artwork";
    } else if (visualStyle === "Minimalista") {
      fullPrompt += ", minimalist design, clean and simple, ample white space";
    } else if (visualStyle === "Colorido") {
      fullPrompt += ", vibrant colors, eye-catching, colorful palette";
    }
    
    // Adicionar qualidade e detalhes
    fullPrompt += ", high quality, detailed, professional, photorealistic, sharp focus, best quality, masterpiece";
    
    return fullPrompt;
  };

  const buildTextPrompt = (contentType: string) => {
    let textPrompt = `Create a social media caption in ${tone.toLowerCase()} tone for ${audience.toLowerCase()} audience about: "${prompt}". `;
    
    if (contentType === "single") {
      textPrompt += "Make it engaging and concise, suitable for a single image post. ";
    } else if (contentType === "carousel") {
      textPrompt += "Make it engaging and informative, suitable for a carousel post with multiple images. ";
    } else if (contentType === "story") {
      textPrompt += "Make it short, fun and engaging, suitable for an Instagram story. ";
    }
    
    textPrompt += "Return only the final caption text without any explanations, suggestions or lists.";
    
    return textPrompt;
  };

  const buildHashtagPrompt = () => {
    return `Generate 8-12 relevant and popular hashtags for social media content about: "${prompt}" for ${audience.toLowerCase()} audience. Return only the hashtags separated by spaces, without any explanations or lists.`;
  };

  const generateContent = async () => {
    if (!prompt.trim()) {
      alert("Por favor, preencha o tema do conteúdo antes de gerar.");
      return;
    }
    
    setLoading(true);
    
    try {
      const imagePrompt = buildImagePrompt();
      let images: string[] = [];
      let text = "";
      let hashtags = "";
      
      if (activeTab === "single") {
        // Gerar imagem única
        const imageOptions: PollinationsImageOptions = {
          prompt: imagePrompt,
          width: 1080,
          height: 1080,
          model: "flux"
        };
        const imageUrl = await generateImage(imageOptions);
        images = [imageUrl];
        
        // Gerar texto descritivo
        const textOptions: PollinationsTextOptions = {
          prompt: buildTextPrompt("single"),
          max_tokens: 200,
          temperature: 0.7
        };
        text = await generateText(textOptions);
        
        // Gerar hashtags
        const hashtagOptions: PollinationsTextOptions = {
          prompt: buildHashtagPrompt(),
          max_tokens: 150,
          temperature: 0.7
        };
        hashtags = await generateText(hashtagOptions);
        
      } else if (activeTab === "carousel") {
        // Gerar múltiplas imagens para carrossel
        const imageOptions: PollinationsImageOptions = {
          prompt: imagePrompt,
          width: 1080,
          height: 1080,
          model: "flux"
        };
        images = await generateCarouselImages(imageOptions, 3);
        
        // Gerar texto para o carrossel
        const textOptions: PollinationsTextOptions = {
          prompt: buildTextPrompt("carousel"),
          max_tokens: 250,
          temperature: 0.7
        };
        text = await generateText(textOptions);
        
        // Gerar hashtags
        const hashtagOptions: PollinationsTextOptions = {
          prompt: buildHashtagPrompt(),
          max_tokens: 150,
          temperature: 0.7
        };
        hashtags = await generateText(hashtagOptions);
        
      } else if (activeTab === "story") {
        // Gerar imagens para story
        const imageOptions: PollinationsImageOptions = {
          prompt: imagePrompt,
          width: 1080,
          height: 1920,
          model: "flux"
        };
        images = await generateCarouselImages(imageOptions, 3);
        
        // Gerar texto para story
        const textOptions: PollinationsTextOptions = {
          prompt: buildTextPrompt("story"),
          max_tokens: 150,
          temperature: 0.8
        };
        text = await generateText(textOptions);
        
        // Gerar hashtags
        const hashtagOptions: PollinationsTextOptions = {
          prompt: buildHashtagPrompt(),
          max_tokens: 150,
          temperature: 0.7
        };
        hashtags = await generateText(hashtagOptions);
      }
      
      const newContent: GeneratedContent = {
        id: Date.now(),
        type: activeTab as "single" | "carousel" | "story",
        title: `Conteúdo ${activeTab === "single" ? "Único" : activeTab === "carousel" ? "de Carrossel" : "de Story"}`,
        description: prompt,
        images,
        text,
        hashtags,
        timestamp: new Date().toLocaleString(),
        stats: {
          likes: Math.floor(Math.random() * 1000),
          comments: Math.floor(Math.random() * 100),
          reach: Math.floor(Math.random() * 10000)
        }
      };
      
      setGeneratedContent(newContent);
      
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Erro ao gerar conteúdo. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAgain = () => {
    if (prompt.trim()) {
      generateContent();
    }
  };

  const handleSaveDraft = () => {
    if (!generatedContent) {
      alert('Por favor, gere conteúdo primeiro antes de salvar.');
      return;
    }
    
    // Simulação de salvamento de rascunho
    alert('Rascunho salvo com sucesso!');
  };

  const handlePublishNow = async () => {
    if (!generatedContent) {
      alert('Por favor, gere conteúdo primeiro antes de publicar.');
      return;
    }

    if (!instagramConnected) {
      alert('Você precisa conectar sua conta do Instagram primeiro. Redirecionando para página de conexão...');
      navigate("/instagram-connection");
      return;
    }

    setPosting(true);
    
    try {
      // Simulação do processo de postagem no Instagram
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulando sucesso na postagem
      alert('Post publicado no Instagram com sucesso!');
      localStorage.setItem('instagramConnected', 'true');
      navigate("/");
      
    } catch (error) {
      console.error('Error posting to Instagram:', error);
      alert('Erro ao postar no Instagram. Tente novamente.');
    } finally {
      setPosting(false);
    }
  };

  const handleSchedulePost = async () => {
    if (!generatedContent) {
      alert('Por favor, gere conteúdo primeiro antes de agendar.');
      return;
    }

    if (!instagramConnected) {
      alert('Você precisa conectar sua conta do Instagram primeiro. Redirecionando para página de conexão...');
      navigate("/instagram-connection");
      return;
    }

    if (!scheduleDate || !scheduleTime) {
      alert('Por favor, selecione a data e hora para agendar o post.');
      return;
    }

    const scheduleDateTime = `${scheduleDate}T${scheduleTime}`;
    setPosting(true);
    
    try {
      // Simulação do processo de agendamento
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulando sucesso no agendamento
      alert(`Post agendado para ${new Date(scheduleDateTime).toLocaleString()} com sucesso!`);
      localStorage.setItem('instagramConnected', 'true');
      navigate("/");
      
    } catch (error) {
      console.error('Error scheduling post:', error);
      alert('Erro ao agendar post. Tente novamente.');
    } finally {
      setPosting(false);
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

  const connectInstagram = () => {
    navigate("/instagram-connection");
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
            </div>
          </div>
        </div>
      </header>

      {/* Instagram Connection Banner */}
      {!instagramConnected && (
        <div className="bg-yellow-50 border-b border-yellow-200">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <div>
                  <p className="text-sm font-medium text-yellow-800">
                    Você precisa conectar sua conta do Instagram para postar
                  </p>
                  <p className="text-xs text-yellow-600">
                    Conecte sua conta para acessar todas as funcionalidades de postagem
                  </p>
                </div>
              </div>
              <Button 
                onClick={connectInstagram}
                className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm"
              >
                Conectar Instagram
              </Button>
            </div>
          </div>
        </div>
      )}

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
                    <Label htmlFor="prompt">Tema do Conteúdo</Label>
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

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="tone">Tom da Mensagem</Label>
                      <select
                        id="tone"
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        className="w-full p-2 border rounded-md mt-2"
                      >
                        {toneOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="audience">Tipo de Público</Label>
                      <select
                        id="audience"
                        value={audience}
                        onChange={(e) => setAudience(e.target.value)}
                        className="w-full p-2 border rounded-md mt-2"
                      >
                        {audienceOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="visualStyle">Estilo Visual</Label>
                      <select
                        id="visualStyle"
                        value={visualStyle}
                        onChange={(e) => setVisualStyle(e.target.value)}
                        className="w-full p-2 border rounded-md mt-2"
                      >
                        {visualStyleOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={generateContent} 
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
                        <div className="space-y-4">
                          <div className="grid grid-cols-3 gap-2">
                            {generatedContent.images.map((image, index) => (
                              <div key={index} className="rounded-lg overflow-hidden">
                                <img 
                                  src={image} 
                                  alt={`Slide ${index + 1}`}
                                  className="w-full h-32 object-cover"
                                />
                              </div>
                            ))}
                          </div>
                          <div className="text-center text-sm text-gray-600">
                            Carrossel com {generatedContent.images.length} imagens
                          </div>
                        </div>
                      )}
                      
                      {generatedContent.type === "story" && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-3 gap-2">
                            {generatedContent.images.map((image, index) => (
                              <div key={index} className="rounded-lg overflow-hidden">
                                <img 
                                  src={image} 
                                  alt={`Story ${index + 1}`}
                                  className="w-full h-32 object-cover"
                                />
                              </div>
                            ))}
                          </div>
                          <div className="text-center text-sm text-gray-600">
                            Story com {generatedContent.images.length} imagens
                          </div>
                        </div>
                      )}
                      
                      {/* Generated Text */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-2">Legenda Gerada:</h4>
                        <p className="text-sm text-gray-700 whitespace-pre-wrap">{generatedContent.text}</p>
                      </div>

                      {/* Generated Hashtags */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-2">Hashtags:</h4>
                        <p className="text-sm text-gray-700">{generatedContent.hashtags}</p>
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
                  <CardTitle>Ações do Post</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button 
                      variant="outline" 
                      className="flex items-center gap-2"
                      onClick={handleSaveDraft}
                    >
                      <Save className="w-4 h-4" />
                      Salvar Rascunho
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex items-center gap-2"
                      onClick={handleSchedulePost}
                      disabled={!instagramConnected}
                    >
                      <Clock className="w-4 h-4" />
                      Agendar Post
                    </Button>
                  </div>
                  
                  {/* Schedule Inputs */}
                  {generatedContent && !instagramConnected && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm font-medium text-yellow-800">Conecte seu Instagram para agendar posts</span>
                      </div>
                      <p className="text-xs text-yellow-600">Você precisa conectar sua conta do Instagram primeiro.</p>
                    </div>
                  )}

                  {generatedContent && instagramConnected && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="scheduleDate">Data</Label>
                          <Input
                            id="scheduleDate"
                            type="date"
                            value={scheduleDate}
                            onChange={(e) => setScheduleDate(e.target.value)}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="scheduleTime">Hora</Label>
                          <Input
                            id="scheduleTime"
                            type="time"
                            value={scheduleTime}
                            onChange={(e) => setScheduleTime(e.target.value)}
                            className="mt-2"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Button 
                      className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                      onClick={handlePublishNow}
                      disabled={!instagramConnected}
                    >
                      {posting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Publicando...
                        </>
                      ) : (
                        <>
                          <Instagram className="w-4 h-4" />
                          Postar Agora
                        </>
                      )}
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex items-center gap-2"
                      onClick={handleGenerateAgain}
                      disabled={!generatedContent || !prompt.trim()}
                    >
                      <RefreshCw className="w-4 h-4" />
                      Gerar Novamente
                    </Button>
                  </div>

                  {!instagramConnected && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-600" />
                        <span className="text-sm font-medium text-red-800">Instagram não conectado</span>
                      </div>
                      <p className="text-xs text-red-600 mt-1">Conecte sua conta para postar no Instagram.</p>
                    </div>
                  )}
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
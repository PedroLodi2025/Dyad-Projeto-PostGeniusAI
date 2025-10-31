"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Sparkles, Loader2, Instagram } from "lucide-react";
import { generateImage } from "@/utils/pollinations";
import { postToInstagram } from "@/utils/instagram";
import { showSuccess, showError, showLoading, dismissToast } from "@/utils/toast";

export const CreatePost = () => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = React.useState("");
  const [caption, setCaption] = React.useState("");
  const [imageUrl, setImageUrl] = React.useState<string | null>(null);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [isPosting, setIsPosting] = React.useState(false);

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      showError("Por favor, insira um prompt para gerar a imagem.");
      return;
    }
    setIsGenerating(true);
    setImageUrl(null);
    const loadingToast = showLoading("Gerando sua imagem com IA...");
    try {
      const url = await generateImage({ prompt });
      setImageUrl(url);
      showSuccess("Imagem gerada com sucesso!");
    } catch (error) {
      console.error(error);
      showError("Falha ao gerar a imagem. Tente novamente.");
    } finally {
      dismissToast(loadingToast as string);
      setIsGenerating(false);
    }
  };

  const handlePostToInstagram = async () => {
    if (!imageUrl) {
      showError("Gere uma imagem antes de publicar.");
      return;
    }
    if (!caption.trim()) {
      showError("Escreva uma legenda para o seu post.");
      return;
    }
    setIsPosting(true);
    const loadingToast = showLoading("Publicando no Instagram...");
    try {
      const result = await postToInstagram(imageUrl, caption);
      if (result.success) {
        showSuccess("Post publicado com sucesso no Instagram!");
        navigate("/");
      } else {
        throw new Error(result.message || "Ocorreu um erro desconhecido.");
      }
    } catch (error: any) {
      console.error(error);
      showError(`Falha ao publicar: ${error.message}`);
    } finally {
      dismissToast(loadingToast as string);
      setIsPosting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Estúdio Criativo</h1>
              <p className="text-gray-600">Crie posts incríveis com a ajuda da nossa IA.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                1. Gere sua Imagem
              </CardTitle>
              <CardDescription>
                Descreva a imagem que você quer criar. Seja criativo!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="prompt">Prompt da IA</Label>
                <Textarea
                  id="prompt"
                  placeholder="Ex: Um astronauta surfando em uma onda cósmica, arte digital."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[100px]"
                  disabled={isGenerating}
                />
              </div>
              <Button onClick={handleGenerateImage} disabled={isGenerating} className="w-full">
                {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                {isGenerating ? "Gerando..." : "Gerar Imagem"}
              </Button>
            </CardContent>
          </Card>

          <Card className={!imageUrl && !isGenerating ? "opacity-50" : ""}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Instagram className="w-5 h-5 text-pink-600" />
                2. Publique no Instagram
              </CardTitle>
              <CardDescription>
                Revise a imagem gerada e escreva uma legenda.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                {isGenerating && <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />}
                {!isGenerating && imageUrl && (
                  <img src={imageUrl} alt="Imagem gerada por IA" className="w-full h-full object-cover" />
                )}
                {!isGenerating && !imageUrl && (
                  <p className="text-sm text-gray-500">A imagem aparecerá aqui</p>
                )}
              </div>
              <div>
                <Label htmlFor="caption">Legenda</Label>
                <Textarea
                  id="caption"
                  placeholder="Escreva sua legenda aqui..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="min-h-[80px]"
                  disabled={!imageUrl || isPosting}
                />
              </div>
              <Button onClick={handlePostToInstagram} disabled={!imageUrl || isPosting} className="w-full">
                {isPosting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Instagram className="w-4 h-4 mr-2" />}
                {isPosting ? "Publicando..." : "Publicar no Instagram"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
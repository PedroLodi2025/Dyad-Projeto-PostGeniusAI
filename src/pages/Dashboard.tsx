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
import { Image, Sparkles, Download, Share2, Heart, MessageCircle, Eye } from "lucide-react";

export const Dashboard = () => {
  const [prompt, setPrompt] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [generatedPosts, setGeneratedPosts] = React.useState<any[]>([]);
  const navigate = useNavigate();

  const generatePost = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    
    // Simulação de geração de post por IA
    setTimeout(() => {
      const newPost = {
        id: Date.now(),
        type: Math.random() > 0.5 ? "image" : "text",
        content: prompt,
        imageUrl: `https://picsum.photos/400/400?random=${Date.now()}`,
        likes: Math.floor(Math.random() * 100),
        comments: Math.floor(Math.random() * 20),
        views: Math.floor(Math.random() * 500),
        timestamp: new Date().toLocaleString(),
      };
      
      setGeneratedPosts([newPost, ...generatedPosts]);
      setLoading(false);
      setPrompt("");
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      generatePost();
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Gerador de Posts Instagram</h1>
          <p className="text-gray-600">Crie conteúdo incrível com inteligência artificial</p>
        </div>
        <Button variant="outline" onClick={() => navigate("/login")}>
          Sair
        </Button>
      </div>

      <Tabs defaultValue="generate" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="generate">Gerar Post</TabsTrigger>
          <TabsTrigger value="gallery">Galeria</TabsTrigger>
          <TabsTrigger value="analytics">Análise</TabsTrigger>
        </TabsList>

        <TabsContent value="generate" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Gerar Novo Post
              </CardTitle>
              <CardDescription>
                Descreva o tipo de post que você quer criar e a IA irá gerar para você
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="prompt">Descrição do Post</Label>
                <Textarea
                  id="prompt"
                  placeholder="Ex: Uma foto de praia ensolarada com pessoas se divertindo, estilo tropical e vibrante..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="min-h-[100px] mt-2"
                />
              </div>
              <Button 
                onClick={generatePost} 
                disabled={loading || !prompt.trim()}
                className="w-full"
              >
                {loading ? "Gerando..." : "Gerar Post com IA"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gallery" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {generatedPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden">
                <div className="relative">
                  {post.type === "image" ? (
                    <img 
                      src={post.imageUrl} 
                      alt="Generated post" 
                      className="w-full h-64 object-cover"
                    />
                  ) : (
                    <div className="w-full h-64 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center p-4">
                      <p className="text-center text-gray-700">{post.content}</p>
                    </div>
                  )}
                  <div className="absolute top-2 right-2">
                    <Badge variant={post.type === "image" ? "default" : "secondary"}>
                      {post.type === "image" ? "Imagem" : "Texto"}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span>{post.timestamp}</span>
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {post.comments}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {post.views}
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
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {generatedPosts.length === 0 && (
            <Card>
              <CardContent className="text-center py-8">
                <Image className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">Nenhum post gerado ainda</p>
                <p className="text-sm text-gray-500">Vá para a aba "Gerar Post" para começar</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Posts Gerados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{generatedPosts.length}</div>
                <p className="text-xs text-muted-foreground">Total de posts criados</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Engajamento Total</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {generatedPosts.reduce((sum, post) => sum + post.likes + post.comments, 0)}
                </div>
                <p className="text-xs text-muted-foreground">Likes + Comments</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Visualizações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {generatedPosts.reduce((sum, post) => sum + post.views, 0)}
                </div>
                <p className="text-xs text-muted-foreground">Total de visualizações</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Dashboard;
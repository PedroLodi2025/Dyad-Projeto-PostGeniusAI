"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Plus, Trash2 } from "lucide-react";

interface ScheduledPost {
  id: number;
  title: string;
  content: string;
  date: string;
  time: string;
  platform: string;
}

export const Schedule = () => {
  const [posts, setPosts] = React.useState<ScheduledPost[]>([
    {
      id: 1,
      title: "Post de produto",
      content: "Lançamento do novo produto X com 20% de desconto",
      date: "2024-01-15",
      time: "09:00",
      platform: "Instagram"
    },
    {
      id: 2,
      title: "Conteúdo educativo",
      content: "5 dicas de marketing digital para iniciantes",
      date: "2024-01-16",
      time: "14:00",
      platform: "Instagram"
    }
  ]);

  const [newPost, setNewPost] = React.useState({
    title: "",
    content: "",
    date: "",
    time: "",
    platform: "Instagram"
  });

  const navigate = useNavigate();

  const handleAddPost = () => {
    if (newPost.title && newPost.content && newPost.date && newPost.time) {
      setPosts([...posts, { ...newPost, id: Date.now() }]);
      setNewPost({ title: "", content: "", date: "", time: "", platform: "Instagram" });
    }
  };

  const handleDeletePost = (id: number) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Agendar Posts</h1>
          <p className="text-gray-600">Planeje sua estratégia de conteúdo com antecedência</p>
        </div>
        <Button onClick={() => navigate("/")}>
          Voltar
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Novo Agendamento
              </CardTitle>
              <CardDescription>
                Agende seu post para ser publicado automaticamente
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Título do Post</Label>
                <Input
                  id="title"
                  placeholder="Ex: Promoção de Natal"
                  value={newPost.title}
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="content">Conteúdo</Label>
                <Textarea
                  id="content"
                  placeholder="Digite o texto do seu post..."
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  className="min-h-[80px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Data</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newPost.date}
                    onChange={(e) => setNewPost({...newPost, date: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="time">Hora</Label>
                  <Input
                    id="time"
                    type="time"
                    value={newPost.time}
                    onChange={(e) => setNewPost({...newPost, time: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="platform">Plataforma</Label>
                <select
                  id="platform"
                  className="w-full p-2 border rounded-md"
                  value={newPost.platform}
                  onChange={(e) => setNewPost({...newPost, platform: e.target.value})}
                >
                  <option value="Instagram">Instagram</option>
                  <option value="Facebook">Facebook</option>
                  <option value="Twitter">Twitter</option>
                </select>
              </div>
              <Button onClick={handleAddPost} className="w-full">
                Agendar Post
              </Button>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Posts Agendados
              </CardTitle>
              <CardDescription>
                {posts.length} post{posts.length !== 1 ? 's' : ''} agendado{posts.length !== 1 ? 's' : ''}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {posts.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Nenhum post agendado</p>
                </div>
              ) : (
                posts.map((post) => (
                  <div key={post.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">{post.title}</h4>
                        <p className="text-sm text-gray-600">{post.content}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeletePost(post.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.time}
                      </div>
                      <Badge variant="outline">{post.platform}</Badge>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
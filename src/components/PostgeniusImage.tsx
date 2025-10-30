"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Share2, Eye, Heart, MessageCircle } from "lucide-react";

interface PostgeniusImageProps {
  imageUrl: string;
  title: string;
  description: string;
  likes: number;
  comments: number;
  views: number;
  timestamp: string;
  type: "image" | "text";
  onDownload?: () => void;
  onShare?: () => void;
}

export const PostgeniusImage = ({
  imageUrl,
  title,
  description,
  likes,
  comments,
  views,
  timestamp,
  type,
  onDownload,
  onShare
}: PostgeniusImageProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-64 object-cover"
        />
        <div className="absolute top-2 right-2">
          <Badge variant={type === "image" ? "default" : "secondary"}>
            {type === "image" ? "Imagem" : "Texto"}
          </Badge>
        </div>
      </div>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>{timestamp}</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              {likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              {comments}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {views}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1"
            onClick={onDownload}
          >
            <Download className="w-4 h-4 mr-1" />
            Baixar
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1"
            onClick={onShare}
          >
            <Share2 className="w-4 h-4 mr-1" />
            Compartilhar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
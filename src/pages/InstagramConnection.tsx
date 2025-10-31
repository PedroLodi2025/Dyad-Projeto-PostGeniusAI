"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Instagram, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  Loader2,
  Smartphone,
  Globe,
  Share2,
  Heart,
  MessageCircle,
  Eye,
  TrendingUp,
  Users,
  Calendar,
  Clock,
  AlertCircle
} from "lucide-react";

const INSTAGRAM_CLIENT_ID = "SEU_CLIENT_ID_AQUI";
const INSTAGRAM_REDIRECT_URI = "http://localhost:8080/instagram-connection";
const INSTAGRAM_SCOPE = "user_profile,user_media";

const getInstagramAuthUrl = () => {
  const authUrl = `https://api.instagram.com/oauth/authorize?client_id=${INSTAGRAM_CLIENT_ID}&redirect_uri=${INSTAGRAM_REDIRECT_URI}&scope=${INSTAGRAM_SCOPE}&response_type=code`;
  return authUrl;
};

export const InstagramConnection = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [connecting, setConnecting] = React.useState(false);
  const [account, setAccount] = React.useState(null);
  const [error, setError] = React.useState(null);
  const [code, setCode] = React.useState(null);

  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const authCode = urlParams.get('code');
    if (authCode) {
      setCode(authCode);
      handleInstagramConnection(authCode);
    }
  }, []);

  const handleInstagramConnection = async (authCode) => {
    setConnecting(true);
    setError(null);
    
    try {
      // Troca o código de autorização por um token de acesso
      const response = await fetch(`https://api.instagram.com/oauth/access_token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          client_id: INSTAGRAM_CLIENT_ID,
          client_secret: 'SEU_CLIENT_SECRET_AQUI',
          grant_type: 'authorization_code',
          redirect_uri: INSTAGRAM_REDIRECT_URI,
          code: authCode
        })
      });

      const data = await response.json();
      
      if (data.access_token) {
        // Salva o token de acesso
        localStorage.setItem('instagramAccessToken', data.access_token);
        
        // Obtém informações do usuário
        const userInfoResponse = await fetch(`https://graph.instagram.com/me?fields=id,username,profile_picture&access_token=${data.access_token}`);
        const userInfo = await userInfoResponse.json();
        
        setAccount(userInfo);
        localStorage.setItem('instagramConnected', 'true');
        navigate("/");
      }
    } catch (err) {
      setError("Falha ao conectar com o Instagram. Verifique suas credenciais e tente novamente.");
    } finally {
      setConnecting(false);
    }
  };

  const connectInstagram = () => {
    window.location.href = getInstagramAuthUrl();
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
                <Instagram className="w-6 h-6 text-pink-600" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Conectar Instagram
                </h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Connection Status */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Instagram className="w-5 h-5 text-pink-600" />
                Status da Conexão
              </CardTitle>
              <CardDescription>
                Verifique o status da sua conexão com o Instagram
              </CardDescription>
            </CardHeader>
            <CardContent>
              {account ? (
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">Conectado</p>
                      <p className="text-sm text-green-700">@{account.username}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <XCircle className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="font-medium text-red-900">Não Conectado</p>
                      <p className="text-sm text-red-700">Você precisa conectar sua conta do Instagram para usar todas as funcionalidades</p>
                    </div>
                  </div>
                  <Button 
                    onClick={connectInstagram}
                    disabled={connecting}
                    className="bg-pink-600 hover:bg-pink-700 text-white"
                  >
                    {connecting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Conectando...
                      </>
                    ) : (
                      "Conectar Instagram"
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Error Message */}
          {error && (
            <Card className="mb-8 border-red-200 bg-red-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">{error}</span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default InstagramConnection;
"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle, XCircle } from "lucide-react";

export const InstagramConfig = () => {
  const navigate = useNavigate();
  const [clientId, setClientId] = React.useState("");
  const [clientSecret, setClientSecret] = React.useState("");
  const [redirectUri, setRedirectUri] = React.useState("http://localhost:8080/instagram-connection");
  const [accessToken, setAccessToken] = React.useState("");
  const [error, setError] = React.useState(null);
  const [success, setSuccess] = React.useState(null);

  const handleSaveConfig = () => {
    if (!clientId || !clientSecret || !redirectUri || !accessToken) {
      setError("Por favor, preencha todos os campos.");
      return;
    }

    // Salva as configurações no localStorage
    localStorage.setItem('instagramClientId', clientId);
    localStorage.setItem('instagramClientSecret', clientSecret);
    localStorage.setItem('instagramRedirectUri', redirectUri);
    localStorage.setItem('instagramAccessToken', accessToken);

    setSuccess("Configurações salvas com sucesso!");
    setError(null);

    // Redireciona para a página de conexão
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
                <XCircle className="w-4 h-4" />
                Voltar
              </Button>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Configuração do Instagram
                </h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Configuração do Instagram</CardTitle>
              <CardDescription>
                Preencha os campos abaixo para configurar a conexão com o Instagram.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="clientId">Client ID</Label>
                  <Input
                    id="clientId"
                    value={clientId}
                    onChange={(e) => setClientId(e.target.value)}
                    placeholder="Seu Client ID do Instagram"
                  />
                </div>
                <div>
                  <Label htmlFor="clientSecret">Client Secret</Label>
                  <Input
                    id="clientSecret"
                    value={clientSecret}
                    onChange={(e) => setClientSecret(e.target.value)}
                    placeholder="Seu Client Secret do Instagram"
                  />
                </div>
                <div>
                  <Label htmlFor="redirectUri">Redirect URI</Label>
                  <Input
                    id="redirectUri"
                    value={redirectUri}
                    onChange={(e) => setRedirectUri(e.target.value)}
                    placeholder="http://localhost:8080/instagram-connection"
                    disabled
                  />
                </div>
                <div>
                  <Label htmlFor="accessToken">Access Token</Label>
                  <Input
                    id="accessToken"
                    value={accessToken}
                    onChange={(e) => setAccessToken(e.target.value)}
                    placeholder="Seu Access Token do Instagram"
                  />
                </div>
                <Button onClick={handleSaveConfig} className="w-full">
                  Salvar Configurações
                </Button>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-4 flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">{error}</span>
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="mt-4 flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">{success}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default InstagramConfig;
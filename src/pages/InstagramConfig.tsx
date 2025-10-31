"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle, ArrowLeft, Info, AlertTriangle } from "lucide-react";

export const InstagramConfig = () => {
  const navigate = useNavigate();
  const [accessToken, setAccessToken] = React.useState("");
  const [instagramId, setInstagramId] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  React.useEffect(() => {
    const storedToken = localStorage.getItem('instagramAccessToken');
    const storedId = localStorage.getItem('instagramBusinessId');
    if (storedToken) setAccessToken(storedToken);
    if (storedId) setInstagramId(storedId);
  }, []);

  const handleSaveConfig = () => {
    if (!accessToken.trim() || !instagramId.trim()) {
      setError("Por favor, preencha todos os campos.");
      setSuccess(null);
      return;
    }

    localStorage.setItem('instagramAccessToken', accessToken);
    localStorage.setItem('instagramBusinessId', instagramId);

    setSuccess("Configurações salvas com sucesso! Você pode tentar conectar novamente.");
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate("/instagram-connection")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para Conexão
            </Button>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Configuração do Instagram
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Credenciais da API</CardTitle>
              <CardDescription>
                Insira suas credenciais da API Graph do Instagram.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Warning about placeholder ID */}
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      <strong>Atenção:</strong> Não use o ID de exemplo `17841234567890123`. Você deve usar o ID real da sua conta empresarial do Instagram.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="accessToken">Page Access Token</Label>
                <Input
                  id="accessToken"
                  type="password"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  placeholder="Cole seu Page Access Token aqui"
                />
              </div>
              <div>
                <Label htmlFor="instagramId">Instagram Business Account ID</Label>
                <Input
                  id="instagramId"
                  value={instagramId}
                  onChange={(e) => setInstagramId(e.target.value)}
                  placeholder="Cole seu ID de conta empresarial aqui"
                />
              </div>
              <Button onClick={handleSaveConfig} className="w-full">
                Salvar Configurações
              </Button>

              {error && (
                <div className="mt-4 flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">{error}</span>
                </div>
              )}

              {success && (
                <div className="mt-4 flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">{success}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                Como encontrar suas credenciais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-blue-800">
              <p>Para conectar sua conta, você precisará de duas informações da sua conta de desenvolvedor do Facebook:</p>
              
              <div>
                <h4 className="font-bold">1. Page Access Token:</h4>
                <p>Este é um token de longa duração que nos permite postar em seu nome. Você pode gerá-lo no <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Graph API Explorer</a>.</p>
                <ul className="list-disc list-inside pl-4 mt-1">
                  <li>Selecione seu Aplicativo e a Página do Facebook correta.</li>
                  <li>Adicione as permissões: `instagram_basic`, `instagram_content_publish`, `pages_show_list`.</li>
                  <li>Gere o token e estenda sua validade.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold">2. Instagram Business Account ID:</h4>
                <p>Este é o identificador único da sua conta do Instagram.</p>
                 <ul className="list-disc list-inside pl-4 mt-1">
                  <li>Acesse o <a href="https://business.facebook.com/settings" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Gerenciador de Negócios</a>.</li>
                  <li>Vá para "Contas" &rarr; "Contas do Instagram".</li>
                  <li>Selecione sua conta e o ID estará visível logo abaixo do nome.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default InstagramConfig;
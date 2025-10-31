export interface PerplexityMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface PerplexityOptions {
  model?: string;
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}

export interface PerplexityResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

const API_BASE_URL = "https://api.perplexity.ai";

class PerplexityAPI {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async chatCompletion(
    messages: PerplexityMessage[],
    options: PerplexityOptions = {}
  ): Promise<PerplexityResponse> {
    const {
      model = "llama-3.1-sonar-large-128k-online",
      temperature = 0.7,
      max_tokens = 1000,
      top_p = 0.9,
      frequency_penalty = 0,
      presence_penalty = 0,
    } = options;

    try {
      const response = await fetch(`${API_BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages,
          temperature,
          max_tokens,
          top_p,
          frequency_penalty,
          presence_penalty,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Perplexity API Error: ${errorData.error?.message || response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Perplexity API Error:", error);
      throw error;
    }
  }

  async generateText(prompt: string, context: string = ""): Promise<string> {
    const systemPrompt = context || 
      `Você é um assistente de marketing de redes sociais especializado em criar conteúdo engajador para Instagram, Facebook, LinkedIn e outras plataformas. 
      Crie textos curtos, impactantes e otimizados para cada tipo de postagem.`;

    const messages: PerplexityMessage[] = [
      {
        role: "system",
        content: systemPrompt
      },
      {
        role: "user", 
        content: prompt
      }
    ];

    try {
      const response = await this.chatCompletion(messages, {
        max_tokens: 500,
        temperature: 0.8
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
      console.error("Error generating text with Perplexity:", error);
      throw error;
    }
  }

  async generateHashtags(topic: string, platform: string = "instagram"): Promise<string> {
    const prompt = `Gere 15 hashtags relevantes e populares para o tema "${topic}" na plataforma ${platform}. 
    Inclua hashtags de nicho, de alcance geral e de tendência. 
    Formato: Hashtag1, Hashtag2, Hashtag3...`;

    try {
      const hashtags = await this.generateText(prompt);
      return hashtags;
    } catch (error) {
      console.error("Error generating hashtags with Perplexity:", error);
      throw error;
    }
  }

  async generateCaption(
    topic: string, 
    tone: string, 
    audience: string, 
    platform: string = "instagram"
  ): Promise<string> {
    const prompt = `Crie uma legenda ${tone} para o público ${audience} sobre o tema "${topic}" para ${platform}. 
    A legenda deve ser curta, engajadora e incluir emojis apropriados. 
    Máximo de 150 caracteres.`;

    try {
      const caption = await this.generateText(prompt);
      return caption;
    } catch (error) {
      console.error("Error generating caption with Perplexity:", error);
      throw error;
    }
  }

  async generateContentIdea(
    topic: string,
    contentType: "single" | "carousel" | "story",
    tone: string,
    audience: string
  ): Promise<{
    title: string;
    description: string;
    hashtags: string;
    caption: string;
  }> {
    const prompt = `Para o tema "${topic}", crie um conteúdo do tipo ${contentType} com tom ${tone} para o público ${audience}.
    Retorne em formato JSON com:
    - title: Título criativo
    - description: Descrição detalhada do conteúdo
    - hashtags: 15 hashtags relevantes
    - caption: Legenga curta e engajadora (máximo 150 caracteres)`;

    try {
      const messages: PerplexityMessage[] = [
        {
          role: "system",
          content: `Você é um especialista em criação de conteúdo para redes sociais. 
          Responda sempre em formato JSON válido.`
        },
        {
          role: "user",
          content: prompt
        }
      ];

      const response = await this.chatCompletion(messages, {
        max_tokens: 800,
        temperature: 0.7
      });

      const content = JSON.parse(response.choices[0].message.content);
      return {
        title: content.title || "Conteúdo Criado",
        description: content.description || "",
        hashtags: content.hashtags || "",
        caption: content.caption || ""
      };
    } catch (error) {
      console.error("Error generating content idea with Perplexity:", error);
      throw error;
    }
  }
}

// Singleton instance
let perplexityInstance: PerplexityAPI | null = null;

export const getPerplexityClient = (): PerplexityAPI => {
  if (!perplexityInstance) {
    const apiKey = import.meta.env.VITE_PERPLEXITY_API_KEY;
    if (!apiKey) {
      throw new Error("Perplexity API key not found. Please set VITE_PERPLEXITY_API_KEY in your environment variables.");
    }
    perplexityInstance = new PerplexityAPI(apiKey);
  }
  return perplexityInstance;
};

// Export utility functions for direct use
export const generateTextWithPerplexity = async (prompt: string): Promise<string> => {
  const client = getPerplexityClient();
  return await client.generateText(prompt);
};

export const generateHashtagsWithPerplexity = async (topic: string): Promise<string> => {
  const client = getPerplexityClient();
  return await client.generateHashtags(topic);
};

export const generateCaptionWithPerplexity = async (
  topic: string,
  tone: string,
  audience: string
): Promise<string> => {
  const client = getPerplexityClient();
  return await client.generateCaption(topic, tone, audience);
};

export const generateContentIdeaWithPerplexity = async (
  topic: string,
  contentType: "single" | "carousel" | "story",
  tone: string,
  audience: string
): Promise<{
  title: string;
  description: string;
  hashtags: string;
  caption: string;
}> => {
  const client = getPerplexityClient();
  return await client.generateContentIdea(topic, contentType, tone, audience);
};
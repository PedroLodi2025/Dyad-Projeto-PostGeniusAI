export interface PollinationsImageOptions {
  prompt: string;
  width?: number;
  height?: number;
  seed?: number;
  model?: string;
}

export interface PollinationsTextOptions {
  prompt: string;
  max_tokens?: number;
  temperature?: number;
}

export const generateImage = async (options: PollinationsImageOptions): Promise<string> => {
  const {
    prompt,
    width = 1024,
    height = 1024,
    seed,
    model = "flux"
  } = options;

  const params = new URLSearchParams({
    prompt,
    width: width.toString(),
    height: height.toString(),
    model
  });

  if (seed) {
    params.append('seed', seed.toString());
  }

  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params.toString()}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to generate image: ${response.statusText}`);
    }
    return url; // Retorna a URL da imagem gerada
  } catch (error) {
    console.error('Error generating image:', error);
    throw error;
  }
};

export const generateText = async (options: PollinationsTextOptions): Promise<string> => {
  const {
    prompt,
    max_tokens = 500,
    temperature = 0.7
  } = options;

  const url = `https://text.pollinations.ai/prompt/${encodeURIComponent(prompt)}?max_tokens=${max_tokens}&temperature=${temperature}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to generate text: ${response.statusText}`);
    }
    const text = await response.text();
    return text;
  } catch (error) {
    console.error('Error generating text:', error);
    throw error;
  }
};

export const generateCarouselImages = async (options: PollinationsImageOptions, count: number = 3): Promise<string[]> => {
  const urls: string[] = [];
  
  for (let i = 0; i < count; i++) {
    try {
      const seed = Math.floor(Math.random() * 1000000); // Seed diferente para cada imagem
      const imageOptions = { ...options, seed };
      const imageUrl = await generateImage(imageOptions);
      urls.push(imageUrl);
    } catch (error) {
      console.error(`Error generating carousel image ${i + 1}:`, error);
    }
  }
  
  return urls;
};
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
    model = "sdxl" // Upgraded model for higher quality
  } = options;

  // Enhance prompt for better visual results
  const enhancedPrompt = `${prompt}, 4k, photorealistic, high quality, professional photography`;

  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(enhancedPrompt)}?width=${width}&height=${height}&model=${model}${seed ? `&seed=${seed}` : ''}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to generate image: ${response.statusText}`);
    }
    return url; // Returns the URL of the generated image
  } catch (error) {
    console.error('Error generating image:', error);
    throw error;
  }
};

export const generateText = async (options: PollinationsTextOptions): Promise<string> => {
  const {
    prompt: topic, // The user's topic
    max_tokens = 500,
    temperature = 0.7
  } = options;

  // Create a more directive prompt for a ready-to-publish caption
  const finalPrompt = `Crie uma legenda cativante e pronta para publicar no Instagram sobre "${topic}". A legenda deve ser um parágrafo único e coeso, sem usar listas, marcadores ou oferecer múltiplas opções. No final, inclua de 3 a 5 hashtags relevantes.`;

  const url = `https://text.pollinations.ai/prompt/${encodeURIComponent(finalPrompt)}?max_tokens=${max_tokens}&temperature=${temperature}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to generate text: ${response.statusText}`);
    }
    const text = await response.text();
    // Clean up the response to ensure it's ready to use
    return text.replace(/^"|"$/g, '').trim();
  } catch (error) {
    console.error('Error generating text:', error);
    throw error;
  }
};

export const generateCarouselImages = async (options: PollinationsImageOptions, count: number = 3): Promise<string[]> => {
  const urls: string[] = [];
  
  for (let i = 0; i < count; i++) {
    try {
      const seed = Math.floor(Math.random() * 1000000); // Different seed for each image
      const imageOptions = { ...options, seed };
      const imageUrl = await generateImage(imageOptions);
      urls.push(imageUrl);
    } catch (error) {
      console.error(`Error generating carousel image ${i + 1}:`, error);
    }
  }
  
  return urls;
};
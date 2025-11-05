// Instagram App configuration from environment variables
export const INSTAGRAM_APP_CONFIG = {
  appId: import.meta.env.VITE_INSTAGRAM_APP_ID,
  accessToken: import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN,
  businessId: import.meta.env.VITE_INSTAGRAM_BUSINESS_ID,
};

// Instagram Graph API endpoints
const API_VERSION = "v19.0";
export const INSTAGRAM_ENDPOINTS = {
  baseUrl: `https://graph.facebook.com/${API_VERSION}`
};

// Function to get credentials from environment variables
export const getInstagramCredentials = () => {
  const { accessToken, businessId } = INSTAGRAM_APP_CONFIG;

  if (!accessToken || !businessId) {
    throw new Error("Credenciais do Instagram não configuradas no ambiente. Verifique o arquivo .env");
  }

  return { accessToken, businessId };
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json();
    console.error("Instagram API Error:", errorData);
    throw new Error(errorData.error?.message || `Instagram API error: ${response.status}`);
  }
  return response.json();
};

// Function to get user profile
export const getInstagramProfile = async () => {
  const { accessToken, businessId } = getInstagramCredentials();
  
  const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${businessId}?fields=id,username,media_count,followers_count&access_token=${accessToken}`;
  const response = await fetch(url);
  return await handleResponse(response);
};

// Function to get user media
export const getInstagramMedia = async (limit = 10) => {
  const { accessToken, businessId } = getInstagramCredentials();

  const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${businessId}/media?fields=id,caption,media_type,media_url,permalink,timestamp,like_count,comments_count&limit=${limit}&access_token=${accessToken}`;
  const response = await fetch(url);
  const data = await handleResponse(response);
  return data.data;
};

// Function to create media container for a single image
export const createMediaContainer = async (mediaUrl: string, caption: string) => {
  const { accessToken, businessId } = getInstagramCredentials();

  const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${businessId}/media`;
  const params = new URLSearchParams({
    image_url: mediaUrl,
    caption: caption,
    access_token: accessToken
  });
  
  const response = await fetch(`${url}?${params.toString()}`, { method: 'POST' });
  const data = await handleResponse(response);
  return data.id; // This is creation_id
};

// Function to publish media
export const publishMedia = async (creationId: string) => {
  const { accessToken, businessId } = getInstagramCredentials();

  const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${businessId}/media_publish`;
  const params = new URLSearchParams({
    creation_id: creationId,
    access_token: accessToken
  });
  
  const response = await fetch(`${url}?${params.toString()}`, { method: 'POST' });
  const data = await handleResponse(response);
  return data.id; // This is final media ID
};

// Function to post directly to Instagram
export const postToInstagram = async (mediaUrl: string, caption: string) => {
  try {
    const creationId = await createMediaContainer(mediaUrl, caption);
    if (!creationId) {
      throw new Error("Failed to create media container.");
    }
    
    let isPublished = false;
    let attempts = 0;
    const maxAttempts = 10;
    const delay = 3000;

    while (!isPublished && attempts < maxAttempts) {
      attempts++;
      await new Promise(resolve => setTimeout(resolve, delay));
      
      const { accessToken } = getInstagramCredentials();
      const statusUrl = `${INSTAGRAM_ENDPOINTS.baseUrl}/${creationId}?fields=status_code&access_token=${accessToken}`;
      const statusResponse = await fetch(statusUrl);
      const statusData = await handleResponse(statusResponse);

      if (statusData.status_code === 'FINISHED') {
        const mediaId = await publishMedia(creationId);
        isPublished = true;
        return {
          success: true,
          mediaId: mediaId,
          message: "Post publicado com sucesso no Instagram!"
        };
      } else if (statusData.status_code === 'ERROR') {
        throw new Error("Media container processing failed.");
      }
    }

    if (!isPublished) {
      throw new Error("Media processing timed out.");
    }
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message,
      message: `Falha ao publicar no Instagram: ${(error as Error).message}`
    };
  }
  return {
    success: false,
    error: 'Unknown error',
    message: 'An unknown error occurred while publishing to Instagram.'
  };
};

// Function to test connection
export const testInstagramConnection = async () => {
  try {
    const profile = await getInstagramProfile();
    return {
      success: true,
      profile,
      message: "Conexão com Instagram estabelecida com sucesso!"
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message,
      message: `Falha na conexão: ${(error as Error).message}`
    };
  }
};
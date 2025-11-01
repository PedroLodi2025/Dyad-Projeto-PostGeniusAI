// Instagram App configuration
export const INSTAGRAM_APP_CONFIG = {
  appId: "1562002425227231",
  appSecret: "aa25d0af83007d89c332ff34600e00d5",
};

// Instagram Graph API endpoints
const API_VERSION = "v19.0";
export const INSTAGRAM_ENDPOINTS = {
  baseUrl: `https://graph.facebook.com/${API_VERSION}`
};

// Function to get credentials from localStorage
export const getInstagramCredentials = () => {
  const accessToken = localStorage.getItem('instagramAccessToken');
  const instagramId = localStorage.getItem('instagramBusinessId');

  if (!accessToken || !instagramId) {
    throw new Error("Credenciais do Instagram não configuradas. Por favor, vá para a página de configuração.");
  }

  return { accessToken, instagramId };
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

// Internal helper to get the correct Instagram Business Account ID from a Page ID
const getInstagramBusinessAccountId = async (accessToken: string, pageId: string): Promise<string> => {
  const pageInfoUrl = `${INSTAGRAM_ENDPOINTS.baseUrl}/${pageId}?fields=instagram_business_account&access_token=${accessToken}`;
  const pageInfoResponse = await fetch(pageInfoUrl);
  const pageInfoData = await handleResponse(pageInfoResponse);

  if (!pageInfoData.instagram_business_account || !pageInfoData.instagram_business_account.id) {
    throw new Error("Esta página do Facebook não está conectada a uma conta empresarial do Instagram. Verifique as configurações no Gerenciador de Negócios do Facebook.");
  }

  return pageInfoData.instagram_business_account.id;
};


// Function to get user profile
export const getInstagramProfile = async () => {
  const { accessToken, instagramId: pageId } = getInstagramCredentials();
  const instagramBusinessAccountId = await getInstagramBusinessAccountId(accessToken, pageId);
  
  const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${instagramBusinessAccountId}?fields=id,username,media_count&access_token=${accessToken}`;
  const response = await fetch(url);
  return await handleResponse(response);
};

// Function to get user media
export const getInstagramMedia = async (limit = 10) => {
  const { accessToken, instagramId: pageId } = getInstagramCredentials();
  const instagramBusinessAccountId = await getInstagramBusinessAccountId(accessToken, pageId);

  const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${instagramBusinessAccountId}/media?fields=id,caption,media_type,media_url,permalink,timestamp&limit=${limit}&access_token=${accessToken}`;
  const response = await fetch(url);
  const data = await handleResponse(response);
  return data.data;
};

// Function to create media container for a single image
export const createMediaContainer = async (mediaUrl: string, caption: string) => {
  const { accessToken, instagramId: pageId } = getInstagramCredentials();
  const instagramBusinessAccountId = await getInstagramBusinessAccountId(accessToken, pageId);

  const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${instagramBusinessAccountId}/media`;
  const params = new URLSearchParams({
    image_url: mediaUrl,
    caption: caption,
    access_token: accessToken
  });
  
  const response = await fetch(`${url}?${params.toString()}`, { method: 'POST' });
  const data = await handleResponse(response);
  return data.id; // This is the creation_id
};

// Function to publish media
export const publishMedia = async (creationId: string) => {
  const { accessToken, instagramId: pageId } = getInstagramCredentials();
  const instagramBusinessAccountId = await getInstagramBusinessAccountId(accessToken, pageId);

  const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${instagramBusinessAccountId}/media_publish`;
  const params = new URLSearchParams({
    creation_id: creationId,
    access_token: accessToken
  });
  
  const response = await fetch(`${url}?${params.toString()}`, { method: 'POST' });
  const data = await handleResponse(response);
  return data.id; // This is the final media ID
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
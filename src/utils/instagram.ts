// Instagram API configuration
export const INSTAGRAM_CONFIG = {
  appId: "1562002425227231",
  appSecret: "aa25d0af83007d89c332ff34600e00d5",
  // This is the Instagram Business Account ID
  instagramId: "17841234567890123", 
  // This is the long-lived Page Access Token with necessary permissions
  accessToken: "EAAWMogexp98BP6YhawzulJa42VnxyWWHbUVUaGgvscgmsJEIUx9kCqIIUctswwMjsNuE3E2JJPFBeBqZC1tPEZCQEntMRUGNsjVxuSMzIGUjaLYYzid5UdvzULFZAy6qNMSA0EZA7zDGia32o42KoOKshpCoY1dFSolRedBP6ZAxH6ohZCcqlhcfE4URrKzzzXC1uiFzCBUxiVSJdb9ZANv"
};

// Instagram Graph API endpoints
const API_VERSION = "v19.0";
export const INSTAGRAM_ENDPOINTS = {
  baseUrl: `https://graph.facebook.com/${API_VERSION}`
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
  try {
    const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${INSTAGRAM_CONFIG.instagramId}?fields=id,username,account_type,media_count&access_token=${INSTAGRAM_CONFIG.accessToken}`;
    const response = await fetch(url);
    return await handleResponse(response);
  } catch (error) {
    console.error("Error fetching Instagram profile:", error);
    throw error;
  }
};

// Function to get user media
export const getInstagramMedia = async (limit = 10) => {
  try {
    const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${INSTAGRAM_CONFIG.instagramId}/media?fields=id,caption,media_type,media_url,permalink,timestamp&limit=${limit}&access_token=${INSTAGRAM_CONFIG.accessToken}`;
    const response = await fetch(url);
    const data = await handleResponse(response);
    return data.data;
  } catch (error) {
    console.error("Error fetching Instagram media:", error);
    throw error;
  }
};

// Function to create media container for a single image
export const createMediaContainer = async (mediaUrl: string, caption: string) => {
  try {
    const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${INSTAGRAM_CONFIG.instagramId}/media`;
    const params = new URLSearchParams({
      image_url: mediaUrl,
      caption: caption,
      access_token: INSTAGRAM_CONFIG.accessToken
    });
    
    const response = await fetch(`${url}?${params.toString()}`, { method: 'POST' });
    const data = await handleResponse(response);
    return data.id; // This is the creation_id
  } catch (error) {
    console.error("Error creating media container:", error);
    throw error;
  }
};

// Function to publish media
export const publishMedia = async (creationId: string) => {
  try {
    const url = `${INSTAGRAM_ENDPOINTS.baseUrl}/${INSTAGRAM_CONFIG.instagramId}/media_publish`;
    const params = new URLSearchParams({
      creation_id: creationId,
      access_token: INSTAGRAM_CONFIG.accessToken
    });
    
    const response = await fetch(`${url}?${params.toString()}`, { method: 'POST' });
    const data = await handleResponse(response);
    return data.id; // This is the final media ID
  } catch (error) {
    console.error("Error publishing media:", error);
    throw error;
  }
};

// Function to post directly to Instagram
export const postToInstagram = async (mediaUrl: string, caption: string) => {
  try {
    // Step 1: Create media container
    const creationId = await createMediaContainer(mediaUrl, caption);
    if (!creationId) {
      throw new Error("Failed to create media container.");
    }
    
    // Step 2: Poll for container status and then publish
    let isPublished = false;
    let attempts = 0;
    const maxAttempts = 10;
    const delay = 3000; // 3 seconds

    while (!isPublished && attempts < maxAttempts) {
      attempts++;
      await new Promise(resolve => setTimeout(resolve, delay));
      
      try {
        const statusUrl = `${INSTAGRAM_ENDPOINTS.baseUrl}/${creationId}?fields=status_code&access_token=${INSTAGRAM_CONFIG.accessToken}`;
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
        // If 'IN_PROGRESS', continue polling
      } catch (pollError) {
        console.warn("Polling status failed, attempting to publish anyway.", pollError);
        const mediaId = await publishMedia(creationId);
        isPublished = true;
        return {
          success: true,
          mediaId: mediaId,
          message: "Post publicado com sucesso no Instagram!"
        };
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
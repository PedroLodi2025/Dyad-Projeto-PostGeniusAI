// Instagram API configuration
export const INSTAGRAM_CONFIG = {
  appId: "1562002425227231",
  appSecret: "aa25d0af83007d89c332ff34600e00d5",
  pageAccessToken: "EAAWMogexp98BP6YhawzulJa42VnxyWWHbUVUaGgvscgmsJEIUx9kCqIIUctswwMjsNuE3E2JJPFBeBqZC1tPEZCQEntMRUGNsjVxuSMzIGUjaLYYzid5UdvzULFZAy6qNMSA0EZA7zDGia32o42KoOKshpCoY1dFSolRedBP6ZAxH6ohZCcqlhcfE4URrKzzzXC1uiFzCBUxiVSJdb9ZANv",
  instagramId: "17841234567890123",
  username: "pedro.lodi.adv",
  userToken: "EAAWMogexp98BPZCzvqBGbjYmKcImKEtpr3sWcHl36JS3XKutnXNT4ipqE0jxZBZC5zGRm7g1NFRYHifu83uuJJG5EaqtSpk12arXSB5ZBg2Tm8q8xEKdQHMkIbFlUugKXXBFuxfY6GjftyyXdut8lOQ943CbcLzXbgCEWLKELoKYwRlZBWFNdI31mtlZBu7xcO494ZBb5lNMHWO"
};

// Instagram API endpoints
export const INSTAGRAM_ENDPOINTS = {
  baseUrl: "https://graph.instagram.com",
  me: "/me",
  media: "/media",
  publish: "/media_publish"
};

// Function to get user profile
export const getInstagramProfile = async () => {
  try {
    const response = await fetch(
      `${INSTAGRAM_ENDPOINTS.baseUrl}${INSTAGRAM_ENDPOINTS.me}?fields=id,username,account_type,media_count&access_token=${INSTAGRAM_CONFIG.userToken}`
    );
    
    if (!response.ok) {
      throw new Error(`Instagram API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching Instagram profile:", error);
    throw error;
  }
};

// Function to get user media
export const getInstagramMedia = async (limit = 10) => {
  try {
    const response = await fetch(
      `${INSTAGRAM_ENDPOINTS.baseUrl}${INSTAGRAM_CONFIG.instagramId}${INSTAGRAM_ENDPOINTS.media}?fields=id,caption,media_type,media_url,permalink,timestamp&limit=${limit}&access_token=${INSTAGRAM_CONFIG.userToken}`
    );
    
    if (!response.ok) {
      throw new Error(`Instagram API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching Instagram media:", error);
    throw error;
  }
};

// Function to create media container
export const createMediaContainer = async (mediaUrl, caption) => {
  try {
    const params = new URLSearchParams({
      image_url: mediaUrl,
      caption: caption,
      access_token: INSTAGRAM_CONFIG.userToken
    });
    
    const response = await fetch(
      `${INSTAGRAM_ENDPOINTS.baseUrl}${INSTAGRAM_CONFIG.instagramId}${INSTAGRAM_ENDPOINTS.media}?${params.toString()}`,
      { method: 'POST' }
    );
    
    if (!response.ok) {
      throw new Error(`Instagram API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.id;
  } catch (error) {
    console.error("Error creating media container:", error);
    throw error;
  }
};

// Function to publish media
export const publishMedia = async (creationId) => {
  try {
    const params = new URLSearchParams({
      creation_id: creationId,
      access_token: INSTAGRAM_CONFIG.userToken
    });
    
    const response = await fetch(
      `${INSTAGRAM_ENDPOINTS.baseUrl}${INSTAGRAM_CONFIG.instagramId}${INSTAGRAM_ENDPOINTS.publish}?${params.toString()}`,
      { method: 'POST' }
    );
    
    if (!response.ok) {
      throw new Error(`Instagram API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.id;
  } catch (error) {
    console.error("Error publishing media:", error);
    throw error;
  }
};

// Function to post directly to Instagram
export const postToInstagram = async (mediaUrl, caption) => {
  try {
    // Step 1: Create media container
    const creationId = await createMediaContainer(mediaUrl, caption);
    
    // Step 2: Publish media
    const mediaId = await publishMedia(creationId);
    
    return {
      success: true,
      mediaId: mediaId,
      message: "Post publicado com sucesso no Instagram!"
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      message: "Falha ao publicar no Instagram. Tente novamente."
    };
  }
};
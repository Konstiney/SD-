import axios from 'axios';

// StabilityAI云API配置
const STABILITY_API_BASE_URL = 'https://api.stability.ai';

// 生成图片 (Stable Image Ultra)
export const generateImageUltra = async (apiKey, prompt, negativePrompt = '', width = 1024, height = 1024) => {
  try {
    const response = await axios.post(
      `${STABILITY_API_BASE_URL}/v2beta/stable-image/generate/ultra`,
      {
        prompt: prompt,
        negative_prompt: negativePrompt,
        width: width,
        height: height,
        style_preset: 'photographic',
        output_format: 'png'
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer'
      }
    );
    
    const imageBuffer = Buffer.from(response.data, 'binary');
    return `data:image/png;base64,${imageBuffer.toString('base64')}`;
  } catch (error) {
    console.error('StabilityAI API Error:', error);
    throw error;
  }
};

// 生成图片 (Stable Image Core)
export const generateImageCore = async (apiKey, prompt, negativePrompt = '', width = 1024, height = 1024) => {
  try {
    const response = await axios.post(
      `${STABILITY_API_BASE_URL}/v2beta/stable-image/generate/core`,
      {
        prompt: prompt,
        negative_prompt: negativePrompt,
        width: width,
        height: height,
        style_preset: 'photographic',
        output_format: 'png'
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer'
      }
    );
    
    const imageBuffer = Buffer.from(response.data, 'binary');
    return `data:image/png;base64,${imageBuffer.toString('base64')}`;
  } catch (error) {
    console.error('StabilityAI API Error:', error);
    throw error;
  }
};

// 图片编辑 (Inpaint)
export const editImageInpaint = async (apiKey, imageBase64, prompt, maskBase64 = null) => {
  try {
    const formData = new FormData();
    formData.append('image', imageBase64.split('base64,')[1]);
    formData.append('prompt', prompt);
    if (maskBase64) {
      formData.append('mask', maskBase64.split('base64,')[1]);
    }
    
    const response = await axios.post(
      `${STABILITY_API_BASE_URL}/v2beta/stable-image/edit/inpaint`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'multipart/form-data'
        },
        responseType: 'arraybuffer'
      }
    );
    
    const imageBuffer = Buffer.from(response.data, 'binary');
    return `data:image/png;base64,${imageBuffer.toString('base64')}`;
  } catch (error) {
    console.error('StabilityAI API Error:', error);
    throw error;
  }
};

// 检查API密钥有效性
export const checkApiKeyValidity = async (apiKey) => {
  try {
    const response = await axios.get(
      `${STABILITY_API_BASE_URL}/v1/user/balance`,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`
        }
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};
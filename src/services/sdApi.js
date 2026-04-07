import axios from 'axios';

// Stable Diffusion API配置
const SD_API_BASE_URL = 'http://localhost:7860'; // 默认本地SD WebUI地址

// 生成图片
export const generateImage = async (prompt, negativePrompt = '', width = 512, height = 512, steps = 20, cfgScale = 7) => {
  try {
    const response = await axios.post(
      `${SD_API_BASE_URL}/sdapi/v1/txt2img`,
      {
        prompt: prompt,
        negative_prompt: negativePrompt,
        width: width,
        height: height,
        steps: steps,
        cfg_scale: cfgScale,
        sampler_name: 'Euler a',
        batch_size: 1,
        n_iter: 1
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    
    if (response.data.images && response.data.images.length > 0) {
      return `data:image/png;base64,${response.data.images[0]}`;
    }
    throw new Error('No image generated');
  } catch (error) {
    console.error('SD API Error:', error);
    throw error;
  }
};

// 图片编辑
export const editImage = async (imageBase64, prompt, strength = 0.7) => {
  try {
    const response = await axios.post(
      `${SD_API_BASE_URL}/sdapi/v1/img2img`,
      {
        init_images: [imageBase64.split('base64,')[1]],
        prompt: prompt,
        strength: strength,
        steps: 20,
        cfg_scale: 7,
        sampler_name: 'Euler a'
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    
    if (response.data.images && response.data.images.length > 0) {
      return `data:image/png;base64,${response.data.images[0]}`;
    }
    throw new Error('No image edited');
  } catch (error) {
    console.error('SD API Error:', error);
    throw error;
  }
};

// 检查API连接
export const checkApiConnection = async () => {
  try {
    const response = await axios.get(`${SD_API_BASE_URL}/sdapi/v1/version`);
    return response.data;
  } catch (error) {
    return null;
  }
};
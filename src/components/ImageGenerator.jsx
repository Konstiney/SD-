import React, { useState, useEffect } from 'react';
import { generateImage, checkApiConnection } from '../services/sdApi';

function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [width, setWidth] = useState(512);
  const [height, setHeight] = useState(512);
  const [steps, setSteps] = useState(20);
  const [cfgScale, setCfgScale] = useState(7);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    checkApiConnection().then(version => {
      setApiConnected(version !== null);
    });
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!apiConnected) {
      setError('未连接到Stable Diffusion API，请确保SD WebUI正在运行');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const imageUrl = await generateImage(
        prompt,
        negativePrompt,
        width,
        height,
        steps,
        cfgScale
      );
      
      const newImage = {
        id: Date.now(),
        url: imageUrl,
        prompt: prompt,
        timestamp: new Date().toLocaleString()
      };
      
      setImages([newImage, ...images]);
      setPrompt('');
      setNegativePrompt('');
    } catch (err) {
      setError('图片生成失败，请重试');
      console.error('生成错误:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (imageUrl) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `ai-image-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <h2>图片生成</h2>
      <form onSubmit={handleGenerate}>
        <div className="form-group">
          <label>提示词</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="输入图片描述，例如：一只可爱的猫，未来科技风格，高清，8K"
            required
          />
        </div>
        
        <div className="form-group">
          <label>负面提示词</label>
          <textarea
            value={negativePrompt}
            onChange={(e) => setNegativePrompt(e.target.value)}
            placeholder="输入不需要的元素，例如：模糊，低质量，水印"
          />
        </div>
        
        <div className="form-group">
          <label>宽度</label>
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(parseInt(e.target.value))}
            min="256"
            max="2048"
            step="64"
          />
        </div>
        
        <div className="form-group">
          <label>高度</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(parseInt(e.target.value))}
            min="256"
            max="2048"
            step="64"
          />
        </div>
        
        <div className="form-group">
          <label>采样步数</label>
          <input
            type="number"
            value={steps}
            onChange={(e) => setSteps(parseInt(e.target.value))}
            min="1"
            max="100"
          />
        </div>
        
        <div className="form-group">
          <label>CFG Scale</label>
          <input
            type="number"
            value={cfgScale}
            onChange={(e) => setCfgScale(parseInt(e.target.value))}
            min="1"
            max="20"
          />
        </div>
        
        <div className="button-group">
          <button type="submit" className="btn" disabled={loading}>
            {loading ? '生成中...' : '生成图片'}
          </button>
        </div>
      </form>
      
      {error && <div className="error">{error}</div>}
      
      {images.length > 0 && (
        <div>
          <h3 style={{ margin: '20px 0' }}>生成的图片</h3>
          <div className="image-grid">
            {images.map((image) => (
              <div key={image.id} className="image-card">
                <img src={image.url} alt={image.prompt} />
                <div className="image-info">
                  <h3>{image.prompt.substring(0, 30)}...</h3>
                  <p>{image.timestamp}</p>
                  <button
                    className="btn"
                    style={{ marginTop: '10px', width: '100%' }}
                    onClick={() => handleDownload(image.url)}
                  >
                    下载
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageGenerator;
import React, { useState, useEffect } from 'react';
import { generateImage, checkApiConnection } from '../services/sdApi';

function BatchGenerator() {
  const [prompts, setPrompts] = useState(['']);
  const [count, setCount] = useState(5);
  const [width, setWidth] = useState(512);
  const [height, setHeight] = useState(512);
  const [steps, setSteps] = useState(20);
  const [loading, setLoading] = useState(false);
  const [batchImages, setBatchImages] = useState([]);
  const [error, setError] = useState('');
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    checkApiConnection().then(version => {
      setApiConnected(version !== null);
    });
  }, []);

  const handlePromptChange = (index, value) => {
    const newPrompts = [...prompts];
    newPrompts[index] = value;
    setPrompts(newPrompts);
  };

  const addPrompt = () => {
    setPrompts([...prompts, '']);
  };

  const removePrompt = (index) => {
    if (prompts.length > 1) {
      const newPrompts = prompts.filter((_, i) => i !== index);
      setPrompts(newPrompts);
    }
  };

  const handleBatchGenerate = async (e) => {
    e.preventDefault();
    if (!apiConnected) {
      setError('未连接到Stable Diffusion API，请确保SD WebUI正在运行');
      return;
    }
    const validPrompts = prompts.filter(prompt => prompt.trim() !== '');
    if (validPrompts.length === 0) {
      setError('请输入至少一个有效提示词');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const generatedImages = [];
      const batchId = Date.now();
      
      for (let i = 0; i < validPrompts.length; i++) {
        for (let j = 0; j < count; j++) {
          const imageUrl = await generateImage(
            validPrompts[i],
            '',
            width,
            height,
            steps,
            7
          );
          
          const generatedImage = {
            id: batchId + i + j,
            url: imageUrl,
            prompt: validPrompts[i],
            batchId: batchId,
            timestamp: new Date().toLocaleString()
          };
          generatedImages.push(generatedImage);
        }
      }
      
      setBatchImages([...generatedImages, ...batchImages]);
    } catch (err) {
      setError('批量生成失败，请重试');
      console.error('批量生成错误:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadAll = () => {
    batchImages.forEach((image, index) => {
      const link = document.createElement('a');
      link.href = image.url;
      link.download = `ai-batch-image-${image.batchId}-${index}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  return (
    <div>
      <h2>批量生成</h2>
      <form onSubmit={handleBatchGenerate}>
        <div className="form-group">
          <label>提示词列表</label>
          {prompts.map((prompt, index) => (
            <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <input
                type="text"
                value={prompt}
                onChange={(e) => handlePromptChange(index, e.target.value)}
                placeholder={`提示词 ${index + 1}`}
                style={{ flex: 1 }}
              />
              {prompts.length > 1 && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => removePrompt(index)}
                  style={{ background: '#ff6b6b' }}
                >
                  删除
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            className="btn"
            onClick={addPrompt}
            style={{ marginTop: '10px', background: '#4ecdc4' }}
          >
            添加提示词
          </button>
        </div>
        
        <div className="form-group">
          <label>每个提示词生成数量</label>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            min="1"
            max="20"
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
        
        <div className="button-group">
          <button type="submit" className="btn" disabled={loading}>
            {loading ? '批量生成中...' : '批量生成'}
          </button>
          {batchImages.length > 0 && (
            <button
              type="button"
              className="btn"
              onClick={handleDownloadAll}
              style={{ background: '#4ecdc4' }}
            >
              下载全部
            </button>
          )}
        </div>
      </form>
      
      {error && <div className="error">{error}</div>}
      
      {batchImages.length > 0 && (
        <div>
          <h3 style={{ margin: '20px 0' }}>批量生成的图片</h3>
          <div className="image-grid">
            {batchImages.map((image) => (
              <div key={image.id} className="image-card">
                <img src={image.url} alt={image.prompt} />
                <div className="image-info">
                  <h3>{image.prompt.substring(0, 30)}...</h3>
                  <p>{image.timestamp}</p>
                  <button
                    className="btn"
                    style={{ marginTop: '10px', width: '100%' }}
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = image.url;
                      link.download = `ai-batch-image-${image.id}.jpg`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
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

export default BatchGenerator;
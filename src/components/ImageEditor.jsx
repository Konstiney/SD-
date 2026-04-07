import React, { useState, useEffect } from 'react';
import { editImage, checkApiConnection } from '../services/sdApi';

function ImageEditor() {
  const [image, setImage] = useState(null);
  const [prompt, setPrompt] = useState('');
  const [strength, setStrength] = useState(0.7);
  const [loading, setLoading] = useState(false);
  const [editedImages, setEditedImages] = useState([]);
  const [error, setError] = useState('');
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    checkApiConnection().then(version => {
      setApiConnected(version !== null);
    });
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    if (!apiConnected) {
      setError('未连接到Stable Diffusion API，请确保SD WebUI正在运行');
      return;
    }
    if (!image) {
      setError('请先上传图片');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const editedImageUrl = await editImage(image, prompt, strength);
      
      const editedImage = {
        id: Date.now(),
        originalUrl: image,
        editedUrl: editedImageUrl,
        prompt: prompt,
        timestamp: new Date().toLocaleString()
      };
      
      setEditedImages([editedImage, ...editedImages]);
      setPrompt('');
    } catch (err) {
      setError('图片编辑失败，请重试');
      console.error('编辑错误:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (imageUrl) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `ai-edited-image-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <h2>图片编辑</h2>
      <form onSubmit={handleEdit}>
        <div className="form-group">
          <label>上传图片</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ padding: '5px' }}
          />
        </div>
        
        {image && (
          <div className="form-group">
            <label>原始图片</label>
            <img
              src={image}
              alt="原始图片"
              style={{ maxWidth: '100%', borderRadius: '10px', margin: '10px 0' }}
            />
          </div>
        )}
        
        <div className="form-group">
          <label>编辑提示词</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="输入编辑要求，例如：添加背景，改变颜色，增强细节"
            required
          />
        </div>
        
        <div className="form-group">
          <label>编辑强度 (0.1-1.0)</label>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.1"
            value={strength}
            onChange={(e) => setStrength(parseFloat(e.target.value))}
          />
          <p>当前值: {strength}</p>
        </div>
        
        <div className="button-group">
          <button type="submit" className="btn" disabled={loading}>
            {loading ? '编辑中...' : '编辑图片'}
          </button>
        </div>
      </form>
      
      {error && <div className="error">{error}</div>}
      
      {editedImages.length > 0 && (
        <div>
          <h3 style={{ margin: '20px 0' }}>编辑后的图片</h3>
          <div className="image-grid">
            {editedImages.map((editedImage) => (
              <div key={editedImage.id} className="image-card">
                <img src={editedImage.editedUrl} alt={editedImage.prompt} />
                <div className="image-info">
                  <h3>{editedImage.prompt.substring(0, 30)}...</h3>
                  <p>{editedImage.timestamp}</p>
                  <button
                    className="btn"
                    style={{ marginTop: '10px', width: '100%' }}
                    onClick={() => handleDownload(editedImage.editedUrl)}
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

export default ImageEditor;
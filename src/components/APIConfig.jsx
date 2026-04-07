import React, { useState } from 'react';
import { checkApiKeyValidity } from '../services/stabilityApi';

function APIConfig() {
  const [apiKey, setApiKey] = useState('');
  const [valid, setValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckApiKey = async () => {
    if (!apiKey.trim()) {
      setError('请输入API密钥');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const balance = await checkApiKeyValidity(apiKey);
      if (balance) {
        setValid(true);
        localStorage.setItem('stability_api_key', apiKey);
        alert('API密钥验证成功！');
      } else {
        setValid(false);
        setError('API密钥无效');
      }
    } catch (err) {
      setValid(false);
      setError('API密钥验证失败');
      console.error('API密钥验证错误:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearApiKey = () => {
    setApiKey('');
    setValid(false);
    localStorage.removeItem('stability_api_key');
  };

  return (
    <div>
      <h2>API配置</h2>
      <div className="form-group">
        <label>StabilityAI API密钥</label>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="输入您的StabilityAI API密钥"
        />
        <p style={{ fontSize: '0.9rem', color: '#ccc', marginTop: '5px' }}>
          您可以从 https://platform.stability.ai/account/keys 获取API密钥
        </p>
      </div>
      
      <div className="button-group">
        <button
          className="btn"
          onClick={handleCheckApiKey}
          disabled={loading}
        >
          {loading ? '验证中...' : '验证API密钥'}
        </button>
        {valid && (
          <button
            className="btn"
            onClick={handleClearApiKey}
            style={{ background: '#ff6b6b' }}
          >
            清除API密钥
          </button>
        )}
      </div>
      
      {error && <div className="error">{error}</div>}
      {valid && <div className="success">API密钥有效！</div>}
    </div>
  );
}

export default APIConfig;
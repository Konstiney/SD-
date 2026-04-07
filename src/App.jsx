import React, { useState } from 'react';
import ImageGenerator from './components/ImageGenerator';
import ImageEditor from './components/ImageEditor';
import BatchGenerator from './components/BatchGenerator';
import APIConfig from './components/APIConfig';

function App() {
  const [activeTab, setActiveTab] = useState('generate');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'generate':
        return <ImageGenerator />;
      case 'edit':
        return <ImageEditor />;
      case 'batch':
        return <BatchGenerator />;
      case 'config':
        return <APIConfig />;
      default:
        return <ImageGenerator />;
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>AI图片生成器</h1>
        <p>基于Stable Diffusion的智能图片创作平台</p>
      </header>
      
      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'generate' ? 'active' : ''}`}
          onClick={() => setActiveTab('generate')}
        >
          图片生成
        </button>
        <button
          className={`tab-button ${activeTab === 'edit' ? 'active' : ''}`}
          onClick={() => setActiveTab('edit')}
        >
          图片编辑
        </button>
        <button
          className={`tab-button ${activeTab === 'batch' ? 'active' : ''}`}
          onClick={() => setActiveTab('batch')}
        >
          批量生成
        </button>
        <button
          className={`tab-button ${activeTab === 'config' ? 'active' : ''}`}
          onClick={() => setActiveTab('config')}
        >
          API配置
        </button>
      </div>
      
      <div className="tab-content">
        {renderTabContent()}
      </div>
    </div>
  );
}

export default App;
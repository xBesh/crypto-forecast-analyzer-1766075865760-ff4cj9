import React, { useState, useEffect } from 'react';
import { Save, Key, CheckCircle, XCircle } from 'lucide-react';
import { AIModel, APIKeys } from '../types';

export default function Settings() {
  const [apiKeys, setApiKeys] = useState<APIKeys>({
    openai: '',
    gemini: '',
    anthropic: ''
  });
  const [saved, setSaved] = useState(false);
  const [models, setModels] = useState<AIModel[]>([
    {
      id: 'openai',
      name: 'OpenAI GPT-4',
      description: 'Advanced language model with strong analytical capabilities',
      connected: false,
      enabled: false
    },
    {
      id: 'gemini',
      name: 'Google Gemini Pro',
      description: 'Multimodal AI model with excellent reasoning abilities',
      connected: false,
      enabled: false
    },
    {
      id: 'anthropic',
      name: 'Anthropic Claude',
      description: 'Constitutional AI focused on helpful and harmless responses',
      connected: false,
      enabled: false
    }
  ]);

  useEffect(() => {
    const savedKeys = localStorage.getItem('apiKeys');
    if (savedKeys) {
      const keys = JSON.parse(savedKeys);
      setApiKeys(keys);
      updateModelStatus(keys);
    }
  }, []);

  const updateModelStatus = (keys: APIKeys) => {
    setModels(prev => prev.map(model => ({
      ...model,
      connected: !!keys[model.id as keyof APIKeys],
      enabled: !!keys[model.id as keyof APIKeys]
    })));
  };

  const handleKeyChange = (model: string, value: string) => {
    setApiKeys(prev => ({
      ...prev,
      [model]: value
    }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem('apiKeys', JSON.stringify(apiKeys));
    updateModelStatus(apiKeys);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const toggleModel = (modelId: string) => {
    setModels(prev => prev.map(model => 
      model.id === modelId 
        ? { ...model, enabled: !model.enabled }
        : model
    ));
  };

  return (
    <div>
      <h1 className="page-title">Settings</h1>
      <p className="page-description">
        Configure your AI model API keys and preferences
      </p>

      {saved && (
        <div className="alert alert-success">
          <CheckCircle size={20} style={{ marginRight: '0.5rem' }} />
          Settings saved successfully!
        </div>
      )}

      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title">
            <Key size={24} style={{ marginRight: '0.5rem', display: 'inline' }} />
            API Keys
          </h2>
          <p style={{ color: 'var(--gray)', marginBottom: '1.5rem' }}>
            Enter your API keys to connect AI models for analysis
          </p>

          <div className="input-group">
            <label className="label">OpenAI API Key</label>
            <input
              type="password"
              className="input"
              placeholder="sk-..."
              value={apiKeys.openai}
              onChange={(e) => handleKeyChange('openai', e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="label">Google Gemini API Key</label>
            <input
              type="password"
              className="input"
              placeholder="AIza..."
              value={apiKeys.gemini}
              onChange={(e) => handleKeyChange('gemini', e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="label">Anthropic API Key</label>
            <input
              type="password"
              className="input"
              placeholder="sk-ant-..."
              value={apiKeys.anthropic}
              onChange={(e) => handleKeyChange('anthropic', e.target.value)}
            />
          </div>

          <button className="btn btn-primary" onClick={handleSave}>
            <Save size={20} />
            Save API Keys
          </button>
        </div>

        <div className="card">
          <h2 className="card-title">Connected AI Models</h2>
          <p style={{ color: 'var(--gray)', marginBottom: '1.5rem' }}>
            Manage which AI models to use for analysis
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {models.map((model) => (
              <div
                key={model.id}
                className={`model-card ${model.enabled ? 'active' : ''}`}
                onClick={() => model.connected && toggleModel(model.id)}
                style={{ cursor: model.connected ? 'pointer' : 'not-allowed', opacity: model.connected ? 1 : 0.6 }}
              >
                <div className="model-header">
                  <div className="model-name">{model.name}</div>
                  <div className={`model-status ${model.connected ? 'connected' : 'disconnected'}`}>
                    {model.connected ? (
                      <>
                        <CheckCircle size={12} style={{ display: 'inline', marginRight: '0.25rem' }} />
                        Connected
                      </>
                    ) : (
                      <>
                        <XCircle size={12} style={{ display: 'inline', marginRight: '0.25rem' }} />
                        Not Connected
                      </>
                    )}
                  </div>
                </div>
                <p style={{ color: 'var(--gray)', fontSize: '0.875rem' }}>
                  {model.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h2 className="card-title">How to Get API Keys</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>OpenAI</h3>
            <p style={{ color: 'var(--gray)' }}>
              Visit <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>platform.openai.com/api-keys</a> to create your API key
            </p>
          </div>
          <div>
            <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Google Gemini</h3>
            <p style={{ color: 'var(--gray)' }}>
              Get your key from <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>Google AI Studio</a>
            </p>
          </div>
          <div>
            <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Anthropic Claude</h3>
            <p style={{ color: 'var(--gray)' }}>
              Request access at <a href="https://console.anthropic.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>console.anthropic.com</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
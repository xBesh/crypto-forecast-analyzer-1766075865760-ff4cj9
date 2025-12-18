import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, TrendingUp, AlertCircle, Loader } from 'lucide-react';
import { analyzeCryptos } from '../utils/aiAnalysis';
import { AnalysisResult, AIModel } from '../types';

export default function Analysis() {
  const navigate = useNavigate();
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [error, setError] = useState('');
  const [connectedModels, setConnectedModels] = useState<AIModel[]>([]);

  useEffect(() => {
    checkConnectedModels();
  }, []);

  const checkConnectedModels = () => {
    const savedKeys = localStorage.getItem('apiKeys');
    if (!savedKeys) {
      setError('No API keys configured. Please add them in Settings.');
      return;
    }

    const keys = JSON.parse(savedKeys);
    const models: AIModel[] = [
      {
        id: 'openai',
        name: 'OpenAI GPT-4',
        description: 'Advanced language model',
        connected: !!keys.openai,
        enabled: !!keys.openai
      },
      {
        id: 'gemini',
        name: 'Google Gemini Pro',
        description: 'Multimodal AI model',
        connected: !!keys.gemini,
        enabled: !!keys.gemini
      },
      {
        id: 'anthropic',
        name: 'Anthropic Claude',
        description: 'Constitutional AI',
        connected: !!keys.anthropic,
        enabled: !!keys.anthropic
      }
    ];

    const connected = models.filter(m => m.connected);
    setConnectedModels(connected);

    if (connected.length === 0) {
      setError('No AI models connected. Please configure API keys in Settings.');
    }
  };

  const handleAnalyze = async () => {
    if (connectedModels.length === 0) {
      setError('Please connect at least one AI model in Settings.');
      return;
    }

    try {
      setAnalyzing(true);
      setError('');
      const analysisResults = await analyzeCryptos(connectedModels);
      setResults(analysisResults);
    } catch (err) {
      setError('Analysis failed. Please check your API keys and try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div>
      <h1 className="page-title">AI-Powered Analysis</h1>
      <p className="page-description">
        Get predictions for top 5 cryptocurrencies using multiple AI models
      </p>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={20} style={{ marginRight: '0.5rem' }} />
          {error}
          {error.includes('API keys') && (
            <button 
              className="btn btn-secondary" 
              onClick={() => navigate('/settings')}
              style={{ marginLeft: '1rem' }}
            >
              Go to Settings
            </button>
          )}
        </div>
      )}

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 className="card-title">Connected Models</h2>
        {connectedModels.length > 0 ? (
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {connectedModels.map((model) => (
              <div
                key={model.id}
                style={{
                  padding: '0.75rem 1rem',
                  background: 'rgba(99, 102, 241, 0.1)',
                  borderRadius: '0.5rem',
                  color: 'var(--primary)',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Zap size={16} />
                {model.name}
              </div>
            ))}
          </div>
        ) : (
          <div className="alert alert-info">
            <AlertCircle size={20} style={{ marginRight: '0.5rem' }} />
            No AI models connected. Configure API keys in Settings to start analyzing.
          </div>
        )}

        <button
          className="btn btn-primary"
          onClick={handleAnalyze}
          disabled={analyzing || connectedModels.length === 0}
          style={{ marginTop: '1rem' }}
        >
          {analyzing ? (
            <>
              <Loader size={20} className="spinner" />
              Analyzing...
            </>
          ) : (
            <>
              <TrendingUp size={20} />
              Start Analysis
            </>
          )}
        </button>
      </div>

      {analyzing && (
        <div className="card">
          <div className="loading">
            <div className="spinner"></div>
          </div>
          <p style={{ textAlign: 'center', color: 'var(--gray)', marginTop: '1rem' }}>
            Analyzing market data with {connectedModels.length} AI model{connectedModels.length > 1 ? 's' : ''}...
          </p>
        </div>
      )}

      {results.length > 0 && (
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>
            Top 5 Predictions
          </h2>
          {results.map((result, index) => (
            <div key={index} className="analysis-result">
              <div className="result-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div className="result-rank">#{index + 1}</div>
                  <div>
                    <div className="result-coin">{result.coin}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--gray)' }}>
                      {result.symbol}
                    </div>
                  </div>
                </div>
                <div className="result-confidence">
                  {result.confidence}% Confidence
                </div>
              </div>
              <div className="result-explanation">
                <h3 style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'var(--dark)' }}>
                  Analysis
                </h3>
                <p>{result.explanation}</p>
                
                <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--gray)' }}>Expected Return</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--success)' }}>
                      +{result.expectedReturn}%
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--gray)' }}>Risk Level</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '700', color: result.riskLevel === 'Low' ? 'var(--success)' : result.riskLevel === 'Medium' ? 'var(--warning)' : 'var(--danger)' }}>
                      {result.riskLevel}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--gray)' }}>Time Frame</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--dark)' }}>
                      {result.timeframe}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, Activity, Zap } from 'lucide-react';
import CryptoList from '../components/CryptoList';
import { fetchTopCryptos } from '../utils/api';
import { Crypto } from '../types';

export default function Dashboard() {
  const navigate = useNavigate();
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCryptos();
  }, []);

  const loadCryptos = async () => {
    try {
      setLoading(true);
      const data = await fetchTopCryptos();
      setCryptos(data);
      setError('');
    } catch (err) {
      setError('Failed to load cryptocurrency data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      label: 'Total Market Cap',
      value: '$2.1T',
      change: '+5.2%',
      positive: true,
      icon: Activity
    },
    {
      label: 'Active Cryptos',
      value: '10',
      change: 'Top coins',
      positive: true,
      icon: TrendingUp
    },
    {
      label: 'AI Models',
      value: '3',
      change: 'Connected',
      positive: true,
      icon: Zap
    }
  ];

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-description">
        Monitor top 10 cryptocurrencies and get AI-powered forecasts
      </p>

      <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ 
                width: '3rem', 
                height: '3rem', 
                borderRadius: '0.5rem',
                background: 'rgba(99, 102, 241, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)'
              }}>
                <stat.icon size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--gray)', marginBottom: '0.25rem' }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--dark)' }}>
                  {stat.value}
                </div>
                <div style={{ 
                  fontSize: '0.875rem', 
                  color: stat.positive ? 'var(--success)' : 'var(--danger)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}>
                  {stat.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {stat.change}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 className="card-title" style={{ margin: 0 }}>Top 10 Cryptocurrencies</h2>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/analysis')}
          >
            <Zap size={20} />
            Analyze Now
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <CryptoList cryptos={cryptos} />
        )}
      </div>
    </div>
  );
}
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Crypto } from '../types';

interface CryptoListProps {
  cryptos: Crypto[];
}

export default function CryptoList({ cryptos }: CryptoListProps) {
  return (
    <div className="crypto-list">
      {cryptos.map((crypto) => (
        <div key={crypto.id} className="crypto-item">
          <div className="crypto-info">
            <div className="crypto-icon">
              {crypto.symbol.substring(0, 2)}
            </div>
            <div>
              <div className="crypto-name">{crypto.name}</div>
              <div className="crypto-symbol">{crypto.symbol}</div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="crypto-price">${crypto.price.toLocaleString()}</div>
            <div className={`crypto-change ${crypto.change24h >= 0 ? 'positive' : 'negative'}`}>
              {crypto.change24h >= 0 ? (
                <TrendingUp size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />
              ) : (
                <TrendingDown size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />
              )}
              {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(2)}%
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
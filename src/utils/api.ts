import axios from 'axios';
import { Crypto, MarketData } from '../types';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

export async function fetchTopCryptos(): Promise<Crypto[]> {
  try {
    const response = await axios.get(`${COINGECKO_API}/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: 10,
        page: 1,
        sparkline: false
      }
    });

    return response.data.map((coin: any) => ({
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol.toUpperCase(),
      price: coin.current_price,
      change24h: coin.price_change_percentage_24h,
      marketCap: coin.market_cap,
      volume24h: coin.total_volume
    }));
  } catch (error) {
    console.error('Error fetching crypto data:', error);
    return getMockCryptos();
  }
}

export async function fetchMarketData(coinId: string): Promise<MarketData> {
  try {
    const response = await axios.get(`${COINGECKO_API}/coins/${coinId}/market_chart`, {
      params: {
        vs_currency: 'usd',
        days: 30,
        interval: 'daily'
      }
    });

    const prices = response.data.prices.map((p: any) => p[1]);
    const volumes = response.data.total_volumes.map((v: any) => v[1]);
    const timestamps = response.data.prices.map((p: any) => p[0]);

    return { prices, volumes, timestamps };
  } catch (error) {
    console.error('Error fetching market data:', error);
    return getMockMarketData();
  }
}

function getMockCryptos(): Crypto[] {
  return [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', price: 43250, change24h: 2.5, marketCap: 845000000000, volume24h: 25000000000 },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', price: 2280, change24h: 3.2, marketCap: 274000000000, volume24h: 15000000000 },
    { id: 'binancecoin', name: 'BNB', symbol: 'BNB', price: 315, change24h: -1.5, marketCap: 48000000000, volume24h: 1200000000 },
    { id: 'solana', name: 'Solana', symbol: 'SOL', price: 98, change24h: 5.7, marketCap: 42000000000, volume24h: 2500000000 },
    { id: 'ripple', name: 'XRP', symbol: 'XRP', price: 0.62, change24h: 1.8, marketCap: 33000000000, volume24h: 1800000000 },
    { id: 'cardano', name: 'Cardano', symbol: 'ADA', price: 0.58, change24h: -0.9, marketCap: 20500000000, volume24h: 450000000 },
    { id: 'avalanche', name: 'Avalanche', symbol: 'AVAX', price: 36.5, change24h: 4.2, marketCap: 13400000000, volume24h: 680000000 },
    { id: 'polkadot', name: 'Polkadot', symbol: 'DOT', price: 7.2, change24h: 2.1, marketCap: 9200000000, volume24h: 320000000 },
    { id: 'chainlink', name: 'Chainlink', symbol: 'LINK', price: 14.8, change24h: 3.5, marketCap: 8200000000, volume24h: 580000000 },
    { id: 'polygon', name: 'Polygon', symbol: 'MATIC', price: 0.88, change24h: -2.3, marketCap: 8100000000, volume24h: 420000000 }
  ];
}

function getMockMarketData(): MarketData {
  const prices = Array.from({ length: 30 }, (_, i) => 40000 + Math.random() * 5000);
  const volumes = Array.from({ length: 30 }, (_, i) => 20000000000 + Math.random() * 10000000000);
  const timestamps = Array.from({ length: 30 }, (_, i) => Date.now() - (29 - i) * 24 * 60 * 60 * 1000);
  return { prices, volumes, timestamps };
}
'use client';

import { useState } from 'react';

export default function DreamForm() {
  const [dream, setDream] = useState('');
  const [interpretation, setInterpretation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/interpret', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ dream }),
      });

      const data = await response.json();
      setInterpretation(data.interpretation);
    } catch (error) {
      console.error('Error:', error);
      setInterpretation('申し訳ありません。エラーが発生しました。');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const renderInterpretation = () => {
    if (!interpretation) return null;

    return (
      <div className="mt-8">
        <div className="space-y-6">
          {interpretation.split('\n\n').map((section, index) => {
            if (section.startsWith('良い解釈：')) {
              const content = section.replace('良い解釈：', '');
              const firstWord = content.split('は')[0];
              const restOfText = content.substring(firstWord.length);
              return (
                <div key={index} className="glass-card p-6">
                  <h3 className="text-xl font-bold mb-4 text-green-400" style={{ textShadow: '0 0 5px #0f0' }}>
                    良い解釈
                  </h3>
                  <p className="text-gray-300 whitespace-pre-wrap">
                    <span className="text-2xl">{firstWord}</span>{restOfText}
                  </p>
                </div>
              );
            } else if (section.startsWith('悪い解釈：')) {
              const content = section.replace('悪い解釈：', '');
              const firstWord = content.split('は')[0];
              const restOfText = content.substring(firstWord.length);
              return (
                <div key={index} className="glass-card p-6">
                  <h3 className="text-xl font-bold mb-4 text-red-400" style={{ textShadow: '0 0 5px #f00' }}>
                    悪い解釈
                  </h3>
                  <p className="text-gray-300 whitespace-pre-wrap">
                    <span className="text-2xl">{firstWord}</span>{restOfText}
                  </p>
                </div>
              );
            } else if (section.startsWith('アドバイス：')) {
              const content = section.replace('アドバイス：', '');
              const firstWord = content.split('は')[0];
              const restOfText = content.substring(firstWord.length);
              return (
                <div key={index} className="glass-card p-6">
                  <h3 className="text-xl font-bold mb-4 text-blue-400" style={{ textShadow: '0 0 5px #00f' }}>
                    アドバイス
                  </h3>
                  <p className="text-gray-300 whitespace-pre-wrap">
                    <span className="text-2xl">{firstWord}</span>{restOfText}
                  </p>
                </div>
              );
            } else if (section.startsWith('この夢には以下のような感情が含まれています：')) {
              return (
                <div key={index} className="glass-card p-6">
                  <h3 className="text-xl font-bold mb-4 text-purple-400" style={{ textShadow: '0 0 5px #f0f' }}>
                    感情分析
                  </h3>
                  <p className="text-gray-300 whitespace-pre-wrap">
                    {section.replace('この夢には以下のような感情が含まれています：', '')}
                  </p>
                </div>
              );
            } else {
              const firstWord = section.split('は')[0];
              const restOfText = section.substring(firstWord.length);
              return (
                <div key={index} className="glass-card p-6">
                  <p className="text-gray-300 whitespace-pre-wrap">
                    <span className="text-2xl">{firstWord}</span>{restOfText}
                  </p>
                </div>
              );
            }
          })}
        </div>
      </div>
    );
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="dream" className="block text-lg font-medium mb-4 neon-text">
            あなたの夢を教えてください
          </label>
          <textarea
            id="dream"
            className="neon-input"
            style={{ fontFamily: 'Meiryo, メイリオ, sans-serif' }}
            rows={6}
            value={dream}
            onChange={(e) => setDream(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="夢の内容を入力してください"
            required
          />
        </div>
        <button
          type="submit"
          className="neon-button mt-4 w-full max-w-xs mx-auto block"
          style={{ fontFamily: 'Meiryo, メイリオ, sans-serif' }}
          disabled={isLoading}
        >
          {isLoading ? '解釈中...' : '夢を解釈する'}
        </button>
      </form>

      {interpretation && renderInterpretation()}
    </div>
  );
} 
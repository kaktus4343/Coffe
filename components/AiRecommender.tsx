import React, { useState } from 'react';
import { getCoffeeRecommendation } from '../services/geminiService';
import { Button } from './Button';
import { LoadingState } from '../types';

export const AiRecommender: React.FC = () => {
  const [mood, setMood] = useState('');
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setStatus(LoadingState.LOADING);
    const result = await getCoffeeRecommendation(mood);
    setRecommendation(result);
    setStatus(LoadingState.SUCCESS);
  };

  return (
    <section id="ai-barista" className="py-24 bg-coffee-100 scroll-mt-24">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <span className="text-coffee-700 text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
          Персональный подход
        </span>
        <h2 className="text-4xl font-serif mb-8 text-black">
          Ваш AI Бариста
        </h2>
        <p className="text-stone-600 mb-10 leading-relaxed">
          Не знаете, что выбрать? Расскажите нам о своем настроении или погоде за окном, 
          и наш искусственный интеллект подберет идеальный напиток для этого момента.
        </p>

        <form onSubmit={handleRecommend} className="relative max-w-xl mx-auto mb-12">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="Например: хочу энергии, на улице дождь..."
              className="flex-1 bg-white border-0 px-6 py-4 text-black placeholder-stone-400 focus:ring-1 focus:ring-black outline-none"
              disabled={status === LoadingState.LOADING}
            />
            <Button 
              type="submit" 
              variant="primary"
              disabled={status === LoadingState.LOADING || !mood}
            >
              {status === LoadingState.LOADING ? 'Думаем...' : 'Подобрать'}
            </Button>
          </div>
        </form>

        {recommendation && (
          <div className="animate-fade-in bg-white p-8 border border-stone-200 shadow-sm mt-8 mx-auto max-w-lg">
            <h3 className="text-lg font-serif mb-3 text-black">Мы рекомендуем:</h3>
            <p className="text-xl text-coffee-900 leading-relaxed font-medium">
              {recommendation}
            </p>
            <div className="mt-6 pt-6 border-t border-stone-100">
              <p className="text-xs text-stone-400 uppercase tracking-widest">Приятного кофепития</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
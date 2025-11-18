import React from 'react';
import { Header } from './components/Header';
import { AiRecommender } from './components/AiRecommender';
import { MenuSection } from './components/MenuSection';
import { Button } from './components/Button';

// Inline Components for simplicity in this structure
const Hero: React.FC = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://picsum.photos/id/431/1920/1080" 
        alt="Coffee Texture" 
        className="w-full h-full object-cover filter brightness-50"
      />
    </div>
    <div className="relative z-10 text-center px-6 max-w-4xl">
      <span className="text-white/80 text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-6 block animate-fade-in-up">
        Эстетика в каждой чашке
      </span>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-tight">
        Искусство <br/><span className="italic font-light">Черного Кофе</span>
      </h1>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Button variant="white" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
          Смотреть меню
        </Button>
        <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black" onClick={() => document.getElementById('ai-barista')?.scrollIntoView({ behavior: 'smooth' })}>
          Подобрать вкус
        </Button>
      </div>
    </div>
  </section>
);

const AboutSection: React.FC = () => (
  <section id="about" className="py-24 bg-black text-white scroll-mt-24">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <img 
            src="https://picsum.photos/id/225/600/800" 
            alt="Interior" 
            className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <div className="md:w-1/2 space-y-8">
          <h2 className="text-4xl font-serif">Философия <br/> Минимализма</h2>
          <div className="w-12 h-px bg-coffee-500"></div>
          <p className="text-stone-400 text-lg leading-relaxed">
            Мы верим, что кофе не терпит суеты. В "Noir & Brew" мы убрали все лишнее, 
            чтобы вы могли сосредоточиться на главном — вкусе зерна и моменте тишины.
          </p>
          <p className="text-stone-400 text-lg leading-relaxed">
            Наши зерна обжариваются малыми партиями, а вода проходит пятиступенчатую очистку.
            Это не просто кофе, это ритуал.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Locations: React.FC = () => (
  <section id="locations" className="py-24 bg-white scroll-mt-24">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-black pt-12">
        {[
          { city: "Москва", address: "Ул. Петровка, 12", hours: "08:00 - 22:00" },
          { city: "Санкт-Петербург", address: "Невский пр., 45", hours: "09:00 - 23:00" },
          { city: "Казань", address: "Ул. Баумана, 9", hours: "08:00 - 21:00" }
        ].map((loc, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-2xl font-serif">{loc.city}</h3>
            <p className="text-stone-600">{loc.address}</p>
            <p className="text-stone-400 text-sm font-mono">{loc.hours}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-coffee-900 text-white/80 py-12 border-t border-coffee-700">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-center md:text-left">
        <h4 className="text-xl font-serif font-bold text-white mb-2">NOIR & BREW</h4>
        <p className="text-xs text-coffee-300 tracking-wider">EST. 2024</p>
      </div>
      
      <div className="flex space-x-6">
        <a href="#" className="text-sm hover:text-white transition-colors">Instagram</a>
        <a href="#" className="text-sm hover:text-white transition-colors">Telegram</a>
        <a href="#" className="text-sm hover:text-white transition-colors">VK</a>
      </div>

      <div className="text-xs text-coffee-500 text-center md:text-right">
        &copy; 2024 Noir & Brew. All rights reserved.
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <AboutSection />
        <MenuSection />
        <AiRecommender />
        <Locations />
      </main>
      <Footer />
    </div>
  );
};

export default App;
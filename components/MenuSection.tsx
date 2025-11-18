import React from 'react';
import { MenuItem } from '../types';

const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Эспрессо Тоник",
    description: "Освежающий микс эспрессо, тоника и лайма.",
    price: 350,
    image: "https://picsum.photos/id/1060/400/500"
  },
  {
    id: 2,
    name: "Флэт Уайт",
    description: "Двойной ристретто с бархатистым молоком.",
    price: 290,
    image: "https://picsum.photos/id/113/400/500"
  },
  {
    id: 3,
    name: "V60 Эфиопия",
    description: "Альтернатива с нотами бергамота и жасмина.",
    price: 320,
    image: "https://picsum.photos/id/425/400/500"
  },
  {
    id: 4,
    name: "Матча Латте",
    description: "Японский чай высшего сорта с кокосовым молоком.",
    price: 380,
    image: "https://picsum.photos/id/326/400/500"
  }
];

export const MenuSection: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-white text-black scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-coffee-500 text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            Избранное
          </span>
          <h2 className="text-4xl md:text-5xl font-serif">Наше Меню</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-6 h-[400px] bg-stone-100">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-serif">{item.name}</h3>
                    <span className="text-coffee-900 font-medium">{item.price} ₽</span>
                </div>
                <p className="text-stone-500 text-sm line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
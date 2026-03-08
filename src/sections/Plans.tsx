import { useEffect, useRef } from 'react';
import { Clock, Users, Timer, Zap, Crown, Flame } from 'lucide-react';
import { plansStore, dailyPlansStore, elitePlansStore, type Plan } from '@/data/store';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PlansProps {
  language: string;
}

const translations: Record<string, Record<string, string>> = {
  en: {
    title: 'Dominate The Space',
    subtitle: 'Choose the protocol that fits your operational requirements. From entry-level testing to full-scale enterprise warfare.',
    daily_title: 'Daily Blasts (24h)',
    elite_title: 'Enterprise Solutions',
    btn_buy: 'Buy Now',
    btn_acquire: 'Acquire Access'
  },
  cn: {
    title: '主宰网络空间',
    subtitle: '选择适合您运营需求的协议。从入门级测试到全方位的企业级网络战。',
    daily_title: '每日爆破 (24小时)',
    elite_title: '企业解决方案',
    btn_buy: '立即购买',
    btn_acquire: '获取访问权限'
  },
  ru: {
    title: 'Доминируй в Сети',
    subtitle: 'Выберите протокол, соответствующий вашим оперативным требованиям. От начального тестирования до полномасштабного корпоративного воздействия.',
    daily_title: 'Ежедневные Залпы (24ч)',
    elite_title: 'Корпоративные Решения',
    btn_buy: 'Купить',
    btn_acquire: 'Получить Доступ'
  }
};

function PlanCard({ plan, onBuy, t }: { plan: Plan; onBuy: () => void; t: Record<string, string> }) {
  const getBorderColor = () => {
    if (plan.ultimate) return 'border-red-500/50';
    if (plan.featured) return 'border-yellow-500/50';
    if (plan.vip?.includes('VIP')) return 'border-purple-500/50';
    return 'border-white/10';
  };

  const getBadge = () => {
    if (plan.ultimate) return <div className="absolute top-4 right-4 text-xs font-bold bg-red-500/20 text-red-300 px-2 py-1 rounded">ULTIMATE</div>;
    if (plan.featured) return <div className="absolute top-4 right-4 text-xs font-bold bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">FEATURED</div>;
    if (plan.vip) return <div className="absolute top-4 right-4 text-xs font-bold bg-purple-500/20 text-purple-300 px-2 py-1 rounded">{plan.vip}</div>;
    return null;
  };

  return (
    <div className={`glass-card rounded-3xl p-8 flex flex-col relative overflow-hidden group ${getBorderColor()}`}>
      {getBadge()}
      
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Zap className="w-24 h-24" />
      </div>
      
      <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
      <div className="text-3xl font-bold mb-6">{plan.price}</div>
      
      <ul className="space-y-3 text-sm text-gray-400 mb-8 flex-1">
        <li className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-500" />
          <span>{plan.duration}</span>
        </li>
        <li className="flex items-center gap-2">
          <Users className="w-4 h-4 text-gray-500" />
          <span>{plan.concurrents}</span>
        </li>
        <li className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-gray-500" />
          <span>{plan.time}</span>
        </li>
        {plan.vip && (
          <li className="flex items-center gap-2 text-purple-400">
            <Crown className="w-4 h-4" />
            <span>{plan.vip}</span>
          </li>
        )}
      </ul>
      
      <button 
        onClick={onBuy}
        className={`block w-full py-3 rounded-xl text-center font-bold transition-all ${
          plan.ultimate 
            ? 'bg-red-500 text-white hover:bg-red-600' 
            : plan.featured 
            ? 'bg-yellow-500 text-black hover:bg-yellow-400'
            : plan.vip?.includes('VIP')
            ? 'border border-purple-500/30 text-purple-400 hover:bg-purple-500 hover:text-white'
            : 'border border-white/10 hover:bg-white hover:text-black'
        }`}
      >
        {t.btn_buy}
      </button>
    </div>
  );
}

export default function Plans({ language }: PlansProps) {
  const plans = plansStore.get();
  const dailyPlans = dailyPlansStore.get();
  const elitePlans = elitePlansStore.get();
  const t = translations[language] || translations.en;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.plan-card').forEach((card, i) => {
        gsap.from(card as Element, {
          scrollTrigger: {
            trigger: card as Element,
            start: 'top 85%',
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out'
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBuy = () => {
    window.open('https://t.me/rankflood', '_blank');
  };

  return (
    <section id="plans" ref={sectionRef} className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">{t.title}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Main Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan) => (
            <div key={plan.id} className="plan-card">
              <PlanCard plan={plan} onBuy={handleBuy} t={t} />
            </div>
          ))}
        </div>

        {/* Daily Blasts */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-6 pl-2 border-l-4 border-white">{t.daily_title}</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {dailyPlans.map((plan) => (
              <div key={plan.id} className="plan-card glass-card p-6 rounded-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <h4 className="font-bold text-lg">{plan.name}</h4>
                </div>
                <div className="text-2xl font-bold mb-4">{plan.price}</div>
                <ul className="text-sm text-gray-400 space-y-2">
                  <li>{plan.duration} / {plan.concurrents} / {plan.time}</li>
                </ul>
                <button 
                  onClick={handleBuy}
                  className="w-full mt-4 py-2 rounded-lg border border-white/10 text-center text-sm hover:bg-white hover:text-black transition-colors"
                >
                  {t.btn_buy}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Elite Plans */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {elitePlans.map((plan) => (
            <div 
              key={plan.id} 
              className={`plan-card glass-card p-8 rounded-3xl relative overflow-hidden ${
                plan.featured ? 'border-red-500/50 bg-red-950/10' : 'border-red-500/30'
              }`}
            >
              <div className={`absolute -right-10 -top-10 w-40 h-40 ${plan.featured ? 'bg-red-600/30' : 'bg-red-600/20'} blur-[60px]`}></div>
              <h3 className={`text-2xl font-bold mb-2 ${plan.featured ? 'text-red-500' : 'text-red-400'}`}>{plan.name}</h3>
              <div className="text-3xl font-bold mb-4">{plan.price} <span className="text-sm text-gray-500 font-normal">{plan.duration}</span></div>
              <p className="text-gray-400 text-sm mb-6">{plan.vip}</p>
              <div className="flex gap-2 text-sm mb-6">
                <span className="px-3 py-1 rounded bg-white/5 border border-white/10">{plan.concurrents}</span>
                <span className="px-3 py-1 rounded bg-white/5 border border-white/10">{plan.time}</span>
              </div>
              <button 
                onClick={handleBuy}
                className={`font-bold flex items-center gap-2 ${plan.featured ? 'text-red-500 hover:text-red-400' : 'text-red-400 hover:text-red-300'}`}
              >
                Contact Admin <span className="text-xl">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

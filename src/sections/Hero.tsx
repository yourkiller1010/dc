import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap, Activity, Shield, Clock } from 'lucide-react';
import { contentStore } from '@/data/store';
import gsap from 'gsap';

interface HeroProps {
  language: string;
}

const translations: Record<string, Record<string, string>> = {
  en: {
    cta_plans: 'View Plans',
    cta_proof: 'Power Proof',
    stat_l4: 'Gbps L4',
    stat_l7: 'Rq/s L7',
    stat_uptime: 'Uptime',
    stat_latency: 'ms Latency'
  },
  cn: {
    cta_plans: '查看计划',
    cta_proof: '实力证明',
    stat_l4: 'Gbps L4',
    stat_l7: '请求/秒 L7',
    stat_uptime: '正常运行时间',
    stat_latency: '毫秒延迟'
  },
  ru: {
    cta_plans: 'Тарифы',
    cta_proof: 'Доказательства',
    stat_l4: 'Гбит/с L4',
    stat_l7: 'Зап/с L7',
    stat_uptime: 'Аптайм',
    stat_latency: 'мс Задержка'
  }
};

export default function Hero({ language }: HeroProps) {
  const content = contentStore.get();
  const t = translations[language] || translations.en;
  const heroRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // GSAP animations
    const ctx = gsap.context(() => {
      gsap.from('.reveal-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToPlans = () => {
    document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={heroRef} className="min-h-screen flex flex-col items-center justify-center relative pt-20 px-4">
      <div className="text-center max-w-4xl mx-auto z-10">
        {/* Badge */}
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6 reveal-text ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-mono tracking-widest uppercase text-gray-400">{content.hero.badge}</span>
        </div>
        
        {/* Title */}
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 leading-tight reveal-text">
          <span className="block text-gradient">{content.hero.title}</span>
          <span className="block text-4xl md:text-6xl text-gray-400 font-light mt-2">{content.hero.subtitle}</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed reveal-text">
          {content.hero.description}
        </p>

        {/* CTAs */}
        <div className="flex flex-col md:flex-row gap-4 justify-center reveal-text">
          <button 
            onClick={scrollToPlans}
            className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gray-300 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative z-10 flex items-center gap-2">
              {t.cta_plans}
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
          <a 
            href="https://t.me/KillBytePowerShow" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white/5 transition-colors backdrop-blur-sm"
          >
            {t.cta_proof}
          </a>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-10 left-0 right-0 px-4">
        <div className="glass-panel rounded-2xl p-6 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center reveal-text">
          <div className="group">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-red-500" />
              <div className="text-3xl font-bold text-white">{content.stats.l4Power}<span className="text-sm text-gray-500 ml-1">{t.stat_l4}</span></div>
            </div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">L4 Power</div>
          </div>
          <div className="group">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Activity className="w-4 h-4 text-red-500" />
              <div className="text-3xl font-bold text-white">{content.stats.l7Power}<span className="text-sm text-gray-500 ml-1">{t.stat_l7}</span></div>
            </div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">L7 Power</div>
          </div>
          <div className="group">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Shield className="w-4 h-4 text-green-500" />
              <div className="text-3xl font-bold text-white">{content.stats.uptime}<span className="text-sm text-gray-500 ml-1">%</span></div>
            </div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">{t.stat_uptime}</div>
          </div>
          <div className="group">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-blue-500" />
              <div className="text-3xl font-bold text-white">{content.stats.latency}<span className="text-sm text-gray-500 ml-1">{t.stat_latency}</span></div>
            </div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">{t.stat_latency}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

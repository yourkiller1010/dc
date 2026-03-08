import { useEffect, useRef } from 'react';
import { Zap, Target, Shield, Globe } from 'lucide-react';
import { contentStore } from '@/data/store';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  language: string;
}

const translations: Record<string, Record<string, string>> = {
  en: {
    cta: 'Trust KillByte to deliver the power and precision you need to take control.',
    stat_power: '630 Gbps',
    stat_requests: '72M+',
    stat_uptime: '99.9%',
    stat_network: 'Global'
  },
  cn: {
    cta: '选择KillByte，掌握力量与精确，掌控一切。',
    stat_power: '630 Gbps',
    stat_requests: '7200万+',
    stat_uptime: '99.9%',
    stat_network: '全球'
  },
  ru: {
    cta: 'Доверьте KillByte доставить силу и точность, необходимые для контроля.',
    stat_power: '630 Гбит/с',
    stat_requests: '72M+',
    stat_uptime: '99.9%',
    stat_network: 'Глобальная'
  }
};

export default function About({ language }: AboutProps) {
  const content = contentStore.get();
  const t = translations[language] || translations.en;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-content', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.about-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Zap, value: t.stat_power, label: 'L4 Power' },
    { icon: Target, value: t.stat_requests, label: 'Rq/s L7' },
    { icon: Shield, value: t.stat_uptime, label: 'Uptime' },
    { icon: Globe, value: t.stat_network, label: 'Network' }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="about-content">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 mb-6">
              <Shield className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-400 font-medium">About Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {content.about.title}
            </h2>

            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>{content.about.description}</p>
              <p>{content.about.description2}</p>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-red-500/10 to-transparent border-l-4 border-red-500">
              <p className="text-white font-medium italic">{content.about.cta}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-4 mt-10">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <stat.icon className="w-5 h-5 text-red-500 mx-auto mb-2" />
                  <div className="font-bold text-white text-sm">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card */}
          <div className="about-card relative">
            <div className="relative rounded-3xl p-8 bg-gradient-to-br from-white/5 to-transparent border border-white/10">
              {/* Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-red-600/20 via-transparent to-red-600/20 blur-xl" />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl text-white">
                      KILL<span className="text-red-500">BYTE</span>
                    </h3>
                    <p className="text-sm text-gray-500">Elite DDoS Solutions</p>
                  </div>
                </div>

                {/* Power Metrics */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-gray-400">Layer 7 Power</span>
                    <span className="font-bold text-red-400">72M+ Rq/s</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-gray-400">Layer 4 Power</span>
                    <span className="font-bold text-red-400">630 Gbps</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-gray-400">Network Nodes</span>
                    <span className="font-bold text-red-400">Global</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-gray-400">Success Rate</span>
                    <span className="font-bold text-green-400">99.9%</span>
                  </div>
                </div>

                {/* Status */}
                <div className="mt-6 flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-green-400 text-sm font-medium">All Systems Operational</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-xl bg-gradient-to-br from-red-600/20 to-transparent border border-red-500/30 flex items-center justify-center">
              <span className="font-bold text-2xl text-red-500">#1</span>
            </div>

            <div className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <span className="text-xs text-gray-400">Since 2020</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

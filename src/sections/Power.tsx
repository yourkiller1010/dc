import { useEffect, useRef } from 'react';
import { Zap, Waves, Shield, Target, Cpu, Globe } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PowerProps {
  language: string;
}

const translations: Record<string, Record<string, string>> = {
  en: {
    title: 'Technological Supremacy',
    desc: 'We don\'t just send packets; we engineer network collapse. Our proprietary bypass techniques ensure maximum impact even against hardened targets like Cloudflare and DDoS-Guard.',
    l7_title: 'L7 Precision',
    l7_desc: '72 Million Requests Per Second capacity.',
    l4_title: 'L4 Flood',
    l4_desc: '630 Gbps raw bandwidth saturation.',
    bypass_title: 'Bypass Tech',
    bypass_desc: 'Obfuscation methods to bypass modern WAFs.',
    success_rate: 'Success Rate'
  },
  cn: {
    title: '技术霸权',
    desc: '我们不仅仅是发送数据包；我们设计网络崩溃。我们的专有绕过技术确保即使针对Cloudflare和DDoS-Guard等加固目标也能产生最大影响。',
    l7_title: 'L7 精确度',
    l7_desc: '7200万每秒请求能力。',
    l4_title: 'L4 洪水',
    l4_desc: '630 Gbps原始带宽饱和。',
    bypass_title: '绕过技术',
    bypass_desc: '绕过现代WAF的混淆方法。',
    success_rate: '成功率'
  },
  ru: {
    title: 'Технологическое Превосходство',
    desc: 'Мы не просто отправляем пакеты; мы проектируем крах сети. Наши проприетарные техники обхода гарантируют максимальное воздействие даже на защищенные цели.',
    l7_title: 'L7 Точность',
    l7_desc: '72 миллиона запросов в секунду.',
    l4_title: 'L4 Наводнение',
    l4_desc: '630 Гбит/с сырой пропускной способности.',
    bypass_title: 'Технология Обхода',
    bypass_desc: 'Методы обфускации для обхода современных WAF.',
    success_rate: 'Успешность'
  }
};

export default function Power({ language }: PowerProps) {
  const t = translations[language] || translations.en;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.power-feature', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });

      gsap.from('.power-visual', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        x: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    { icon: Zap, title: t.l7_title, desc: t.l7_desc },
    { icon: Waves, title: t.l4_title, desc: t.l4_desc },
    { icon: Shield, title: t.bypass_title, desc: t.bypass_desc }
  ];

  return (
    <section id="power" ref={sectionRef} className="py-24 px-4 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-gradient">{t.title}</h2>
            <p className="text-gray-400 mb-8 text-lg">{t.desc}</p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="power-feature flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-red-500">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-white">{feature.title}</h4>
                    <p className="text-sm text-gray-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="power-visual relative flex items-center justify-center">
            {/* Animated Circle */}
            <div className="relative w-80 h-80">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border border-white/10 animate-spin-slow" />
              
              {/* Middle Ring */}
              <div className="absolute inset-8 rounded-full border border-dashed border-white/20 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
              
              {/* Inner Ring */}
              <div className="absolute inset-16 rounded-full border border-white/5" />
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-purple-500/20 rounded-full blur-3xl" />
              
              {/* Center Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center z-10">
                  <div className="text-6xl font-bold text-white mb-2">99.9%</div>
                  <div className="text-sm text-gray-400">{t.success_rate}</div>
                </div>
              </div>

              {/* Floating Icons */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center animate-float">
                <Target className="w-5 h-5 text-red-400" />
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center animate-float" style={{ animationDelay: '0.5s' }}>
                <Cpu className="w-5 h-5 text-purple-400" />
              </div>
              <div className="absolute left-0 top-1/2 -translate-x-4 -translate-y-1/2 w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <Globe className="w-5 h-5 text-blue-400" />
              </div>
              <div className="absolute right-0 top-1/2 translate-x-4 -translate-y-1/2 w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center animate-float" style={{ animationDelay: '1.5s' }}>
                <Shield className="w-5 h-5 text-green-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

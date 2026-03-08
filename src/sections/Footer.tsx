import { Zap, MessageCircle, ExternalLink, Send } from 'lucide-react';

interface FooterProps {
  language: string;
}

const translations: Record<string, Record<string, string>> = {
  en: {
    desc: 'Authorized network stress testing services. We provide the tools necessary for infrastructure resilience validation.',
    links: 'Links',
    admin: 'Admin',
    rights: 'All rights reserved.',
    disclaimer: 'Designed for authorized testing only.',
    tagline: 'Performance without compromise. Command the network.'
  },
  cn: {
    desc: '授权的网络压力测试服务。我们提供基础设施弹性验证所需的工具。',
    links: '链接',
    admin: '管理员',
    rights: '版权所有。',
    disclaimer: '仅供授权测试使用。',
    tagline: '性能毫不妥协。主宰网络。'
  },
  ru: {
    desc: 'Авторизованные услуги стресс-тестирования сети. Мы предоставляем инструменты, необходимые для проверки устойчивости инфраструктуры.',
    links: 'Ссылки',
    admin: 'Админ',
    rights: 'Все права защищены.',
    disclaimer: 'Только для авторизованного тестирования.',
    tagline: 'Производительность без компромиссов. Командуй сетью.'
  }
};

export default function Footer({ language }: FooterProps) {
  const t = translations[language] || translations.en;
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-white/10 pt-16 pb-8 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black font-bold text-lg">
                <Zap className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl">KILLBYTE</span>
            </div>
            <p className="text-gray-500 text-sm max-w-sm mb-6">{t.desc}</p>
            
            {/* Contact Buttons */}
            <div className="flex flex-wrap gap-3">
              <a 
                href="https://t.me/KillByteSolutions" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm"
              >
                <Send className="w-4 h-4" />
                Official Channel
              </a>
              <a 
                href="https://t.me/KillBytePowerShow" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                Power Proofs
              </a>
              <a 
                href="http://t.me/KillByte_Support_Bot" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Support Bot
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4 text-white">{t.links}</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#plans" className="hover:text-white transition-colors">Plans</a></li>
              <li><a href="#power" className="hover:text-white transition-colors">Power</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            </ul>
          </div>

          {/* Admin */}
          <div>
            <h4 className="font-bold mb-4 text-white">{t.admin}</h4>
            <a 
              href="https://t.me/rankflood" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              @rankflood
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>&copy; {currentYear} KillByte Solution. {t.rights}</p>
          <p>{t.disclaimer}</p>
          <p>{t.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

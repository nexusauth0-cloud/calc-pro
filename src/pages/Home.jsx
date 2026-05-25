import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiGrid, FiRepeat, FiTool, FiClock } from 'react-icons/fi';
import LanguageSwitcher from '../components/LanguageSwitcher';

const cards = [
  { to: '/calculator', icon: FiGrid, label: 'calculator', desc: 'calcDesc', color: 'from-blue-500 to-blue-600' },
  { to: '/converter', icon: FiRepeat, label: 'converter', desc: 'convDesc', color: 'from-emerald-500 to-emerald-600' },
  { to: '/tools', icon: FiTool, label: 'tools_feat', desc: 'toolsDesc', color: 'from-purple-500 to-purple-600' },
  { to: '/history', icon: FiClock, label: 'history_feat', desc: 'histDesc', color: 'from-amber-500 to-amber-600' },
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="animate-fade-in p-1 max-w-lg mx-auto">
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-calc-text">
          <span className="text-calc-accent">Calc</span>Pro
        </h1>
        <p className="text-calc-text-sec text-sm mt-1">{t('home.subtitle')}</p>
        <div className="mt-2 flex justify-center">
          <LanguageSwitcher />
        </div>
      </div>

      <div className="grid gap-3">
        {cards.map(c => {
          const Icon = c.icon;
          return (
            <Link key={c.to} to={c.to}
              className={`block p-4 rounded-2xl bg-gradient-to-r ${c.color} text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]`}>
              <div className="flex items-center gap-3">
                <Icon className="text-2xl" />
                <div>
                  <div className="font-bold text-lg">{t(`home.${c.label}`)}</div>
                  <div className="text-white/80 text-xs">{t(`home.${c.desc}`)}</div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-calc-surface rounded-2xl text-center">
        <p className="text-calc-text-sec text-xs">{t('home.offline')}</p>
      </div>
    </div>
  );
}

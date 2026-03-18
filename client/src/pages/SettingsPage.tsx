import { useTranslation } from 'react-i18next';
import { Settings as SettingsIcon } from 'lucide-react';
import { Header } from '../components/Shared';

const SettingsPage = () => {
  const { t, i18n } = useTranslation();
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.dir = (lng === 'ku-arab') ? 'rtl' : 'ltr';
  };

  return (
    <div className="animate-in fade-in duration-500">
      <Header title={t('nav.settings')} />
      <div className="p-4">
        <section className="mb-8">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{t('settings.language')}</h2>
          <div className="space-y-2">
            {[
              { code: 'ku-latn', name: 'Kurmancî' },
              { code: 'ku-arab', name: 'سۆرانی' },
              { code: 'tr', name: 'Türkçe' },
              { code: 'en', name: 'English' }
            ].map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`w-full py-4 px-5 rounded-2xl flex justify-between items-center border transition-all ${
                  i18n.language === lang.code 
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-600 shadow-sm' 
                  : 'border-gray-100 bg-gray-50 text-gray-700'
                }`}
              >
                <span className="font-bold">{lang.name}</span>
                {i18n.language === lang.code && <div className="w-2 h-2 bg-emerald-600 rounded-full shadow-lg shadow-emerald-600/50" />}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-gray-900 p-6 text-white overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="font-bold text-lg mb-1">Kurdish Arts PWA</h3>
            <p className="text-gray-400 text-sm mb-4">Version 1.1.0 (Admin Dashboard Enabled)</p>
            <button className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold">Install App</button>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl" />
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <SettingsIcon size={120} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;

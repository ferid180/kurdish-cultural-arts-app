import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from '../components/Shared';

const API_BASE = 'http://localhost:5001/api';

const MediaPage = () => {
  const { t, i18n } = useTranslation();
  const [media, setMedia] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/media?lang=${i18n.language}`)
      .then(res => res.json())
      .then(setMedia);
  }, [i18n.language]);

  return (
    <div className="animate-in fade-in duration-500">
      <Header title={t('nav.media')} />
      <div className="p-4 grid grid-cols-2 gap-3">
        {media.map((m: any) => (
          <div key={m.id} className="aspect-square rounded-xl overflow-hidden shadow-sm border border-gray-100 relative group active:scale-95 transition-transform">
            <img src={m.url} alt={m.title} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-2">
              <p className="text-[10px] text-white font-bold line-clamp-1">{m.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaPage;

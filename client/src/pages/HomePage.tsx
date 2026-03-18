import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock } from 'lucide-react';
import { Header, Card } from '../components/Shared';

const API_BASE = 'http://localhost:5001/api';

const HomePage = () => {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState<any>({ events: [], articles: [] });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ev, ar] = await Promise.all([
          fetch(`${API_BASE}/events?lang=${i18n.language}`).then(res => res.json()),
          fetch(`${API_BASE}/articles?lang=${i18n.language}`).then(res => res.json())
        ]);
        setData({ events: ev, articles: ar });
      } catch (e) {
        console.error("Fetch failed", e);
      }
    };
    fetchData();
  }, [i18n.language]);

  return (
    <div className="animate-in fade-in duration-500">
      <Header title="Kurdish Cultural Arts" />
      <div className="p-4">
        <div className="mb-8">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{t('home.featured')}</h2>
          {data.articles[0] && (
            <Card 
              title={data.articles[0].title}
              subtitle={data.articles[0].title}
              category="Article"
              imageUrl={data.articles[0].mediaUrl}
            />
          )}
        </div>
        
        <div className="mb-8">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{t('home.latest')}</h2>
          <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar">
            {data.events.map((ev: any) => (
              <div key={ev.id} className="min-w-[200px] bg-white rounded-xl border border-gray-100 p-3 shadow-sm">
                <span className="text-[8px] font-bold text-emerald-600 uppercase">{ev.category}</span>
                <h3 className="text-sm font-bold mt-1 line-clamp-1">{ev.title}</h3>
                <div className="flex items-center mt-2 text-gray-400 text-[10px]">
                  <Clock size={10} className="mr-1" />
                  <span>{new Date(ev.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

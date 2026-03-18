import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Header, Card } from '../components/Shared';

const API_BASE = 'http://localhost:5001/api';

const EventsPage = () => {
  const { t, i18n } = useTranslation();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/events?lang=${i18n.language}`)
      .then(res => res.json())
      .then(setEvents);
  }, [i18n.language]);

  return (
    <div className="animate-in fade-in duration-500">
      <Header title={t('nav.events')} />
      <div className="p-4 space-y-4">
        {events.map((ev: any) => (
          <Card 
            key={ev.id}
            title={ev.title}
            subtitle={ev.description}
            category={ev.category}
            date={ev.date}
            location={ev.location}
            imageUrl={ev.mediaUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default EventsPage;

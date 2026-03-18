import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Header, Card } from '../components/Shared';

const API_BASE = 'http://localhost:5001/api';

const ArticlesPage = () => {
  const { t, i18n } = useTranslation();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/articles?lang=${i18n.language}`)
      .then(res => res.json())
      .then(setArticles);
  }, [i18n.language]);

  return (
    <div className="animate-in fade-in duration-500">
      <Header title={t('nav.articles')} />
      <div className="p-4 space-y-4">
        {articles.map((ar: any) => (
          <Card 
            key={ar.id}
            title={ar.title}
            subtitle={ar.content}
            category="Article"
            imageUrl={ar.mediaUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default ArticlesPage;

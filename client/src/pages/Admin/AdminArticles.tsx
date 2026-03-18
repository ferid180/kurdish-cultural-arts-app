import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

import { ArrowLeft, Save, Trash2, BookOpen, Globe, Image as ImageIcon, Plus, Settings } from 'lucide-react';

const AdminArticles = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<any>(null);
  const [activeLang, setActiveLang] = useState('en');

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ku-latn', name: 'Kurmancî' },
    { code: 'ku-arab', name: 'Sorani' },
    { code: 'tr', name: 'Türkçe' },
  ];

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/articles');
      setArticles(res.data);
    } catch (err) {
      console.error('Failed to fetch articles');
    }
  };

  const handleCreateNew = () => {
    setCurrentArticle({
      mediaUrl: '',
      translations: languages.map(l => ({ language: l.code, title: '', content: '' }))
    });
    setIsEditing(true);
  };

  const handleEdit = (article: any) => {
    const translations = languages.map(l => {
      const existing = article.translations?.find((t: any) => t.language === l.code);
      return existing || { language: l.code, title: '', content: '' };
    });
    setCurrentArticle({ ...article, translations });
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    try {
      if (currentArticle.id) {
        await axios.put(`http://localhost:5001/api/admin/articles/${currentArticle.id}`, currentArticle, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:5001/api/admin/articles', currentArticle, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setIsEditing(false);
      fetchArticles();
    } catch (err) {
      alert('Save failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure?')) return;
    const token = localStorage.getItem('adminToken');
    try {
      await axios.delete(`http://localhost:5001/api/admin/articles/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchArticles();
    } catch (err) {
      alert('Delete failed');
    }
  };

  const updateTranslation = (lang: string, field: string, value: string) => {
    setCurrentArticle({
      ...currentArticle,
      translations: currentArticle.translations.map((t: any) => 
        t.language === lang ? { ...t, [field]: value } : t
      )
    });
  };

  if (isEditing) {
    return (
      <div className="min-h-screen bg-neutral-900 text-white p-4 pb-24">
        <header className="flex items-center justify-between mb-8 sticky top-0 bg-neutral-900/80 backdrop-blur-md py-4 z-10">
          <button onClick={() => setIsEditing(false)} className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
            <ArrowLeft size={20} /> Back
          </button>
          <h1 className="text-xl font-bold">{currentArticle.id ? 'Edit Article' : 'New Article'}</h1>
          <button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-emerald-500/20">
            <Save size={18} /> Save
          </button>
        </header>

        <form className="max-w-4xl mx-auto space-y-8">
          <section className="bg-neutral-800 rounded-3xl p-6 border border-neutral-700 space-y-6">
            <h2 className="text-lg font-bold border-b border-neutral-700 pb-4 flex items-center gap-2">
                <ImageIcon size={18} className="text-emerald-400" /> Media
            </h2>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-2">Lead Image URL</label>
              <input 
                type="text" 
                value={currentArticle.mediaUrl || ''} 
                onChange={e => setCurrentArticle({...currentArticle, mediaUrl: e.target.value})}
                className="w-full bg-neutral-700/50 border border-neutral-600 rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="https://unsplash.com/..."
              />
            </div>
          </section>

          <section className="bg-neutral-800 rounded-3xl p-6 border border-neutral-700">
            <h2 className="text-lg font-bold border-b border-neutral-700 pb-4 mb-6 flex items-center gap-2">
                <Globe size={18} className="text-emerald-400" /> Translations
            </h2>
            
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
              {languages.map(l => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setActiveLang(l.code)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap border ${
                    activeLang === l.code 
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                    : 'bg-neutral-700/50 border-neutral-600 text-neutral-400 hover:border-neutral-500'
                  }`}
                >
                  {l.name}
                </button>
              ))}
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2">Title ({activeLang})</label>
                <input 
                  type="text" 
                  value={currentArticle.translations.find((t: any) => t.language === activeLang)?.title || ''}
                  onChange={e => updateTranslation(activeLang, 'title', e.target.value)}
                  className="w-full bg-neutral-700 border border-neutral-600 rounded-xl p-3 text-lg font-bold outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Enter article title..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2">Content ({activeLang})</label>
                <textarea 
                  value={currentArticle.translations.find((t: any) => t.language === activeLang)?.content || ''}
                  onChange={e => updateTranslation(activeLang, 'content', e.target.value)}
                  className="w-full bg-neutral-700 border border-neutral-600 rounded-xl p-3 h-80 outline-none focus:ring-2 focus:ring-emerald-500 resize-none font-serif"
                  placeholder="Write the article content here..."
                />
              </div>
            </div>
          </section>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-white p-4">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="text-neutral-400 hover:text-white transition-colors">
                <ArrowLeft size={24} />
            </Link>
            <h1 className="text-2xl font-bold">Manage Articles</h1>
        </div>
        <button onClick={handleCreateNew} className="bg-emerald-600 hover:bg-emerald-500 text-white p-3 rounded-2xl shadow-lg shadow-emerald-500/20">
          <Plus size={24} />
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {articles.length === 0 && (
            <div className="text-center py-20 bg-neutral-800/20 rounded-3xl border border-dashed border-neutral-800">
                <p className="text-neutral-500">No articles yet.</p>
            </div>
        )}
        {articles.map((article: any) => (
          <div key={article.id} className="bg-neutral-800 rounded-3xl p-4 border border-neutral-700 flex items-center justify-between group transition-all hover:border-neutral-500">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-neutral-700 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center text-neutral-500">
                    {article.mediaUrl ? <img src={article.mediaUrl} className="w-full h-full object-cover" /> : <BookOpen size={24} />}
                </div>
                <div>
                   <h3 className="font-bold text-lg mb-1">{article.title}</h3>
                   <span className="text-sm text-neutral-500 block">Created: {new Date(article.createdAt).toLocaleDateString()}</span>
                </div>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => handleEdit(article)}
                className="p-2 bg-neutral-700 hover:bg-neutral-600 rounded-xl transition-colors"
              >
                <Settings size={20} />
              </button>
              <button 
                onClick={() => handleDelete(article.id)}
                className="p-2 bg-red-900/30 text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminArticles;

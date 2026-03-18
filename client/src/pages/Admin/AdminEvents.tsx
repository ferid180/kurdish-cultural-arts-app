import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ArrowLeft, Save, Trash2, Calendar as CalendarIcon, MapPin, Tag, Globe, Image as ImageIcon, Plus, Settings } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const AdminEvents = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [editingEvent, setEditingEvent] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    location: '',
    category: 'Festival',
    mediaUrl: '',
    translations: {
      en: { title: '', description: '' },
      tr: { title: '', description: '' },
      'ku-latn': { title: '', description: '' },
      'ku-arab': { title: '', description: '' }
    }
  });

  const [activeLang, setActiveLang] = useState('en');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API_BASE}/events?lang=all`);
      setEvents(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = () => {
    setEditingEvent(null);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      location: '',
      category: 'Festival',
      mediaUrl: '',
      translations: {
        en: { title: '', description: '' },
        tr: { title: '', description: '' },
        'ku-latn': { title: '', description: '' },
        'ku-arab': { title: '', description: '' }
      }
    });
    setIsEditing(true);
  };

  const handleEdit = (event: any) => {
    setEditingEvent(event);
    const translations: any = { en: {}, tr: {}, 'ku-latn': {}, 'ku-arab': {} };
    event.translations.forEach((t: any) => {
      translations[t.language] = { title: t.title, description: t.description };
    });
    
    setFormData({
      date: event.date.split('T')[0],
      location: event.location,
      category: event.category,
      mediaUrl: event.mediaUrl || '',
      translations: translations
    });
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const config = { headers: { Authorization: `Bearer ${token}` } };

    try {
      if (editingEvent) {
        await axios.put(`${API_BASE}/events/${editingEvent.id}`, formData, config);
      } else {
        await axios.post(`${API_BASE}/events`, formData, config);
      }
      setIsEditing(false);
      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure?')) return;
    const token = localStorage.getItem('token');
    const config = { headers: { Authorization: `Bearer ${token}` } };
    try {
      await axios.delete(`${API_BASE}/events/${id}`, config);
      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  if (isEditing) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <header className="bg-white border-b sticky top-0 z-10 px-4 h-16 flex items-center justify-between">
          <button onClick={() => setIsEditing(false)} className="p-2 -ml-2 text-gray-400">
            <ArrowLeft size={24} />
          </button>
          <h1 className="font-bold">{editingEvent ? 'Edit Event' : 'New Event'}</h1>
          <button onClick={handleSave} className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
            <Save size={16} /> Save
          </button>
        </header>

        <div className="p-4 space-y-6 max-w-2xl mx-auto">
          {/* General Info */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">General Information</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Date</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <input 
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Category</label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm appearance-none"
                  >
                    <option>Festival</option>
                    <option>Concert</option>
                    <option>Exhibition</option>
                    <option>Workshop</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input 
                  type="text" 
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm"
                  placeholder="e.g. Amed, Paris, London"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Media URL (Image/Video)</label>
              <div className="relative">
                <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input 
                  type="url" 
                  value={formData.mediaUrl}
                  onChange={(e) => setFormData({...formData, mediaUrl: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>
          </section>

          {/* Translations */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Globe size={14} /> Translations
              </h2>
              <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
                {['en', 'ku-latn', 'ku-arab', 'tr'].map(lang => (
                  <button 
                    key={lang}
                    onClick={() => setActiveLang(lang)}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold transition-colors ${activeLang === lang ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 animate-in fade-in duration-300">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Title ({activeLang})</label>
                <input 
                  type="text" 
                  value={(formData.translations as any)[activeLang].title}
                  onChange={(e) => {
                    const newTrans = { ...formData.translations };
                    (newTrans as any)[activeLang].title = e.target.value;
                    setFormData({...formData, translations: newTrans});
                  }}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-bold"
                  placeholder="Enter title..."
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Description ({activeLang})</label>
                <textarea 
                  value={(formData.translations as any)[activeLang].description}
                  onChange={(e) => {
                    const newTrans = { ...formData.translations };
                    (newTrans as any)[activeLang].description = e.target.value;
                    setFormData({...formData, translations: newTrans});
                  }}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm min-h-[120px]"
                  placeholder="Enter description..."
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white border-b sticky top-0 z-10 px-4 h-16 flex items-center justify-between shadow-sm">
        <Link to="/admin/dashboard" className="p-2 -ml-2 text-gray-400">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="font-bold text-lg">Manage Events</h1>
        <div className="flex gap-2">
            <Link to="/admin/dashboard" className="p-2 text-gray-400"><Settings size={20}/></Link>
            <button onClick={handleCreate} className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200 active:scale-95 transition-all">
                <Plus size={24} />
            </button>
        </div>
      </header>

      <div className="p-4 space-y-3">
        {events.map(event => (
          <div key={event.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 group">
            <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
               {event.mediaUrl ? (
                   <img src={event.mediaUrl} alt="" className="w-full h-full object-cover" />
               ) : (
                   <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-50"><ImageIcon size={20}/></div>
               )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                   <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{event.category}</span>
                   <h3 className="font-bold text-gray-900 truncate pr-4">{event.translations[0]?.title || 'No Title'}</h3>
                </div>
                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleEdit(event)} className="p-2 text-blue-500"><Settings size={18} /></button>
                  <button onClick={() => handleDelete(event.id)} className="p-2 text-red-500"><Trash2 size={18} /></button>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-1 text-[10px] text-gray-400 font-medium">
                <span className="flex items-center gap-1"><CalendarIcon size={12}/> {new Date(event.date).toLocaleDateString()}</span>
                <span className="flex items-center gap-1"><MapPin size={12}/> {event.location}</span>
                <span className="flex items-center gap-1"><Globe size={12}/> {event.translations.length} langs</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminEvents;

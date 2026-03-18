import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import { Calendar, BookOpen, Image, LayoutDashboard, LogOut } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 flex flex-col md:flex-row">
      {/* Sidebar for Desktop / Header for Mobile */}
      <nav className="w-full md:w-64 bg-neutral-800 border-b md:border-b-0 md:border-r border-neutral-700 p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">Admin</h1>
            <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">Kurdish Arts</p>
          </div>
        </div>

        <div className="space-y-2">
          <Link to="/admin/events" className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-700 transition-colors text-neutral-400 hover:text-white group">
            <Calendar size={18} className="group-hover:text-emerald-500 transition-colors" />
            <span className="font-medium">Events</span>
          </Link>
          <Link to="/admin/articles" className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-700 transition-colors text-neutral-400 hover:text-white group">
            <BookOpen size={18} className="group-hover:text-emerald-500 transition-colors" />
            <span className="font-medium">Articles</span>
          </Link>
          <Link to="/media" className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-700 transition-colors text-neutral-400 hover:text-white group">
            <Image size={18} className="group-hover:text-emerald-500 transition-colors" />
            <span className="font-medium">Media Gallery</span>
          </Link>
        </div>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 p-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-colors w-full"
        >
          <LogOut size={18} />
          <span className="font-medium">Logout</span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <header className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h2>
          <p className="text-neutral-500">Manage your Kurdish Cultural Arts platform content.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard 
            title="Events" 
            count="12" 
            icon={<Calendar className="text-emerald-500" />} 
            link="/admin/events"
          />
          <DashboardCard 
            title="Articles" 
            count="8" 
            icon={<BookOpen className="text-emerald-500" />} 
            link="/admin/articles"
          />
          <DashboardCard 
            title="Visual Media" 
            count="45" 
            icon={<Image className="text-emerald-500" />} 
            link="/media"
          />
        </div>
      </main>
    </div>
  );
};

const DashboardCard = ({ title, count, icon, link }: any) => (
  <Link to={link}>
    <motion.div 
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="bg-neutral-800 border border-neutral-700 p-6 rounded-3xl group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-neutral-900 rounded-2xl group-hover:bg-emerald-500/10 transition-colors">
          {icon}
        </div>
        <span className="text-2xl font-black text-white">{count}</span>
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-neutral-500 text-sm">Tap to manage</p>
    </motion.div>
  </Link>
);

export default AdminDashboard;

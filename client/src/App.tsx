import { Suspense, cloneElement } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import MediaPage from './pages/MediaPage';
import SettingsPage from './pages/SettingsPage';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import ArticlesPage from './pages/ArticlesPage';
import AdminLogin from './pages/Admin/Login';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminEvents from './pages/Admin/AdminEvents';
import AdminArticles from './pages/Admin/AdminArticles';

import { Home, Calendar, BookOpen, Image, Settings as SettingsIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import './i18n';

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.2 }}
  >
    {children}
  </motion.div>
);

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <PageTransition>
      {children}
    </PageTransition>
  );
};

const BottomNav = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: <Home />, label: t('nav.home') },
    { path: '/events', icon: <Calendar />, label: t('nav.events') },
    { path: '/articles', icon: <BookOpen />, label: t('nav.articles') },
    { path: '/media', icon: <Image />, label: t('nav.media') },
    { path: '/settings', icon: <SettingsIcon />, label: t('nav.settings') },
  ];

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 px-2 py-2 pb-6 z-50">
      <div className="max-w-[500px] mx-auto flex justify-between items-center">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex flex-col items-center justify-center w-full py-1 transition-all ${
                isActive ? 'text-kurdish-red scale-110' : 'text-gray-400'
              }`
            }
          >
            <div className="relative">
              {cloneElement(item.icon as any, { size: 22, strokeWidth: location.pathname === item.path ? 2.5 : 2 })}
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="active-dot"
                  className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-kurdish-yellow rounded-full"
                />
              )}
            </div>
            <span className="text-[9px] mt-1 font-bold tracking-tight">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

const App = () => {
  return (
    <Router>
      <div className="pb-20 flex flex-col min-h-screen bg-[#f8f9fa]">
        <Suspense fallback={<div className="flex h-screen items-center justify-center font-bold text-kurdish-green animate-pulse">Loading...</div>}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Layout><HomePage /></Layout>} />
              <Route path="/events" element={<Layout><EventsPage /></Layout>} />
              <Route path="/articles" element={<Layout><ArticlesPage /></Layout>} />
              <Route path="/media" element={<Layout><MediaPage /></Layout>} />
              <Route path="/settings" element={<Layout><SettingsPage /></Layout>} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/events" element={<AdminEvents />} />
              <Route path="/admin/articles" element={<AdminArticles />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
        <BottomNav />
      </div>
    </Router>
  );
};

export default App;

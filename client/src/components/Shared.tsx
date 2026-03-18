
import { MapPin, Calendar as CalendarIcon, ChevronRight } from 'lucide-react';

export const Header = ({ title }: { title: string }) => (
  <header className="sticky top-0 bg-white/80 backdrop-blur-xl z-40 px-4 py-6">
    <h1 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h1>
  </header>
);

export const Card = ({ title, subtitle, category, date, location, imageUrl }: any) => (
  <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm transition-all active:scale-[0.98] group overflow-hidden">
    {imageUrl && (
      <div className="h-48 -mx-5 -mt-5 mb-4 relative overflow-hidden">
        <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-[10px] font-bold px-2 py-1 rounded-lg text-emerald-600 shadow-sm border border-emerald-500/10">
            {category}
          </span>
        </div>
      </div>
    )}
    {!imageUrl && (
        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-2 block">{category}</span>
    )}
    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">{title}</h3>
    <p className="text-gray-500 text-sm line-clamp-2 mb-4 leading-relaxed">{subtitle}</p>
    
    <div className="flex items-center justify-between mt-auto">
      <div className="flex flex-wrap gap-3">
        {date && (
          <div className="flex items-center text-[10px] text-gray-400 font-medium">
            <CalendarIcon size={12} className="mr-1 text-emerald-500/50" />
            {new Date(date).toLocaleDateString()}
          </div>
        )}
        {location && (
          <div className="flex items-center text-[10px] text-gray-400 font-medium">
            <MapPin size={12} className="mr-1 text-emerald-500/50" />
            {location}
          </div>
        )}
      </div>
      <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-all shadow-inner">
        <ChevronRight size={14} />
      </div>
    </div>
  </div>
);

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          nav: {
            home: 'Home',
            events: 'Events',
            articles: 'Articles',
            media: 'Media',
            settings: 'Settings'
          },
          home: {
            welcome: 'Welcome to Kurdish Arts',
            featured: 'Featured Content',
            latest: 'Latest Updates'
          },
          settings: {
            title: 'Settings',
            language: 'Language',
            about: 'About Kurdish Cultural Arts'
          }
        }
      },
      'ku-latn': {
        translation: {
          nav: {
            home: 'Destpêk',
            events: 'Çalakî',
            articles: 'Gotar',
            media: 'Medya',
            settings: 'Mîheng'
          },
          home: {
            welcome: 'Hûn bi xêr hatin',
            featured: 'Naveroka Bijartî',
            latest: 'Nûçeyên Dawî'
          }
        }
      },
      'ku-arab': {
        translation: {
          nav: {
            home: 'سەرەتا',
            events: 'چالاکی',
            articles: 'وتار',
            media: 'میدیا',
            settings: 'ڕێکخستن'
          },
          home: {
            welcome: 'بەخێربێن بۆ هونەری کوردی',
            featured: 'ناوەڕۆکی هەڵبژێردراو',
            latest: 'دوایین نوێکارییەکان'
          }
        }
      },
      tr: {
        translation: {
          nav: {
            home: 'Ana Sayfa',
            events: 'Etkinlikler',
            articles: 'Makaleler',
            media: 'Medya',
            settings: 'Ayarlar'
          },
          home: {
            welcome: 'Kürt Sanatına Hoş Geldiniz',
            featured: 'Öne Çıkanlar',
            latest: 'Son Güncellemeler'
          }
        }
      }
    }
  });

export default i18n;

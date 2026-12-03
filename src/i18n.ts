import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import { I18nManager } from "react-native";
export const resources = {
  en: {
    translation: {
      brand: "FRAME",
      eyebrow: "YOUR CINEMA, CURATED",
      headline: "Stories worth\nstaying in for.",
      popular: "Popular this week",
      search: "Search films",
      offline: "Showing sample films · Add a TMDB token for live data",
      loading: "Finding your next favourite…",
      empty: "No films found.",
      rating: "RATING",
      release: "RELEASE DATE",
      votes: "VOTES",
      overview: "THE STORY",
      language: "LANGUAGE",
      back: "Back",
      notRated: "Not rated",
      genres: "GENRES",
      movies: "Films",
      detail: "Film details",
      actions: "Browse the collection",
      retry: "Try again",
      year: "Year",
      source: "Powered by TMDB",
    },
  },
  de: {
    translation: {
      brand: "FRAME",
      eyebrow: "DEIN KINO, KURATIERT",
      headline: "Geschichten, für\ndie man gern bleibt.",
      popular: "Diese Woche beliebt",
      search: "Filme suchen",
      offline: "Beispielfilme · TMDB-Token für aktuelle Daten hinzufügen",
      loading: "Wir suchen deinen nächsten Lieblingsfilm …",
      empty: "Keine Filme gefunden.",
      rating: "BEWERTUNG",
      release: "ERSCHEINUNG",
      votes: "STIMMEN",
      overview: "DIE GESCHICHTE",
      language: "SPRACHE",
      back: "Zurück",
      notRated: "Ohne Bewertung",
      genres: "GENRES",
      movies: "Filme",
      detail: "Filmdetails",
      actions: "Sammlung entdecken",
      retry: "Erneut versuchen",
      year: "Jahr",
      source: "Mit Daten von TMDB",
    },
  },
  ar: {
    translation: {
      brand: "فريم",
      eyebrow: "سينماك، باختيارنا",
      headline: "حكايات تستحق\nأن تبقى لأجلها.",
      popular: "الأكثر مشاهدة هذا الأسبوع",
      search: "ابحث عن الأفلام",
      offline: "أفلام تجريبية · أضف رمز TMDB للبيانات المباشرة",
      loading: "نبحث عن فيلمك المفضل التالي…",
      empty: "لم يتم العثور على أفلام.",
      rating: "التقييم",
      release: "تاريخ الإصدار",
      votes: "التصويتات",
      overview: "القصة",
      language: "اللغة",
      back: "رجوع",
      notRated: "بلا تقييم",
      genres: "التصنيفات",
      movies: "الأفلام",
      detail: "تفاصيل الفيلم",
      actions: "تصفح المجموعة",
      retry: "حاول مجددًا",
      year: "السنة",
      source: "مدعوم من TMDB",
    },
  },
};
export async function initI18n() {
  if (!i18n.isInitialized)
    await i18n.use(initReactI18next).init({
      resources,
      lng: "en",
      fallbackLng: "en",
      interpolation: { escapeValue: false },
    });
}
export function useLocale() {
  const { t, i18n: instance } = useTranslation();
  return {
    t,
    language: instance.language,
    changeLanguage: async (lang: string) => {
      await instance.changeLanguage(lang);
      I18nManager.allowRTL(lang === "ar");
    },
  };
}

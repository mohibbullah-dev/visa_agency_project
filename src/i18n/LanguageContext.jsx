import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { deepMerge } from "./deepMerge.js";
import { en } from "./locale/en.js";
import { bn } from "./locale/bn.js";
import { zh } from "./locale/zh.js";

const STORAGE_KEY = "china-visa-lang";

export const LANGS = [
  { id: "en", short: "EN", label: "English" },
  { id: "bn", short: "বাং", label: "Bangla" },
  { id: "zh", short: "中文", label: "中文" },
];

const HTML_LANG = {
  en: "en",
  bn: "bn",
  zh: "zh-Hans",
};

const bundles = { en, bn: deepMerge(en, bn), zh: deepMerge(en, zh) };

const LanguageContext = createContext(null);

function getPath(obj, path) {
  return path.split(".").reduce((acc, key) => {
    if (acc == null) return undefined;
    return acc[key];
  }, obj);
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      if (s && bundles[s]) return s;
    } catch {
      /* ignore */
    }
    return "en";
  });

  const setLanguage = useCallback((lang) => {
    if (!bundles[lang]) return;
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, []);

  const bundle = bundles[language] ?? bundles.en;

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language] ?? "en";
    document.title = bundle.siteTitle ?? "China Visa Consultancy";
  }, [language, bundle]);

  const t = useCallback(
    (path) => {
      let v = getPath(bundle, path);
      if (v === undefined) v = getPath(bundles.en, path);
      return v;
    },
    [bundle],
  );

  const value = useMemo(
    () => ({ language, setLanguage, t, bundle }),
    [language, setLanguage, t, bundle],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}

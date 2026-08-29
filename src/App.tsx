import { lazy, Suspense, useEffect, type ReactNode } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { useLanguage } from "./context/useLanguage";
import type { Language } from "./types";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Home from "./pages/Home";

const Article = lazy(() => import("./pages/Article"));

function LangAdapter({ children }: { children: ReactNode }) {
  const { lang } = useParams<{ lang: string }>();
  const { setLanguage } = useLanguage();
  const language: Language = lang === "fr" ? "fr" : "en";

  useEffect(() => {
    setLanguage(language);
  }, [language, setLanguage]);

  return <>{children}</>;
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <div id="top" className="site">
          <SiteHeader />
          <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<Navigate to="/en" replace />} />
              <Route
                path="/:lang"
                element={
                  <LangAdapter>
                    <Home />
                  </LangAdapter>
                }
              />
              <Route
                path="/:lang/post/:slug"
                element={
                  <LangAdapter>
                    <Article />
                  </LangAdapter>
                }
              />
              <Route path="*" element={<Navigate to="/en" replace />} />
            </Routes>
          </Suspense>
          <SiteFooter />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

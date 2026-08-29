import { HashRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Home from "./pages/Home";
import Article from "./pages/Article";

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <div id="top" className="site">
          <SiteHeader />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:slug" element={<Article />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <SiteFooter />
        </div>
      </HashRouter>
    </LanguageProvider>
  );
}

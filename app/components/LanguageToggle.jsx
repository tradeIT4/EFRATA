"use client";

import { useEffect, useState } from "react";

export function useLanguage() {
  const [language, setLanguage] = useState("en");
  useEffect(() => {
    const update = () => setLanguage(document.documentElement.lang === "am" ? "am" : "en");
    update();
    window.addEventListener("languagechange", update);
    return () => window.removeEventListener("languagechange", update);
  }, []);
  return language;
}

export default function LanguageToggle() {
  const language = useLanguage();
  function selectLanguage(nextLanguage) {
    document.documentElement.lang = nextLanguage;
    localStorage.setItem("eferata-language", nextLanguage);
    window.dispatchEvent(new Event("languagechange"));
  }
  useEffect(() => {
    if (localStorage.getItem("eferata-language") === "am") selectLanguage("am");
  }, []);
  return <div className="language-toggle" role="group" aria-label="Select language">
    <button type="button" className={language === "en" ? "is-active" : ""} aria-pressed={language === "en"} onClick={() => selectLanguage("en")}><span>EN</span></button>
    <button type="button" className={language === "am" ? "is-active" : ""} aria-pressed={language === "am"} onClick={() => selectLanguage("am")}><span>አማ</span></button>
  </div>;
}

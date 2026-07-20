"use client";

import { useLanguage } from "./LanguageToggle";

export default function LocalizedText({ en, am, as: Tag = "span" }) {
  return <Tag data-localized-text>{useLanguage() === "am" ? am : en}</Tag>;
}

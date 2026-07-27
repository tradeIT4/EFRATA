import "./globals.css";
import MotionEffects from "./components/MotionEffects";
import SiteFooter from "./components/SiteFooter";
import AmharicTranslator from "./components/AmharicTranslator";

export const metadata = {
  title: "EFERATA IMPORT EXPORT PLC | Ethiopian Export Company",
  description:
    "EFERATA IMPORT EXPORT PLC connects Ethiopian Agricultural Products, Oil Seeds Export, Frankincense Export, and Agricultural Commodities to Global Export and International Trade markets.",
  keywords: [
    "Ethiopian Export Company",
    "Import Export PLC",
    "Oil Seeds Export",
    "Frankincense Export",
    "Agricultural Products",
    "International Trade",
    "Global Export",
    "Agricultural Commodities",
  ],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

const languageScript = `try{var l=localStorage.getItem('eferata-language');if(l==='am')document.documentElement.lang='am'}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body><script dangerouslySetInnerHTML={{ __html: languageScript }} />{children}<SiteFooter /><AmharicTranslator /><MotionEffects /></body>
    </html>
  );
}

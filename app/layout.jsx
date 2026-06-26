import "./globals.css";
import MotionEffects from "./components/MotionEffects";
import SiteFooter from "./components/SiteFooter";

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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<SiteFooter /><MotionEffects /></body>
    </html>
  );
}

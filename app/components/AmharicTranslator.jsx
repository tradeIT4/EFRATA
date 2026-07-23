"use client";

import { useEffect } from "react";

const translations = new Map([
  ["Home", "መነሻ"], ["Services", "አገልግሎቶች"], ["Products", "ምርቶች"], ["About", "ስለ እኛ"], ["Contact", "ያግኙን"],
  ["Get Export Quote", "የወጪ ንግድ ዋጋ ይጠይቁ"], ["Get Quote", "ዋጋ ይጠይቁ"], ["Contact Our Team", "ቡድናችንን ያግኙ"],
  ["Buyer Assurance", "ለገዢዎች የጥራት ማረጋገጫ"], ["Quality", "ጥራት"], ["Farm to port controls", "ከእርሻ እስከ ወደብ የጥራት ቁጥጥር"],
  ["Global Export Route", "ዓለም አቀፍ የወጪ ንግድ መስመር"], ["Ready for Buyers", "ለገዢዎች ዝግጁ"], ["Ethiopia", "ኢትዮጵያ"], ["Global Markets", "ዓለም አቀፍ ገበያዎች"],
  ["Export Inquiry", "የወጪ ንግድ ጥያቄ"], ["Seed Exports & Frankincense", "የዘር ምርቶችና ዕጣን ወጪ ንግድ"], ["Export quote and buyer support available", "የዋጋ ማቅረቢያና የገዢ ድጋፍ ይገኛል"],
  ["Established", "የተመሠረተበት"], ["Export Services", "የወጪ ንግድ አገልግሎቶች"], ["Featured Products", "ተመራጭ ምርቶች"], ["Global", "ዓለም አቀፍ"], ["Trade Focus", "የንግድ ትኩረት"],
  ["Import Export PLC Services", "የኢምፖርት ኤክስፖርት አ.ማ. አገልግሎቶች"], ["Export Trade Services", "የወጪ ንግድ አገልግሎቶች"],
  ["EFERATA IMPORT EXPORT PLC supplies Agricultural Commodities and coordinates Global Export opportunities for international buyers.", "ኤፍራታ ኢምፖርት ኤክስፖርት አ.ማ. የግብርና ምርቶችን በማቅረብ ለዓለም አቀፍ ገዢዎች የወጪ ንግድ ዕድሎችን ያስተባብራል።"],
  ["Oil Seeds Export", "የቅባት እህሎች ወጪ ንግድ"], ["Premium Ethiopian oil seeds prepared for Global Export and International Trade.", "ለዓለም አቀፍ ንግድ የተዘጋጁ ጥራት ያላቸው የኢትዮጵያ ቅባት እህሎች።"],
  ["Frankincense Export", "የዕጣን ወጪ ንግድ"], ["Natural frankincense sourced for buyers seeking reliable Ethiopian Export Company partners.", "አስተማማኝ የኢትዮጵያ አቅራቢ ለሚፈልጉ ገዢዎች በጥንቃቄ የተመረጠ የተፈጥሮ ዕጣን።"],
  ["Agricultural Commodities", "የግብርና ምርቶች"], ["Quality Agricultural Products and Agricultural Commodities for international buyers.", "ለዓለም አቀፍ ገዢዎች ጥራት ያላቸው የግብርና ምርቶች።"],
  ["International Supply & Distribution", "ዓለም አቀፍ አቅርቦትና ስርጭት"], ["Coordinated supply channels connecting Ethiopian producers with global markets.", "የኢትዮጵያ አምራቾችን ከዓለም ገበያዎች ጋር የሚያገናኙ የተቀናጁ የአቅርቦት መስመሮች።"],
  ["Professional Import Export PLC services focused on documentation, reliability, and trade support.", "በሰነድ ዝግጅት፣ አስተማማኝነትና የንግድ ድጋፍ ላይ ያተኮረ ሙያዊ አገልግሎት።"], ["Global Logistics Coordination", "ዓለም አቀፍ የሎጂስቲክስ ማስተባበር"], ["End-to-end coordination for smooth international movement of export products.", "የወጪ ምርቶች በቀላሉ እንዲጓጓዙ ከጫፍ እስከ ጫፍ የሚሰጥ የማስተባበር አገልግሎት።"],
  ["Featured Export Products", "ተመራጭ የወጪ ንግድ ምርቶች"], ["Premium Ethiopian Export Products", "ጥራት ያላቸው የኢትዮጵያ የወጪ ምርቶች"],
  ["Premium Ethiopian Sesame Seeds, Soybeans, Sunflower Seeds, Niger Seeds, Frankincense, and Agricultural Commodities selected for quality, consistency, and sustainable trade.", "በጥራት፣ በወጥነትና በዘላቂ ንግድ መርህ የተመረጡ የኢትዮጵያ ሰሊጥ፣ አኩሪ አተር፣ የሱፍ ዘር፣ ኑግ፣ ዕጣንና ሌሎች የግብርና ምርቶች።"],
  ["Sesame Seeds, Soybeans, Sunflower Seeds, Niger Seeds, Frankincense, and Agricultural Commodities for International Trade.", "ለዓለም አቀፍ ንግድ የሚቀርቡ ሰሊጥ፣ አኩሪ አተር፣ የሱፍ ዘር፣ ኑግ፣ ዕጣንና ሌሎች የግብርና ምርቶች።"],
  ["Sesame Seeds", "ሰሊጥ"], ["Soybeans", "አኩሪ አተር"], ["Sunflower Seeds", "የሱፍ ዘር"], ["Niger Seeds", "ኑግ"], ["Frankincense", "ዕጣን"], ["Featured Product", "ተመራጭ ምርት"], ["Export Product", "የወጪ ንግድ ምርት"], ["Read product details", "የምርቱን ዝርዝር ይመልከቱ"], ["Ask about this product", "ስለዚህ ምርት ይጠይቁ"], ["Note:", "ማስታወሻ፦"],
  ["Premium sesame seeds prepared for export buyers and international Agricultural Commodities trade.", "ለውጭ ገዢዎችና ለዓለም አቀፍ የግብርና ምርት ንግድ የተዘጋጀ ጥራት ያለው ሰሊጥ።"], ["Cleaned and selected for food processors, wholesalers, and long-term import partners.", "ለምግብ አቀነባባሪዎች፣ ለጅምላ ነጋዴዎችና ለረጅም ጊዜ አጋሮች ተጣርቶና ተመርጦ የቀረበ።"],
  ["Reliable soybean export supply for food processing, distribution, and Global Export markets.", "ለምግብ ማቀነባበሪያ፣ ለስርጭትና ለዓለም ገበያ የሚቀርብ አስተማማኝ የአኩሪ አተር አቅርቦት።"], ["Suitable for processing, animal feed supply chains, and bulk international purchasing.", "ለማቀነባበር፣ ለእንስሳት መኖ አቅርቦትና ለዓለም አቀፍ የጅምላ ግዢ ተስማሚ።"],
  ["Quality sunflower seeds sourced for international buyers seeking trusted Ethiopian export partners.", "ታማኝ የኢትዮጵያ አቅራቢ ለሚፈልጉ ዓለም አቀፍ ገዢዎች የተመረጠ ጥራት ያለው የሱፍ ዘር።"], ["Prepared for buyers who need consistent sourcing, clear documentation, and repeat supply.", "ወጥ የሆነ አቅርቦት፣ ግልጽ ሰነድና ተደጋጋሚ ግዢ ለሚፈልጉ ገዢዎች የተዘጋጀ።"],
  ["Selected Niger seeds supplied through dependable Import Export PLC trade channels.", "በአስተማማኝ የንግድ መስመር የሚቀርብ በጥንቃቄ የተመረጠ ኑግ።"], ["A high-demand oil seed product handled with export-focused selection and packing support.", "ከፍተኛ ፍላጎት ያለው፣ ለወጪ ንግድ ተስማሚ በሆነ ምርጫና ማሸግ የሚዘጋጅ የቅባት እህል።"],
  ["Natural frankincense export products selected for quality, consistency, and trusted sourcing.", "በጥራት፣ በወጥነትና በታማኝ ምንጭ የተመረጠ የተፈጥሮ ዕጣን።"], ["Sourced for incense, fragrance, wellness, and specialty natural product markets.", "ለዕጣን፣ ለሽቶ፣ ለጤና እንክብካቤና ለልዩ የተፈጥሮ ምርቶች ገበያ የሚቀርብ።"],
  ["Sourced Ethiopian Agricultural Commodities prepared for reliable Global Export.", "ለአስተማማኝ ዓለም አቀፍ ወጪ ንግድ የተዘጋጁ የኢትዮጵያ የግብርና ምርቶች።"], ["Flexible commodity sourcing support for buyers looking beyond a single product category.", "ከአንድ የምርት ዓይነት በላይ ለሚፈልጉ ገዢዎች ተለዋዋጭ የምርት ማፈላለግ ድጋፍ።"],
  ["Why Choose Us", "ለምን እኛን ይመርጣሉ?"], ["Trusted International Trade Partner", "ታማኝ ዓለም አቀፍ የንግድ አጋር"], ["Export Categories", "የወጪ ምርት ምድቦች"], ["Buyer Network", "የገዢዎች መረብ"],
  ["Premium Quality Products", "ከፍተኛ ጥራት ያላቸው ምርቶች"], ["Reliable Global Supply Chain", "አስተማማኝ ዓለም አቀፍ የአቅርቦት ሰንሰለት"], ["Competitive Pricing", "ተወዳዳሪ ዋጋ"], ["Sustainable Business Practices", "ዘላቂ የንግድ አሠራር"], ["Customer-Focused Service", "ለደንበኛ ቅድሚያ የሚሰጥ አገልግሎት"],
  ["Carefully selected agricultural and natural products prepared for export buyers.", "ለውጭ ገዢዎች በጥንቃቄ ተመርጠው የተዘጋጁ የግብርናና የተፈጥሮ ምርቶች።"], ["Coordinated sourcing, export handling, and logistics support for international delivery.", "ለዓለም አቀፍ አቅርቦት የተቀናጀ ምርት ማፈላለግ፣ የወጪ ንግድ አያያዝና የሎጂስቲክስ ድጋፍ።"], ["Fair export pricing built for long-term supplier and buyer relationships.", "ለረጅም ጊዜ የአቅራቢና የገዢ ግንኙነት የሚመች ፍትሐዊ ዋጋ።"], ["Professional Import Export PLC service with integrity, reliability, and clear communication.", "በታማኝነት፣ በአስተማማኝነትና በግልጽ ግንኙነት የሚሰጥ ሙያዊ አገልግሎት።"], ["Responsible trade focused on local producers, quality sourcing, and durable partnerships.", "በአካባቢ አምራቾች፣ በጥራት ምርጫና በዘላቂ አጋርነት ላይ ያተኮረ ኃላፊነት ያለው ንግድ።"], ["Fast quote support, responsive communication, and practical buyer assistance.", "ፈጣን የዋጋ ማቅረቢያ፣ ቀልጣፋ ግንኙነትና ተግባራዊ የገዢ ድጋፍ።"],
  ["About EFERATA", "ስለ ኤፍራታ"], ["About EFERATA IMPORT EXPORT PLC", "ስለ ኤፍራታ ኢምፖርት ኤክስፖርት አ.ማ."], ["Mission", "ተልዕኮ"], ["Vision", "ራዕይ"], ["Core Values", "ዋና እሴቶቻችን"], ["Quality, Integrity, Sustainability", "ጥራት፣ ታማኝነት፣ ዘላቂነት"], ["Integrity", "ታማኝነት"], ["Professionalism", "ሙያዊነት"], ["Customer Satisfaction", "የደንበኛ እርካታ"], ["Sustainability", "ዘላቂነት"], ["Reliability", "አስተማማኝነት"],
  ["To supply high-quality agricultural and natural products to global markets while creating value for customers, suppliers, and communities.", "ጥራት ያላቸውን የግብርናና የተፈጥሮ ምርቶች ለዓለም ገበያ በማቅረብ ለደንበኞች፣ ለአቅራቢዎችና ለማኅበረሰቡ እሴት መፍጠር።"], ["To become a trusted and leading import-export company recognized for excellence, integrity, and sustainable trade practices worldwide.", "በላቀ አገልግሎት፣ በታማኝነትና በዘላቂ የንግድ አሠራር በዓለም የሚታወቅ ታማኝና መሪ የኢምፖርት ኤክስፖርት ድርጅት መሆን።"],
  ["Achievements", "ስኬቶች"], ["Building Export Opportunities", "የወጪ ንግድ ዕድሎችን መፍጠር"], ["Expanding international operations", "ዓለም አቀፍ ሥራዎቻችንን በማስፋት ላይ"], ["Building strong relationships with local suppliers", "ከአካባቢ አቅራቢዎች ጋር ጠንካራ ግንኙነት መገንባት"], ["Establishing partnerships with global buyers", "ከዓለም አቀፍ ገዢዎች ጋር አጋርነት መመሥረት"], ["CEO Message", "የዋና ሥራ አስፈጻሚው መልዕክት"],
  ["Buyer Information", "የገዢዎች መረጃ"], ["Frequently Asked Questions", "ተደጋጋሚ ጥያቄዎች"], ["Ask another question", "ሌላ ጥያቄ ይጠይቁ"], ["Sample Customer Feedback", "የደንበኛ አስተያየት ናሙና"], ["Testimonials", "የደንበኞች አስተያየት"], ["Sample testimonial", "የአስተያየት ናሙና"],
  ["Industry Insights", "የዘርፉ ግንዛቤዎች"], ["Practical Guidance for Global Buyers", "ለዓለም አቀፍ ገዢዎች ተግባራዊ መመሪያ"], ["Quality & Standards", "ጥራትና ደረጃዎች"], ["Trade Guidance", "የንግድ መመሪያ"], ["Logistics", "ሎጂስቲክስ"], ["Discuss this topic with our team", "ስለዚህ ጉዳይ ከቡድናችን ጋር ይወያዩ"],
  ["Start an Export Inquiry", "የወጪ ንግድ ጥያቄ ያቅርቡ"], ["Full name", "ሙሉ ስም"], ["Email address", "ኢሜይል አድራሻ"], ["Phone / WhatsApp", "ስልክ / ዋትስአፕ"], ["Inquiry subject", "የጥያቄው ርዕስ"], ["Message", "መልዕክት"], ["Send inquiry", "ጥያቄውን ይላኩ"], ["Sending inquiry...", "ጥያቄው በመላክ ላይ..."],
  ["Quick Links", "ፈጣን አገናኞች"], ["Export Products", "የወጪ ንግድ ምርቶች"], ["Get export quote", "የወጪ ንግድ ዋጋ ይጠይቁ"], ["Global Export Support", "ዓለም አቀፍ የወጪ ንግድ ድጋፍ"], ["Copyright 2026 EFERATA IMPORT EXPORT PLC", "የቅጂ መብት 2026 ኤፍራታ ኢምፖርት ኤክስፖርት አ.ማ."], ["Quality | Integrity | Sustainable Trade", "ጥራት | ታማኝነት | ዘላቂ ንግድ"],
  ["Our website goals are to showcase products, generate international business leads, build trust, promote export opportunities, and make contact easy.", "የድረ ገጻችን ዓላማ ምርቶቻችንን ማስተዋወቅ፣ ዓለም አቀፍ የንግድ ግንኙነቶችን መፍጠር፣ እምነትን መገንባትና ግንኙነትን ቀላል ማድረግ ነው።"],
  ["Global Export", "ዓለም አቀፍ ወጪ ንግድ"], ["Reliable routes for international buyers", "ለዓለም አቀፍ ገዢዎች አስተማማኝ መስመሮች"], ["From Ethiopian producers to international markets with professional coordination.", "ከኢትዮጵያ አምራቾች እስከ ዓለም ገበያዎች በሙያዊ ቅንጅት።"],
  ["EFERATA IMPORT EXPORT PLC connects Ethiopian agricultural producers with international markets through integrity, professionalism, sustainability, and long-term partnerships.", "ኤፍራታ ኢምፖርት ኤክስፖርት አ.ማ. በታማኝነት፣ በሙያዊነት፣ በዘላቂነትና በረጅም ጊዜ አጋርነት የኢትዮጵያ አምራቾችን ከዓለም ገበያዎች ጋር ያገናኛል።"],
  ["Professional services for Ethiopian Agricultural Products, Agricultural Commodities, and Global Export opportunities.", "ለኢትዮጵያ የግብርና ምርቶችና ለዓለም አቀፍ የወጪ ንግድ ዕድሎች የሚሰጡ ሙያዊ አገልግሎቶች።"],
  ["Clear answers about our products, quality standards, trade terms, and bulk export inquiries.", "ስለ ምርቶቻችን፣ የጥራት ደረጃዎች፣ የንግድ ውሎችና የጅምላ ወጪ ንግድ ጥያቄዎች ግልጽ መልሶች።"],
  ["Demonstration content for layout review. Replace these samples with verified customer statements before publishing.", "ይህ ይዘት የገጽ አቀማመጡን ለመገምገም የቀረበ ናሙና ነው። ከማተምዎ በፊት በተረጋገጡ የደንበኛ አስተያየቶች ይተኩት።"],
  ["Explore quality, payment, and logistics considerations for sourcing Ethiopian agricultural commodities.", "የኢትዮጵያ የግብርና ምርቶችን ሲገዙ ስለ ጥራት፣ ክፍያና ሎጂስቲክስ ሊታሰቡ የሚገቡ ጉዳዮችን ይመልከቱ።"],
  ["Contact EFERATA IMPORT EXPORT PLC for Oil Seeds Export, Frankincense Export, Agricultural Products, and International Trade opportunities.", "ስለ ቅባት እህሎች፣ ዕጣን፣ የግብርና ምርቶችና ዓለም አቀፍ የንግድ ዕድሎች ኤፍራታን ያግኙ።"],
  ["Ethiopian import-export partner supplying selected agricultural products, oil seeds, frankincense, and export coordination for global buyers.", "የተመረጡ የግብርና ምርቶችን፣ የቅባት እህሎችንና ዕጣንን የሚያቀርብ የኢትዮጵያ የንግድ አጋር።"],
  ["Your inquiry has been received. Our export team will review your requirements and respond as soon as possible.", "እናመሰግናለን። ጥያቄዎ በተሳካ ሁኔታ ተልኳል።"], ["The email form is not configured yet. Please try again shortly.", "የኢሜይል ቅጹ ገና አልተዋቀረም። እባክዎ ትንሽ ቆይተው ይሞክሩ።"],  ["EFERATA IMPORT EXPORT PLC connects Ethiopian agricultural producers with international markets by supplying premium-quality agricultural and natural products. Our company focuses on integrity, professionalism, sustainability, and long-term partnerships with buyers worldwide.", "ኤፍራታ ኢምፖርት ኤክስፖርት አ.ማ. ጥራት ያላቸውን የግብርናና የተፈጥሮ ምርቶች በማቅረብ የኢትዮጵያ አምራቾችን ከዓለም ገበያዎች ጋር ያገናኛል። ድርጅታችን በታማኝነት፣ በሙያዊነት፣ በዘላቂነትና በረጅም ጊዜ አጋርነት ላይ ያተኩራል።"],
  ["Established on January 1, 2026, the company specializes in importing and exporting agricultural and natural products while connecting local producers with international buyers.", "ድርጅቱ ጥር 1 ቀን 2026 የተመሠረተ ሲሆን፣ የግብርናና የተፈጥሮ ምርቶች ገቢና ወጪ ንግድ ላይ በመሰማራት የአካባቢ አምራቾችን ከዓለም አቀፍ ገዢዎች ጋር ያገናኛል።"],
  ["\"We are committed to providing quality products and building long-term partnerships through trust, reliability, and excellent service.\"", "‹‹ጥራት ያላቸውን ምርቶች ለማቅረብና በታማኝነት፣ በአስተማማኝነትና በላቀ አገልግሎት የረጅም ጊዜ አጋርነትን ለመገንባት ቁርጠኞች ነን።››"],
  ["Sample International Buyer", "ዓለም አቀፍ ገዢ ናሙና"], ["Sample Distribution Partner", "የስርጭት አጋር ናሙና"], ["Sample Procurement Manager", "የግዥ ኃላፊ ናሙና"], ["Sample Trade Partner", "የንግድ አጋር ናሙና"],
  ["Agricultural commodities buyer", "የግብርና ምርቶች ገዢ"], ["Wholesale distribution partner", "የጅምላ ስርጭት አጋር"], ["Food supply procurement", "የምግብ አቅርቦት ግዥ"], ["Import and export partner", "የገቢና ወጪ ንግድ አጋር"], ["International market", "ዓለም አቀፍ ገበያ"], ["Global market", "ዓለም ገበያ"],
  ["The team communicated product specifications clearly and provided helpful guidance throughout the export inquiry process.", "ቡድኑ የምርቶቹን ዝርዝር በግልጽ አስረድቶ፣ በወጪ ንግድ ጥያቄው ሂደት ሁሉ ጠቃሚ መመሪያ ሰጥቷል።"],
  ["Eferata's focus on quality documentation and responsive communication made the sourcing discussion straightforward.", "ኤፍራታ ለጥራት ሰነዶችና ለቀልጣፋ ግንኙነት የሚሰጠው ትኩረት የግዥ ውይይቱን ቀላል አድርጎታል።"],
  ["We appreciated the detailed product information, transparent process, and attention given to our bulk-order requirements.", "የቀረበልንን ዝርዝር የምርት መረጃ፣ ግልጽ አሠራርና ለጅምላ ትዕዛዛችን የተሰጠውን ትኩረት አድንቀናል።"],
  ["The company presented a professional approach to Ethiopian agricultural sourcing, logistics planning, and buyer support.", "ድርጅቱ የኢትዮጵያ የግብርና ምርቶችን በማፈላለግ፣ በሎጂስቲክስ ዕቅድና በገዢ ድጋፍ ረገድ ሙያዊ አቀራረብ አሳይቷል።"],
  ["How Ethiopian agricultural exports are prepared for global markets", "የኢትዮጵያ የግብርና የወጪ ምርቶች ለዓለም ገበያ እንዴት ይዘጋጃሉ?"], ["An overview of sourcing, cleaning, grading, documentation, and quality checks from farm to port.", "ከእርሻ እስከ ወደብ ያለው የምርት ማፈላለግ፣ ማጽዳት፣ ደረጃ መስጠት፣ ሰነድ ማዘጋጀትና የጥራት ፍተሻ አጭር ማብራሪያ።"],
  ["Understanding secure payment terms for commodity exports", "ለምርት ወጪ ንግድ ደህንነቱ የተጠበቀ የክፍያ ሁኔታን መረዳት"], ["A buyer-focused introduction to Letters of Credit and approved banking instruments used in international trade.", "በዓለም አቀፍ ንግድ ስለሚጠቀሙባቸው የብድር ማረጋገጫዎችና የተፈቀዱ የባንክ መሣሪያዎች ለገዢዎች የተዘጋጀ መግቢያ።"],
  ["Planning reliable bulk shipments from Ethiopia", "ከኢትዮጵያ የሚነሳ አስተማማኝ የጅምላ ጭነት ማቀድ"], ["Key considerations for order specifications, export documentation, timelines, and international logistics coordination.", "ለትዕዛዝ ዝርዝር፣ ለወጪ ንግድ ሰነዶች፣ ለጊዜ ሰሌዳና ለዓለም አቀፍ ሎጂስቲክስ ቅንጅት ሊታሰቡ የሚገቡ ዋና ጉዳዮች።"],
  ["Ethiopian import-export partner supplying selected agricultural products, oil seeds,", "የተመረጡ የግብርና ምርቶችንና የቅባት እህሎችን የሚያቀርብ"], ["frankincense, and export coordination for global buyers.", "እንዲሁም ዕጣንና የወጪ ንግድ ቅንጅት ለዓለም ገዢዎች የሚሰጥ የኢትዮጵያ አጋር።"],
  ["Contact", "ያግኙን"], ["Telegram: +251 918 666 779", "ቴሌግራም፦ +251 918 666 779"], ["WhatsApp: +251 988 867 778", "ዋትስአፕ፦ +251 988 867 778"],
  ["EmailJS rejected the request. Check the template recipient and allowed origins in EmailJS.", "የኢሜይል አገልግሎቱ ጥያቄውን አልተቀበለም። ተቀባዩንና የተፈቀዱ መነሻ አድራሻዎችን ያረጋግጡ።"],
  ["EFERATA home", "የኤፍራታ መነሻ ገጽ"], ["EFERATA IMPORT EXPORT PLC home", "የኤፍራታ ኢምፖርት ኤክስፖርት መነሻ ገጽ"], ["Select language", "ቋንቋ ይምረጡ"], ["Primary navigation", "ዋና መዳረሻ"], ["Mobile navigation", "የሞባይል መዳረሻ"], ["Toggle navigation menu", "የመዳረሻ ምናሌውን ይክፈቱ ወይም ይዝጉ"], ["Site footer", "የድረ ገጹ ግርጌ"], ["Footer quick links", "የግርጌ ፈጣን አገናኞች"], ["Footer product links", "የግርጌ የምርት አገናኞች"],  ["Export company dashboard preview", "የወጪ ንግድ መረጃ ማሳያ"],
  ["Ethiopian Export Company", "የኢትዮጵያ የወጪ ንግድ ድርጅት"],
  ["EFERATA", "ኤፍራታ"],
  ["IMPORT EXPORT", "ኢምፖርት ኤክስፖርት"],
  ["Connecting Ethiopian Agricultural Products to Global Markets through quality, reliability, sustainability, and customer-focused International Trade.", "ጥራትን፣ አስተማማኝነትን፣ ዘላቂነትንና ለደንበኛ ቅድሚያ የሚሰጥ አገልግሎትን በማስቀደም፣ የኢትዮጵያ የግብርና ምርቶችን ከዓለም አቀፍ ገበያዎች ጋር እናገናኛለን።"],]);

function translated(value) {
  return translations.get(value.trim());
}

export default function AmharicTranslator() {
  useEffect(() => {
    const originalText = new WeakMap();
    const originalAttributes = new WeakMap();
    let translating = false;

    function applyLanguage() {
      if (translating) return;
      translating = true;
      const isAmharic = document.documentElement.lang === "am";
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement?.closest("script, style, [data-localized-text]")) continue;
        if (!originalText.has(node)) originalText.set(node, node.nodeValue);
        const source = originalText.get(node);
        const target = translated(source);
        const leading = source.match(/^\s*/)?.[0] || "";
        const trailing = source.match(/\s*$/)?.[0] || "";
        const nextValue = isAmharic && target ? `${leading}${target}${trailing}` : source;
        if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
      }
      document.querySelectorAll("[aria-label], [title], [alt], [placeholder]").forEach((element) => {
        if (!originalAttributes.has(element)) originalAttributes.set(element, {});
        const saved = originalAttributes.get(element);
        ["aria-label", "title", "alt", "placeholder"].forEach((name) => {
          if (!element.hasAttribute(name)) return;
          if (!(name in saved)) saved[name] = element.getAttribute(name);
          const target = translated(saved[name]);
          const nextValue = isAmharic && target ? target : saved[name];
          if (element.getAttribute(name) !== nextValue) element.setAttribute(name, nextValue);
        });
      });
      translating = false;
    }

    applyLanguage();
    const observer = new MutationObserver(applyLanguage);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.addEventListener("languagechange", applyLanguage);
    return () => {
      observer.disconnect();
      window.removeEventListener("languagechange", applyLanguage);
    };
  }, []);

  return null;
}
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'ta' | 'pa' | 'as';

export const languageLabels: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी',
  ta: 'தமிழ்',
  pa: 'ਪੰਜਾਬੀ',
  as: 'অসমীয়া',
};

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.howItWorks': 'How It Works',
    'nav.browseEquipment': 'Browse Equipment',
    'nav.listEquipment': 'List Equipment',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',

    // Hero
    'hero.badge': 'The #1 Farm Equipment Platform',
    'hero.title1': 'Empowering Farmers, ',
    'hero.title2': 'Together',
    'hero.subtitle': 'Reliable agricultural equipment rentals to help your farm thrive. Trusted by thousands of local farmers across the region.',
    'hero.cta1': 'Browse Equipment',
    'hero.cta2': 'How it Works',

    // Features
    'features.title1': 'Built on ',
    'features.title2': 'Trust',
    'features.subtitle': 'We provide more than just machinery; we provide a partnership you can count on for every harvest season. Our commitment is to grow alongside you.',
    'features.support.title': '24/7 Support',
    'features.support.desc': 'Our experts are always available to keep your operations running smoothly, day or night.',
    'features.verified.title': 'Verified Equipment',
    'features.verified.desc': 'Every machine undergoes a rigorous 50-point safety and performance check before every rental.',
    'features.delivery.title': 'Doorstep Delivery',
    'features.delivery.desc': 'We bring the heavy lifting to you, ensuring timely delivery directly to your field or farmhouse.',

    // Equipment
    'equipment.title': 'Our Machinery Fleet',
    'equipment.subtitle': 'High-performance tools for every stage of farming.',
    'equipment.viewAll': 'View All Equipment',
    'equipment.available': 'Available Now',
    'equipment.highDemand': 'High Demand',
    'equipment.perDay': 'per day',
    'equipment.rentNow': 'Rent Now',
    'equipment.tractor.name': 'Modern Tractor',
    'equipment.tractor.desc': 'High-performance 50HP tractor with multiple attachments for versatile farming needs.',
    'equipment.harvester.name': 'Power Harvester',
    'equipment.harvester.desc': 'Efficient grain processing for large-scale harvests. Save time and reduce manual labor.',
    'equipment.tiller.name': 'Rotary Tiller',
    'equipment.tiller.desc': 'Perfect for soil preparation, weed control, and ensuring your field is ready for planting.',

    // CTA
    'cta.title': 'Join 10,000+ Happy Farmers Across India',
    'cta.subtitle': 'We believe in farming for the future. Our community is built on mutual respect and the shared goal of agricultural excellence.',
    'cta.button': 'Start Your First Rental',

    // Footer
    'footer.about': 'Abo ut',
    'footer.contact': 'Contact',
    'footer.faq': 'FAQ',
    'footer.rights': 'AgriRent. All rights reserved.',
  },

  hi: {
    'nav.home': 'होम',
    'nav.howItWorks': 'कैसे काम करता है',
    'nav.browseEquipment': 'उपकरण देखें',
    'nav.listEquipment': 'उपकरण सूचीबद्ध करें',
    'nav.login': 'लॉगिन',
    'nav.signup': 'साइन अप',

    'hero.badge': '#1 कृषि उपकरण प्लैटफ़ॉर्म',
    'hero.title1': 'किसानों को सशक्त बनाना, ',
    'hero.title2': 'एक साथ',
    'hero.subtitle': 'आपके खेत को समृद्ध बनाने के लिए विश्वसनीय कृषि उपकरण किराये पर। क्षेत्र भर के हजारों स्थानीय किसानों द्वारा विश्वसनीय।',
    'hero.cta1': 'उपकरण देखें',
    'hero.cta2': 'कैसे काम करता है',

    'features.title1': '',
    'features.title2': 'विश्वास',
    'features.subtitle': 'हम केवल मशीनरी ही नहीं, बल्कि एक साझेदारी प्रदान करते हैं जिस पर आप हर फसल के मौसम में भरोसा कर सकते हैं।',
    'features.support.title': '24/7 सहायता',
    'features.support.desc': 'हमारे विशेषज्ञ दिन-रात आपके कामकाज को सुचारू रूप से चलाने के लिए उपलब्ध हैं।',
    'features.verified.title': 'सत्यापित उपकरण',
    'features.verified.desc': 'हर मशीन किराये से पहले 50-पॉइंट सुरक्षा और प्रदर्शन जांच से गुजरती है।',
    'features.delivery.title': 'घर पर डिलीवरी',
    'features.delivery.desc': 'हम भारी सामान आपके खेत या फार्महाउस तक सीधे पहुँचाते हैं।',

    'equipment.title': 'हमारा मशीनरी बेड़ा',
    'equipment.subtitle': 'खेती के हर चरण के लिए उच्च-प्रदर्शन उपकरण।',
    'equipment.viewAll': 'सभी उपकरण देखें',
    'equipment.available': 'अभी उपलब्ध',
    'equipment.highDemand': 'अधिक माँग',
    'equipment.perDay': 'प्रतिदिन',
    'equipment.rentNow': 'अभी किराये पर लें',
    'equipment.tractor.name': 'आधुनिक ट्रैक्टर',
    'equipment.tractor.desc': 'बहुमुखी खेती की जरूरतों के लिए कई अटैचमेंट के साथ 50HP ट्रैक्टर।',
    'equipment.harvester.name': 'पावर हार्वेस्टर',
    'equipment.harvester.desc': 'बड़े पैमाने पर फसल कटाई के लिए कुशल अनाज प्रसंस्करण।',
    'equipment.tiller.name': 'रोटरी टिलर',
    'equipment.tiller.desc': 'मिट्टी की तैयारी, खरपतवार नियंत्रण और बुवाई के लिए आदर्श।',

    'cta.title': '10,000+ खुश किसानों से जुड़ें पूरे भारत में',
    'cta.subtitle': 'हम भविष्य की खेती में विश्वास करते हैं। हमारा समुदाय आपसी सम्मान और कृषि उत्कृष्टता के साझा लक्ष्य पर बना है।',
    'cta.button': 'अपना पहला किराया शुरू करें',

    'footer.about': 'हमारे बारे में',
    'footer.contact': 'संपर्क करें',
    'footer.faq': 'सवाल-जवाब',
    'footer.rights': 'AgriRent. सर्वाधिकार सुरक्षित।',
  },

  ta: {
    'nav.home': 'முகப்பு',
    'nav.howItWorks': 'எப்படி வேலை செய்கிறது',
    'nav.browseEquipment': 'உபகரணங்களை பார்க்க',
    'nav.listEquipment': 'உபகரணம் பட்டியலிடு',
    'nav.login': 'உள்நுழை',
    'nav.signup': 'பதிவு செய்',

    'hero.badge': '#1 விவசாய உபகரண தளம்',
    'hero.title1': 'விவசாயிகளை மேம்படுத்துதல், ',
    'hero.title2': 'ஒன்றாக',
    'hero.subtitle': 'உங்கள் பண்ணையை செழிக்க உதவும் நம்பகமான விவசாய உபகரண வாடகை. இந்த பகுதி முழுவதும் ஆயிரக்கணக்கான விவசாயிகளால் நம்பப்படுகிறது.',
    'hero.cta1': 'உபகரணங்களை பார்க்க',
    'hero.cta2': 'எப்படி வேலை செய்கிறது',

    'features.title1': '',
    'features.title2': 'நம்பிக்கை',
    'features.subtitle': 'நாங்கள் இயந்திரங்களை மட்டும் அல்ல, ஒவ்வொரு அறுவடை காலத்திலும் நீங்கள் நம்பக்கூடிய கூட்டுறவை வழங்குகிறோம்.',
    'features.support.title': '24/7 உதவி',
    'features.support.desc': 'எங்கள் நிபுணர்கள் உங்கள் செயல்பாடுகளை இரவும் பகலும் சீராக நடத்த எப்போதும் கிடைக்கிறார்கள்.',
    'features.verified.title': 'சரிபார்க்கப்பட்ட உபகரணம்',
    'features.verified.desc': 'ஒவ்வொரு இயந்திரமும் 50-புள்ளி பாதுகாப்பு மற்றும் செயல்திறன் சோதனைக்கு உட்படுத்தப்படுகிறது.',
    'features.delivery.title': 'வீட்டு வாசல் டெலிவரி',
    'features.delivery.desc': 'கனரக பொருட்களை உங்கள் வயல் அல்லது பண்ணை வீட்டிற்கு நேரடியாக கொண்டு செல்கிறோம்.',

    'equipment.title': 'எங்கள் இயந்திரங்கள்',
    'equipment.subtitle': 'விவசாயத்தின் ஒவ்வொரு கட்டத்திற்கும் உயர்-செயல்திறன் கருவிகள்.',
    'equipment.viewAll': 'அனைத்து உபகரணங்களையும் பார்க்க',
    'equipment.available': 'இப்போது கிடைக்கிறது',
    'equipment.highDemand': 'அதிக தேவை',
    'equipment.perDay': 'ஒரு நாளைக்கு',
    'equipment.rentNow': 'இப்போது வாடகைக்கு',
    'equipment.tractor.name': 'நவீன டிராக்டர்',
    'equipment.tractor.desc': 'பல்வேறு விவசாய தேவைகளுக்கான இணைப்புகளுடன் 50HP டிராக்டர்.',
    'equipment.harvester.name': 'பவர் ஹார்வெஸ்டர்',
    'equipment.harvester.desc': 'பெரிய அளவிலான அறுவடைக்கான திறமையான தானிய பதப்படுத்தல்.',
    'equipment.tiller.name': 'ரோட்டரி டில்லர்',
    'equipment.tiller.desc': 'மண் தயாரிப்பு, களை கட்டுப்பாடு மற்றும் விதைப்புக்கு ஏற்றது.',

    'cta.title': 'இந்தியா முழுவதும் 10,000+ மகிழ்ச்சியான விவசாயிகளுடன் சேருங்கள்',
    'cta.subtitle': 'எதிர்கால விவசாயத்தில் நாங்கள் நம்பிக்கை கொள்கிறோம். பரஸ்பர மரியாதை மற்றும் விவசாய சிறப்பின் பகிர்ந்த இலக்கின் மீது எங்கள் சமூகம் கட்டமைக்கப்பட்டுள்ளது.',
    'cta.button': 'உங்கள் முதல் வாடகையை தொடங்குங்கள்',

    'footer.about': 'எங்களை பற்றி',
    'footer.contact': 'தொடர்பு கொள்ள',
    'footer.faq': 'கேள்வி-பதில்',
    'footer.rights': 'AgriRent. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  },

  pa: {
    'nav.home': 'ਹੋਮ',
    'nav.howItWorks': 'ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
    'nav.browseEquipment': 'ਉਪਕਰਨ ਵੇਖੋ',
    'nav.listEquipment': 'ਉਪਕਰਨ ਸੂਚੀਬੱਧ ਕਰੋ',
    'nav.login': 'ਲੌਗਇਨ',
    'nav.signup': 'ਸਾਈਨ ਅੱਪ',

    'hero.badge': '#1 ਖੇਤੀ ਉਪਕਰਨ ਪਲੈਟਫਾਰਮ',
    'hero.title1': 'ਕਿਸਾਨਾਂ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ, ',
    'hero.title2': 'ਇਕੱਠੇ',
    'hero.subtitle': 'ਤੁਹਾਡੇ ਖੇਤ ਨੂੰ ਸਫ਼ਲ ਬਣਾਉਣ ਲਈ ਭਰੋਸੇਯੋਗ ਖੇਤੀ ਉਪਕਰਨ ਕਿਰਾਏ ਤੇ। ਖੇਤਰ ਭਰ ਦੇ ਹਜ਼ਾਰਾਂ ਸਥਾਨਕ ਕਿਸਾਨਾਂ ਦੁਆਰਾ ਭਰੋਸੇਯੋਗ।',
    'hero.cta1': 'ਉਪਕਰਨ ਵੇਖੋ',
    'hero.cta2': 'ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',

    'features.title1': '',
    'features.title2': 'ਭਰੋਸਾ',
    'features.subtitle': 'ਅਸੀਂ ਸਿਰਫ਼ ਮਸ਼ੀਨਰੀ ਹੀ ਨਹੀਂ, ਸਗੋਂ ਇੱਕ ਸਾਂਝੇਦਾਰੀ ਪ੍ਰਦਾਨ ਕਰਦੇ ਹਾਂ ਜਿਸ \'ਤੇ ਤੁਸੀਂ ਹਰ ਵਾਢੀ ਦੇ ਮੌਸਮ ਵਿੱਚ ਭਰੋਸਾ ਕਰ ਸਕਦੇ ਹੋ।',
    'features.support.title': '24/7 ਸਹਾਇਤਾ',
    'features.support.desc': 'ਸਾਡੇ ਮਾਹਰ ਤੁਹਾਡੇ ਕੰਮਕਾਜ ਨੂੰ ਦਿਨ-ਰਾਤ ਸੁਚਾਰੂ ਰੱਖਣ ਲਈ ਉਪਲਬਧ ਹਨ।',
    'features.verified.title': 'ਪ੍ਰਮਾਣਿਤ ਉਪਕਰਨ',
    'features.verified.desc': 'ਹਰ ਮਸ਼ੀਨ ਕਿਰਾਏ ਤੋਂ ਪਹਿਲਾਂ 50-ਪੁਆਇੰਟ ਸੁਰੱਖਿਆ ਜਾਂਚ ਤੋਂ ਲੰਘਦੀ ਹੈ।',
    'features.delivery.title': 'ਘਰ ਬੈਠੇ ਡਿਲੀਵਰੀ',
    'features.delivery.desc': 'ਅਸੀਂ ਭਾਰੀ ਸਾਮਾਨ ਸਿੱਧੇ ਤੁਹਾਡੇ ਖੇਤ ਜਾਂ ਫਾਰਮਹਾਊਸ ਤੱਕ ਪਹੁੰਚਾਉਂਦੇ ਹਾਂ।',

    'equipment.title': 'ਸਾਡੀ ਮਸ਼ੀਨਰੀ',
    'equipment.subtitle': 'ਖੇਤੀ ਦੇ ਹਰ ਪੜਾਅ ਲਈ ਉੱਚ-ਪ੍ਰਦਰਸ਼ਨ ਔਜ਼ਾਰ।',
    'equipment.viewAll': 'ਸਾਰੇ ਉਪਕਰਨ ਵੇਖੋ',
    'equipment.available': 'ਹੁਣ ਉਪਲਬਧ',
    'equipment.highDemand': 'ਵੱਧ ਮੰਗ',
    'equipment.perDay': 'ਪ੍ਰਤੀ ਦਿਨ',
    'equipment.rentNow': 'ਹੁਣੇ ਕਿਰਾਏ ਤੇ ਲਓ',
    'equipment.tractor.name': 'ਆਧੁਨਿਕ ਟਰੈਕਟਰ',
    'equipment.tractor.desc': 'ਬਹੁਮੁਖੀ ਖੇਤੀ ਲੋੜਾਂ ਲਈ ਕਈ ਅਟੈਚਮੈਂਟਾਂ ਵਾਲਾ 50HP ਟਰੈਕਟਰ।',
    'equipment.harvester.name': 'ਪਾਵਰ ਹਾਰਵੈਸਟਰ',
    'equipment.harvester.desc': 'ਵੱਡੇ ਪੱਧਰ \'ਤੇ ਵਾਢੀ ਲਈ ਕੁਸ਼ਲ ਅਨਾਜ ਪ੍ਰੋਸੈਸਿੰਗ।',
    'equipment.tiller.name': 'ਰੋਟਰੀ ਟਿਲਰ',
    'equipment.tiller.desc': 'ਮਿੱਟੀ ਦੀ ਤਿਆਰੀ, ਨਦੀਨ ਕੰਟਰੋਲ ਅਤੇ ਬਿਜਾਈ ਲਈ ਆਦਰਸ਼।',

    'cta.title': 'ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ 10,000+ ਖੁਸ਼ ਕਿਸਾਨਾਂ ਨਾਲ ਜੁੜੋ',
    'cta.subtitle': 'ਅਸੀਂ ਭਵਿੱਖ ਦੀ ਖੇਤੀ ਵਿੱਚ ਵਿਸ਼ਵਾਸ ਕਰਦੇ ਹਾਂ। ਸਾਡਾ ਭਾਈਚਾਰਾ ਆਪਸੀ ਸਤਿਕਾਰ ਅਤੇ ਖੇਤੀ ਉੱਤਮਤਾ ਦੇ ਸਾਂਝੇ ਟੀਚੇ \'ਤੇ ਬਣਿਆ ਹੈ।',
    'cta.button': 'ਆਪਣਾ ਪਹਿਲਾ ਕਿਰਾਇਆ ਸ਼ੁਰੂ ਕਰੋ',

    'footer.about': 'ਸਾਡੇ ਬਾਰੇ',
    'footer.contact': 'ਸੰਪਰਕ ਕਰੋ',
    'footer.faq': 'ਸਵਾਲ-ਜਵਾਬ',
    'footer.rights': 'AgriRent. ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।',
  },

  as: {
    'nav.home': 'গৃহ',
    'nav.howItWorks': 'কেনেকৈ কাম কৰে',
    'nav.browseEquipment': 'সঁজুলি চাওক',
    'nav.listEquipment': 'সঁজুলি তালিকাভুক্ত কৰক',
    'nav.login': 'লগইন',
    'nav.signup': 'ছাইন আপ',

    'hero.badge': '#1 কৃষি সঁজুলি মঞ্চ',
    'hero.title1': 'কৃষকসকলক শক্তিশালী কৰা, ',
    'hero.title2': 'একেলগে',
    'hero.subtitle': 'আপোনাৰ খেতিপথাৰক সমৃদ্ধ কৰিবলৈ নিৰ্ভৰযোগ্য কৃষি সঁজুলি ভাড়া। অঞ্চলজুৰি হাজাৰ হাজাৰ স্থানীয় কৃষকে বিশ্বাস কৰে।',
    'hero.cta1': 'সঁজুলি চাওক',
    'hero.cta2': 'কেনেকৈ কাম কৰে',

    'features.title1': '',
    'features.title2': 'বিশ্বাস',
    'features.subtitle': 'আমি কেৱল যন্ত্ৰপাতি নহয়, প্ৰতিটো শস্য চপোৱাৰ বতৰত আপুনি ভৰসা কৰিব পৰা অংশীদাৰিত্ব প্ৰদান কৰোঁ।',
    'features.support.title': '24/7 সহায়তা',
    'features.support.desc': 'আমাৰ বিশেষজ্ঞসকল আপোনাৰ কাম-কাজ দিনে-ৰাতিয়ে সুচাৰুভাৱে চলাই ৰাখিবলৈ সদায় উপলব্ধ।',
    'features.verified.title': 'প্ৰমাণিত সঁজুলি',
    'features.verified.desc': 'প্ৰতিটো যন্ত্ৰই ভাড়াৰ আগতে 50-পইণ্ট সুৰক্ষা আৰু কাৰ্যক্ষমতা পৰীক্ষাৰ মাজেৰে যায়।',
    'features.delivery.title': 'ঘৰৰ দুৱাৰত ডেলিভাৰী',
    'features.delivery.desc': 'আমি গধুৰ সামগ্ৰী পোনপটীয়াকৈ আপোনাৰ পথাৰ বা ফাৰ্মহাউচলৈ লৈ যাওঁ।',

    'equipment.title': 'আমাৰ যন্ত্ৰপাতি',
    'equipment.subtitle': 'খেতিৰ প্ৰতিটো পৰ্যায়ৰ বাবে উচ্চ-কাৰ্যক্ষমতাৰ সঁজুলি।',
    'equipment.viewAll': 'সকলো সঁজুলি চাওক',
    'equipment.available': 'এতিয়া উপলব্ধ',
    'equipment.highDemand': 'বেছি চাহিদা',
    'equipment.perDay': 'প্ৰতিদিন',
    'equipment.rentNow': 'এতিয়াই ভাড়ালৈ লওক',
    'equipment.tractor.name': 'আধুনিক ট্ৰেক্টৰ',
    'equipment.tractor.desc': 'বহুমুখী খেতিৰ প্ৰয়োজনীয়তাৰ বাবে একাধিক এটাচমেণ্টৰ সৈতে 50HP ট্ৰেক্টৰ।',
    'equipment.harvester.name': 'পাৱাৰ হাৰ্ভেষ্টাৰ',
    'equipment.harvester.desc': 'বৃহৎ পৰিসৰৰ শস্য চপোৱাৰ বাবে দক্ষ শস্য প্ৰক্ৰিয়াকৰণ।',
    'equipment.tiller.name': 'ৰোটাৰী টিলাৰ',
    'equipment.tiller.desc': 'মাটি প্ৰস্তুতি, অপতৃণ নিয়ন্ত্ৰণ আৰু ৰোপণৰ বাবে আদৰ্শ।',

    'cta.title': 'সমগ্ৰ ভাৰতত 10,000+ সুখী কৃষকৰ সৈতে যোগ দিয়ক',
    'cta.subtitle': 'আমি ভৱিষ্যতৰ কৃষিত বিশ্বাস কৰোঁ। আমাৰ সম্প্ৰদায় পাৰস্পৰিক সন্মান আৰু কৃষি উৎকৰ্ষতাৰ উমৈহতীয়া লক্ষ্যৰ ওপৰত নিৰ্মিত।',
    'cta.button': 'আপোনাৰ প্ৰথম ভাড়া আৰম্ভ কৰক',

    'footer.about': 'আমাৰ বিষয়ে',
    'footer.contact': 'যোগাযোগ কৰক',
    'footer.faq': 'প্ৰশ্ন-উত্তৰ',
    'footer.rights': 'AgriRent. সকলো অধিকাৰ সুৰক্ষিত।',
  },
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const LanguageContext = createContext({ language: "en", setLanguage: () => {} });
const translations = {
  hi: {
    "Home":"होम", "About & Privacy":"परिचय और गोपनीयता", "Report Simplifier":"रिपोर्ट सरलकर्ता", "Main navigation":"मुख्य नेविगेशन",
    "Understand your lab report":"अपनी लैब रिपोर्ट समझें", "simple words":"आसान शब्दों में", "No diagnosis":"कोई निदान नहीं", "Not stored":"सहेजा नहीं जाता", "Free to try":"मुफ़्त में आज़माएँ",
    "How it works":"यह कैसे काम करता है", "Upload":"अपलोड करें", "We read every test":"हम हर जाँच पढ़ते हैं", "Get simple explanations":"सरल व्याख्या पाएँ", "What it does":"यह क्या करता है", "What it never does":"यह क्या नहीं करता", "Your privacy":"आपकी गोपनीयता", "Limits":"सीमाएँ", "Credits":"श्रेय",
    "Take a photo":"फ़ोटो लें", "Choose file":"फ़ाइल चुनें", "Explain my report":"मेरी रिपोर्ट समझाएँ", "Try with a sample report":"नमूना रिपोर्ट से आज़माएँ", "Ready to analyze":"विश्लेषण के लिए तैयार", "Remove":"हटाएँ", "PDF, JPG, PNG • 8 MB max":"PDF, JPG, PNG • अधिकतम 8 MB",
    "Reading your report":"आपकी रिपोर्ट पढ़ी जा रही है", "Checking each value":"हर मान की जाँच हो रही है", "Writing simple explanations":"सरल व्याख्याएँ तैयार हो रही हैं", "This usually takes under a minute.":"इसमें आमतौर पर एक मिनट से कम समय लगता है।",
    "We couldn't read this report":"हम यह रिपोर्ट नहीं पढ़ सके", "Try again":"फिर कोशिश करें", "Your progress":"आपकी प्रगति", "Reading":"पढ़ना", "Results":"परिणाम",
    "This tool explains lab values in general terms. It is not a diagnosis or medical advice. Please talk to a doctor about your results.":"यह टूल लैब के मानों को सामान्य शब्दों में समझाता है। यह निदान या चिकित्सकीय सलाह नहीं है। अपने परिणामों के बारे में डॉक्टर से बात करें।",
    "Questions for your doctor":"अपने डॉक्टर से पूछने के प्रश्न", "Copied!":"कॉपी किया गया!", "Copy all":"सभी कॉपी करें", "Copy question":"प्रश्न कॉपी करें", "What does this mean?":"इसका क्या मतलब है?",
    "Low ↓":"कम ↓", "High ↑":"अधिक ↑", "Normal ✓":"सामान्य ✓", "Unreadable ?":"पढ़ा नहीं जा सका ?", "No report loaded yet":"अभी कोई रिपोर्ट लोड नहीं हुई", "Go to upload":"अपलोड पर जाएँ", "Please follow up with a doctor":"कृपया डॉक्टर से संपर्क करें", "Some values are far outside the usual range. Please consult a doctor soon.":"कुछ मान सामान्य सीमा से बहुत बाहर हैं। कृपया जल्द डॉक्टर से सलाह लें।",
    "Individual test breakdown":"हर जाँच का विवरण", "All":"सभी", "Needs attention":"ध्यान देने की आवश्यकता", "No tests match this filter.":"इस फ़िल्टर से कोई जाँच मेल नहीं खाती।", "Analyze another report":"दूसरी रिपोर्ट का विश्लेषण करें", "Back to home":"होम पर वापस जाएँ",
    "Your data journey":"आपके डेटा की प्रक्रिया", "Page not found":"पेज नहीं मिला", "Reading comfort":"पढ़ने की सुविधा", "Text size":"टेक्स्ट का आकार", "Theme":"थीम", "Light":"लाइट", "Dark":"डार्क", "Auto":"ऑटो", "Reduce effects":"इफ़ेक्ट कम करें", "Turns off motion, blur & tilt":"मोशन, ब्लर और टिल्ट बंद करता है", "Keyboard shortcuts":"कीबोर्ड शॉर्टकट", "Choose a file":"फ़ाइल चुनें", "Toggle light / dark":"लाइट / डार्क बदलें", "Close menus & popovers":"मेनू और पॉपओवर बंद करें", "Language":"भाषा", "Display and accessibility settings":"डिस्प्ले और एक्सेसिबिलिटी सेटिंग्स", "Close settings":"सेटिंग्स बंद करें",
    "Your report is used only to create the explanation and is deleted right after processing. Nothing is stored.":"आपकी रिपोर्ट का उपयोग केवल व्याख्या बनाने के लिए होता है और प्रक्रिया के तुरंत बाद इसे हटा दिया जाता है। कुछ भी सहेजा नहीं जाता।",
  },
  kn: {
    "Home":"ಮುಖಪುಟ", "About & Privacy":"ನಮ್ಮ ಬಗ್ಗೆ ಮತ್ತು ಗೌಪ್ಯತೆ", "Report Simplifier":"ವರದಿ ಸರಳೀಕರಣ", "Main navigation":"ಮುಖ್ಯ ನ್ಯಾವಿಗೇಶನ್",
    "Understand your lab report":"ನಿಮ್ಮ ಲ್ಯಾಬ್ ವರದಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ", "simple words":"ಸರಳ ಪದಗಳಲ್ಲಿ", "No diagnosis":"ರೋಗನಿರ್ಣಯವಲ್ಲ", "Not stored":"ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ", "Free to try":"ಉಚಿತವಾಗಿ ಪ್ರಯತ್ನಿಸಿ",
    "How it works":"ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ", "Upload":"ಅಪ್‌ಲೋಡ್", "We read every test":"ಪ್ರತಿ ಪರೀಕ್ಷೆಯನ್ನು ಓದುತ್ತೇವೆ", "Get simple explanations":"ಸರಳ ವಿವರಣೆಗಳನ್ನು ಪಡೆಯಿರಿ", "What it does":"ಇದು ಏನು ಮಾಡುತ್ತದೆ", "What it never does":"ಇದು ಎಂದಿಗೂ ಮಾಡದ ಕೆಲಸಗಳು", "Your privacy":"ನಿಮ್ಮ ಗೌಪ್ಯತೆ", "Limits":"ಮಿತಿಗಳು", "Credits":"ಕೃತಜ್ಞತೆಗಳು",
    "Take a photo":"ಫೋಟೋ ತೆಗೆಯಿರಿ", "Choose file":"ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ", "Explain my report":"ನನ್ನ ವರದಿಯನ್ನು ವಿವರಿಸಿ", "Try with a sample report":"ಮಾದರಿ ವರದಿಯೊಂದಿಗೆ ಪ್ರಯತ್ನಿಸಿ", "Ready to analyze":"ವಿಶ್ಲೇಷಣೆಗೆ ಸಿದ್ಧ", "Remove":"ತೆಗೆದುಹಾಕಿ", "PDF, JPG, PNG • 8 MB max":"PDF, JPG, PNG • ಗರಿಷ್ಠ 8 MB",
    "Reading your report":"ನಿಮ್ಮ ವರದಿಯನ್ನು ಓದುತ್ತಿದೆ", "Checking each value":"ಪ್ರತಿ ಮೌಲ್ಯವನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ", "Writing simple explanations":"ಸರಳ ವಿವರಣೆಗಳನ್ನು ರಚಿಸುತ್ತಿದೆ", "This usually takes under a minute.":"ಇದಕ್ಕೆ ಸಾಮಾನ್ಯವಾಗಿ ಒಂದು ನಿಮಿಷಕ್ಕಿಂತ ಕಡಿಮೆ ಸಮಯ ಬೇಕಾಗುತ್ತದೆ.",
    "We couldn't read this report":"ಈ ವರದಿಯನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ", "Try again":"ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ", "Your progress":"ನಿಮ್ಮ ಪ್ರಗತಿ", "Reading":"ಓದುತ್ತಿದೆ", "Results":"ಫಲಿತಾಂಶಗಳು",
    "This tool explains lab values in general terms. It is not a diagnosis or medical advice. Please talk to a doctor about your results.":"ಈ ಸಾಧನವು ಲ್ಯಾಬ್ ಮೌಲ್ಯಗಳನ್ನು ಸಾಮಾನ್ಯ ಪದಗಳಲ್ಲಿ ವಿವರಿಸುತ್ತದೆ. ಇದು ರೋಗನಿರ್ಣಯ ಅಥವಾ ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ. ನಿಮ್ಮ ಫಲಿತಾಂಶಗಳ ಬಗ್ಗೆ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.",
    "Questions for your doctor":"ನಿಮ್ಮ ವೈದ್ಯರನ್ನು ಕೇಳಬೇಕಾದ ಪ್ರಶ್ನೆಗಳು", "Copied!":"ನಕಲಿಸಲಾಗಿದೆ!", "Copy all":"ಎಲ್ಲವನ್ನೂ ನಕಲಿಸಿ", "Copy question":"ಪ್ರಶ್ನೆಯನ್ನು ನಕಲಿಸಿ", "What does this mean?":"ಇದರ ಅರ್ಥವೇನು?",
    "Low ↓":"ಕಡಿಮೆ ↓", "High ↑":"ಹೆಚ್ಚು ↑", "Normal ✓":"ಸಾಮಾನ್ಯ ✓", "Unreadable ?":"ಓದಲು ಸಾಧ್ಯವಿಲ್ಲ ?", "No report loaded yet":"ಇನ್ನೂ ಯಾವುದೇ ವರದಿ ಲೋಡ್ ಆಗಿಲ್ಲ", "Go to upload":"ಅಪ್‌ಲೋಡ್‌ಗೆ ಹೋಗಿ", "Please follow up with a doctor":"ದಯವಿಟ್ಟು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ", "Some values are far outside the usual range. Please consult a doctor soon.":"ಕೆಲವು ಮೌಲ್ಯಗಳು ಸಾಮಾನ್ಯ ಮಿತಿಗಿಂತ ಬಹಳ ಹೊರಗಿವೆ. ದಯವಿಟ್ಟು ಶೀಘ್ರದಲ್ಲೇ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    "Individual test breakdown":"ಪ್ರತ್ಯೇಕ ಪರೀಕ್ಷೆಯ ವಿವರಗಳು", "All":"ಎಲ್ಲಾ", "Needs attention":"ಗಮನ ಅಗತ್ಯ", "No tests match this filter.":"ಈ ಫಿಲ್ಟರ್‌ಗೆ ಯಾವುದೇ ಪರೀಕ್ಷೆಗಳು ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.", "Analyze another report":"ಮತ್ತೊಂದು ವರದಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ", "Back to home":"ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    "Your data journey":"ನಿಮ್ಮ ಡೇಟಾದ ಪ್ರಯಾಣ", "Page not found":"ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ", "Reading comfort":"ಓದುವ ಸೌಕರ್ಯ", "Text size":"ಅಕ್ಷರದ ಗಾತ್ರ", "Theme":"ಥೀಮ್", "Light":"ಲೈಟ್", "Dark":"ಡಾರ್ಕ್", "Auto":"ಸ್ವಯಂ", "Reduce effects":"ಪರಿಣಾಮಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಿ", "Turns off motion, blur & tilt":"ಚಲನೆ, ಮಸುಕು ಮತ್ತು ಟಿಲ್ಟ್ ಅನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ", "Keyboard shortcuts":"ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು", "Choose a file":"ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ", "Toggle light / dark":"ಲೈಟ್ / ಡಾರ್ಕ್ ಬದಲಾಯಿಸಿ", "Close menus & popovers":"ಮೆನುಗಳನ್ನು ಮುಚ್ಚಿ", "Language":"ಭಾಷೆ", "Display and accessibility settings":"ಪ್ರದರ್ಶನ ಮತ್ತು ಪ್ರವೇಶಸಾಧ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು", "Close settings":"ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮುಚ್ಚಿ",
    "Your report is used only to create the explanation and is deleted right after processing. Nothing is stored.":"ನಿಮ್ಮ ವರದಿಯನ್ನು ವಿವರಣೆ ರಚಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ ಮತ್ತು ಪ್ರಕ್ರಿಯೆಯ ನಂತರ ತಕ್ಷಣ ಅಳಿಸಲಾಗುತ್ತದೆ. ಯಾವುದನ್ನೂ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.",
  },
  bn: {
    "Home":"হোম", "About & Privacy":"পরিচিতি ও গোপনীয়তা", "Report Simplifier":"রিপোর্ট সহজকারী", "Main navigation":"প্রধান নেভিগেশন",
    "Understand your lab report":"আপনার ল্যাব রিপোর্ট বুঝুন", "simple words":"সহজ ভাষায়", "No diagnosis":"রোগ নির্ণয় নয়", "Not stored":"সংরক্ষণ করা হয় না", "Free to try":"বিনামূল্যে ব্যবহার করুন",
    "How it works":"এটি কীভাবে কাজ করে", "Upload":"আপলোড", "We read every test":"আমরা প্রতিটি পরীক্ষা পড়ি", "Get simple explanations":"সহজ ব্যাখ্যা পান", "What it does":"এটি যা করে", "What it never does":"এটি যা কখনও করে না", "Your privacy":"আপনার গোপনীয়তা", "Limits":"সীমাবদ্ধতা", "Credits":"কৃতজ্ঞতা",
    "Take a photo":"ছবি তুলুন", "Choose file":"ফাইল বেছে নিন", "Explain my report":"আমার রিপোর্ট ব্যাখ্যা করুন", "Try with a sample report":"নমুনা রিপোর্ট দিয়ে চেষ্টা করুন", "Ready to analyze":"বিশ্লেষণের জন্য প্রস্তুত", "Remove":"সরান", "PDF, JPG, PNG • 8 MB max":"PDF, JPG, PNG • সর্বোচ্চ 8 MB",
    "Reading your report":"আপনার রিপোর্ট পড়া হচ্ছে", "Checking each value":"প্রতিটি মান পরীক্ষা করা হচ্ছে", "Writing simple explanations":"সহজ ব্যাখ্যা তৈরি করা হচ্ছে", "This usually takes under a minute.":"সাধারণত এতে এক মিনিটেরও কম সময় লাগে।",
    "We couldn't read this report":"এই রিপোর্টটি পড়া যায়নি", "Try again":"আবার চেষ্টা করুন", "Your progress":"আপনার অগ্রগতি", "Reading":"পড়া হচ্ছে", "Results":"ফলাফল",
    "This tool explains lab values in general terms. It is not a diagnosis or medical advice. Please talk to a doctor about your results.":"এই টুলটি ল্যাবের মানগুলি সাধারণ ভাষায় ব্যাখ্যা করে। এটি রোগ নির্ণয় বা চিকিৎসা পরামর্শ নয়। আপনার ফলাফল সম্পর্কে চিকিৎসকের সঙ্গে কথা বলুন।",
    "Questions for your doctor":"চিকিৎসককে করার প্রশ্ন", "Copied!":"কপি হয়েছে!", "Copy all":"সব কপি করুন", "Copy question":"প্রশ্ন কপি করুন", "What does this mean?":"এর অর্থ কী?",
    "Low ↓":"কম ↓", "High ↑":"বেশি ↑", "Normal ✓":"স্বাভাবিক ✓", "Unreadable ?":"পড়া যায়নি ?", "No report loaded yet":"এখনও কোনো রিপোর্ট লোড হয়নি", "Go to upload":"আপলোডে যান", "Please follow up with a doctor":"অনুগ্রহ করে চিকিৎসকের সঙ্গে যোগাযোগ করুন", "Some values are far outside the usual range. Please consult a doctor soon.":"কিছু মান স্বাভাবিক সীমার অনেক বাইরে। অনুগ্রহ করে শীঘ্রই চিকিৎসকের পরামর্শ নিন।",
    "Individual test breakdown":"প্রতিটি পরীক্ষার বিবরণ", "All":"সব", "Needs attention":"মনোযোগ প্রয়োজন", "No tests match this filter.":"এই ফিল্টারের সঙ্গে কোনো পরীক্ষা মেলেনি।", "Analyze another report":"অন্য রিপোর্ট বিশ্লেষণ করুন", "Back to home":"হোমে ফিরে যান",
    "Your data journey":"আপনার ডেটার যাত্রা", "Page not found":"পৃষ্ঠা পাওয়া যায়নি", "Reading comfort":"পড়ার সুবিধা", "Text size":"লেখার আকার", "Theme":"থিম", "Light":"লাইট", "Dark":"ডার্ক", "Auto":"অটো", "Reduce effects":"ইফেক্ট কমান", "Turns off motion, blur & tilt":"মোশন, ব্লার ও টিল্ট বন্ধ করে", "Keyboard shortcuts":"কীবোর্ড শর্টকাট", "Choose a file":"ফাইল বেছে নিন", "Toggle light / dark":"লাইট / ডার্ক বদলান", "Close menus & popovers":"মেনু বন্ধ করুন", "Language":"ভাষা", "Display and accessibility settings":"ডিসপ্লে ও অ্যাক্সেসিবিলিটি সেটিংস", "Close settings":"সেটিংস বন্ধ করুন",
    "Your report is used only to create the explanation and is deleted right after processing. Nothing is stored.":"আপনার রিপোর্টটি শুধুমাত্র ব্যাখ্যা তৈরির জন্য ব্যবহার করা হয় এবং প্রক্রিয়ার পর মুছে ফেলা হয়। কিছুই সংরক্ষণ করা হয় না।",
  }
};

function applyTranslations(root, language) {
  const dictionary = translations[language] || {};
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || ["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION"].includes(parent.tagName)) continue;
    if (!node.__originalText) node.__originalText = node.nodeValue;
    const original = node.__originalText.trim();
    if (!original) continue;
    const translated = dictionary[original];
    if (translated) {
      const nextText = node.__originalText.replace(original, translated);
      if (node.nodeValue !== nextText) node.nodeValue = nextText;
    } else if (language === "en" && node.nodeValue !== node.__originalText) {
      node.nodeValue = node.__originalText;
    }
  }
  const attrs = ["aria-label", "title", "placeholder"];
  // Keep original attribute values outside the DOM. Using dataset with names
  // such as `originalaria-label` throws because DOMStringMap keys cannot contain hyphens.
  const originalAttributes = applyTranslations.originalAttributes || (applyTranslations.originalAttributes = new WeakMap());
  root.querySelectorAll("*").forEach((element) => {
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = {};
      originalAttributes.set(element, originals);
    }
    attrs.forEach((attr) => {
      const current = element.getAttribute(attr);
      if (current && originals[attr] === undefined) originals[attr] = current;
      const original = originals[attr];
      if (original && dictionary[original]) {
        const translated = dictionary[original];
        if (current !== translated) element.setAttribute(attr, translated);
      } else if (language === "en" && original && current !== original) {
        element.setAttribute(attr, original);
      }
    });
  });
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try { const saved = localStorage.getItem("mrs-language"); return ["en", "hi", "kn", "bn"].includes(saved) ? saved : "en"; }
    catch { return "en"; }
  });
  const setLanguage = useCallback((next) => {
    setLanguageState(next);
    try { localStorage.setItem("mrs-language", next); } catch { /* storage may be disabled */ }
  }, []);
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    applyTranslations(root, language);
    const observer = new MutationObserver(() => applyTranslations(root, language));
    observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-label", "title", "placeholder"] });
    return () => observer.disconnect();
  }, [language]);
  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);


import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TryOn } from './components/TryOn';
import { Footer } from './components/Footer';
import { Language } from './types';
import { strings } from './localization/strings';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === Language.AR ? 'rtl' : 'ltr';
    document.body.className = language === Language.AR ? 'font-arabic' : 'font-sans';
  }, [language]);

  const currentStrings = strings[language];

  return (
    <div className="bg-brand-light min-h-screen text-brand-primary flex flex-col">
      <Header language={language} setLanguage={setLanguage} strings={currentStrings.header} />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-primary mb-2">
            {currentStrings.app.title}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {currentStrings.app.subtitle}
          </p>
        </div>
        
        <TryOn strings={currentStrings.tryOn} language={language} />
        
      </main>
      <Footer />
    </div>
  );
};

export default App;
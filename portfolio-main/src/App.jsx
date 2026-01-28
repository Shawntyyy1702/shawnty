import React, { useState } from 'react';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import ActivitiesPage from './components/ActivitiesPage';
import SocialLinksPage from './components/SocialLinksPage';
import Navbar from './components/Navbar';
import CertificatesPage from './components/CertificatesPage';
function App() {
  const [currentPage, setCurrentPage] = useState('home');

 const renderPage = () => {
  switch (currentPage) {
    case 'about':
      return <AboutPage />;
    case 'activities':
      return <ActivitiesPage />;
    case 'social':
      return <SocialLinksPage />;
    case 'certificates':
      return <CertificatesPage />;
    default:
      return <HomePage />;
  }
};


  return (
    <div>
      <Navbar onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;

import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

const PublicLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow p-4">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;

import React from 'react';

const MangoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a4 4 0 00-3.5 1.843l-1.41 2.114A5.002 5.002 0 003 11.5v2.003a5.002 5.002 0 002.83 4.656l.006.003 4.29 1.716a1 1 0 001.03-.123l4.14-3.45a5.002 5.002 0 002.704-4.805V11.5a5.002 5.002 0 00-2.09-4.043L13.5 5.843A4 4 0 0010 2zm0 2a2 2 0 011.75.922l1.41 2.114a3.001 3.001 0 011.254 2.421V11.5a3 3 0 01-1.622 2.684l-4.14 3.45a.998.998 0 00-.515.062l-4.29-1.716A3 3 0 015 13.503V11.5a3 3 0 011.254-2.421L7.664 6.967A2 2 0 0110 4z" clipRule="evenodd" />
    </svg>
)

const Header: React.FC = () => {
  return (
    <header className="bg-white/60 backdrop-blur-md shadow-md sticky top-0 z-10">
      <div className="max-w-3xl mx-auto p-4 flex items-center justify-center space-x-3">
        <MangoIcon />
        <h1 className="text-2xl md:text-3xl font-bold text-orange-600">
          Ugadi Festival Chatbot
        </h1>
      </div>
    </header>
  );
};

export default Header;

import React from 'react';

// A festive Kalasha icon, representing prosperity and new beginnings for Ugadi
const KalashaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 md:h-24 md:w-24 text-orange-500 drop-shadow-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 2h8"/>
        <path d="M9 2c0 1.5.5 3 2 4s2 2.5 2 4c0 1.5-.5 3-2 4s-2 2.5-2 4"/>
        <path d="M15 2c0 1.5-.5 3-2 4s-2 2.5-2 4c0 1.5.5 3 2 4s2 2.5 2 4"/>
        <path d="M5 10h14"/>
        <path d="M6 10c0 4.5 1.5 8 6 8s6-3.5 6-8"/>
        <path d="M6 10c-1.5 0-3-.5-3-2s1.5-2 3-2"/>
        <path d="M18 10c1.5 0 3-.5 3-2s-1.5-2-3-2"/>
    </svg>
);

interface HomePageProps {
  onStartChat: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStartChat }) => {
  return (
    <div
      className="flex flex-col h-screen overflow-hidden items-center justify-center text-center p-4 bg-gradient-to-br from-amber-100 via-orange-200 to-yellow-100"
    >
      <div className="mx-auto">
        <KalashaIcon />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mt-4">
        Welcome to the Ugadi Chatbot
      </h1>
      <p className="mt-4 max-w-xl mx-auto text-lg text-gray-700">
        🌼✨🙏 <br/>
        Discover the rich traditions, delicious foods, and beautiful rituals of the Ugadi festival. Ask me anything to start your journey!
      </p>
      <button
        onClick={onStartChat}
        className="mt-8 px-8 py-4 bg-orange-500 text-white font-bold rounded-full text-lg hover:bg-orange-600 transition duration-300 shadow-lg transform hover:scale-105"
      >
        Start Exploring Ugadi
      </button>
    </div>
  );
};

export default HomePage;


import React from 'react';

interface MenuButtonProps {
  text: string;
  onClick: () => void;
}

const MenuButton: React.FC<MenuButtonProps> = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-white/70 border border-amber-300 rounded-full text-sm text-orange-700 hover:bg-amber-100 hover:border-orange-400 transition duration-200 shadow-sm"
    >
      {text}
    </button>
  );
};

export default MenuButton;

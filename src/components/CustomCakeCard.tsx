import { useState } from 'react';
import CustomCakeModal from './CustomCakeModal';

export default function CustomCakeCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddCustom = () => {
    setIsModalOpen(true);
  };

  // Стили для градиентного текста
  const gradientTextStyle = {
    background: 'linear-gradient(135deg, rgb(149 88 88) 0%, rgb(143 84 91) 100%) text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  } as React.CSSProperties;

  return (
    <>
      <div 
        className="bg-gradient-to-br from-rose-gold to-dusty-rose rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-200 flex flex-col"
        onClick={handleAddCustom}
      >
        <div className="h-48 bg-gray-100 flex items-center justify-center relative">
          <div className="text-center text-red-300">
            <svg className="w-16 h-16 mx-auto mb-4 opacity-80" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
            <h3 
              className="text-2xl font-serif font-bold mb-2"
              style={gradientTextStyle}
            >
              Собрать свой вариант
            </h3>
            <p 
              className="text-sm opacity-90"
              style={gradientTextStyle}
            >
              Загрузите фото бокса или фотографию желаемого торта
            </p>
          </div>
        </div>
        <div className="p-6 flex flex-col justify-between flex-grow">
          <p className="text-gray-600 text-center">
            Опишите свой идеальный торт и мы создадим его специально для вас!
          </p>
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 rounded-full">
              <span className="text-sm font-medium">Стоимость рассчитывается индивидуально</span>
            </div>
          </div>
        </div>
      </div>
      
      <CustomCakeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

import { macbookModels } from '../data/index';
import { useState } from 'react';

const MacBook = () => {
  const [selectedChip, setSelectedChip] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  const currentMb = macbookModels[selectedChip];
  const currentColor = currentMb.colors[selectedColor];

  const handleChipSelect = (index) => {
    setSelectedChip(index);
    setSelectedColor(0);
  };

  return (
    <div className="flex flex-col items-center justify-around bg-white p-8">
      <h1 className="2xl:text-4xl xl:text-3xl md:text-2xl font-semibold text-gray-800 mb-8">Choose your new Power House.</h1>
      <div className="flex">
        {macbookModels.map((model, index) => (
          <button
            key={index}
            onClick={() => handleChipSelect(index)}
            className={`2xl:w-36 md:w-26 w-28 2xl:h-18 md:h-12 h-12 flex flex-col justify-evenly items-center border ${index === 0 ? 'rounded-l-xl' : 'rounded-r-xl'} ${selectedChip === index ? 'border-2 border-blue-500' : 'border-2 border-gray-500'}`}
          >
            <span className="2xl:text-lg xl:text-sm font-bold text-xs text-gray-800">With {model.chip} chip</span>
            <span className="2xl:text-base xl:text-sm text-xs text-gray-600">{model.price}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-col 2xl:p-4 md:items-start items-center">
        <div className="w-80 h-64 2xl:mb-0 mb-8">
          <img src={currentColor.img} alt={`MacBook Air ${currentColor.chip}`} className="w-48 xl:w-52 2xl:w-72 h-full 2xl:mt-0 sm:mt-6" />
          <span className="2xl:text-lg xl:text-sm font-medium text-gray-800 mb-2 text-center md:text-left ">{currentColor.label}</span>
          <div className="flex space-x-2 mb-4 md:text-left justify-center md:justify-start">
            {currentMb.colors.map((color, colorIndex) => (
              <button
                key={colorIndex}
                onClick={() => setSelectedColor(colorIndex)}
                style={{ backgroundColor: color.bg }}
                className={`2xl:w-6 sm:w-5 w-4 2xl:h-6 sm:h-5  h-4 rounded-full border hover:border-blue-500 ${selectedColor === colorIndex ? 'border-blue-500 border-2' : 'border-transparent'}`}
              ></button>
            ))}
          </div>
          <img src={currentMb.icon} alt={`Chip Icon for ${currentMb.chip}`} className="w-12 h-12 2xl:mb-4 xl:mb-2" />
          <div className="2xl:mb-4 xl:mb-2 text-center md:text-left">
            {currentMb.specs.map((spec, specIndex) => (
              <p key={specIndex} className="2xl:text-lg xl:text-base font-semibold text-gray-800 mb-0.5">
                {spec}
              </p>
            ))}
          </div>
          <button type="button" className="w-min text-sm py-1 px-3 bg-blue-400 rounded-full text-white mt-4 md:mt-0">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default MacBook;

import { macbookModels } from '../data/index';
import { useState } from 'react';

const MacBook = () => {
  const [selectedChip, setSelectedChip] = useState(0);

  const handleChipSelect = (index) => {
    setSelectedChip(index);
  };


  return (
    <div className="flex flex-col items-center justify-around bg-white p-8">
      <h1 className="2xl:text-4xl xl:text-3xl md:text-2xl font-semibold text-gray-800 mb-8">Choose your new Power House.</h1>
      <div className="flex">
        {macbookModels.map((model, index) => (
          <button key={index} onClick={() => handleChipSelect(index)} className={`2xl:w-36 md:w-26 w-28 2xl:h-18 md:h-12 h-12 flex flex-col justify-evenly items-center border ${index === 0 ? 'rounded-l-xl' : 'rounded-r-xl'} ${selectedChip === index ? 'border-2 border-blue-500' : 'border-2 border-gray-500'}`}>
            <span className="2xl:text-lg xl:text-sm font-bold text-xs text-gray-800">With {model.chip} chip</span>
            <span className="2xl:text-base xl:text-sm text-xs text-gray-600">{model.price}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MacBook;

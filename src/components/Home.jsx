import { items } from '../data/index';

const Home = ({onNavigate}) => {
  return (
    <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-4 bg-gray-50">
      {items.map((item, index) => (
        <div key={index} className="flex flex-col grow items-center justify-center bg-white" onClick={() => onNavigate(item.pageIndex)}>
            <span className="text-xl font-bold bg-linear-to-b from-red-600 to-yellow-300 bg-clip-text text-transparent tracking-wider mb-12">{item.label}</span>
          <img src={item.img} alt={item.label} className="max-w-[65%] max-h-[65%] object-contain" draggable="false" />
        </div>
      ))}
    </div>
  );
};

export default Home;

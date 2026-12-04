import { navItems } from '../data/index';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

const Navbar = ({ activePage, onNavClick, isMenuOpen, toggleMenu }) => {
  return (
    <>
      <div
        className={`2xl:w-80 xl:w52 w-44 h-full bg-[#f8f8f8] flex flex-col justify-between pt-5 pl-6 pb-14 md:pb-0 absolute md:relative z-10 transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : '-translate-x-110 md:translate-x-0'} `}
      >
        <a href="" className="2xl:text-2xl xl:text-xl font-light text-red-600 mb-14 tracking-wider pb-14 md:pb-0">
          Apple Products
        </a>
        <div className="flex flex-col grow">
          {navItems.map((item, index) => (
            <a key={index} href={`#${item.label.toLowerCase()}`} onClick={() => onNavClick(index)} className="xl:w-36 lg:w-32 w-30 flex items-center justify-between my-3.5 text-left cursor-pointer">
              <i className={`text-xl text-pink-400 ${item.icon}`}></i>
              <span className="text-sm text-gray-500 mr-auto mx-2.5 tracking-wider">{item.label}</span>
              <i className={`text-lg text-yellow-400 ${activePage === index ? item.activeIcon : item.inactiveIcon}`}></i>
            </a>
          ))}
        </div>
        <div className="flex justify-between pr-6 pb-2">
          <a href="#">
            <i className="text-2xl text-red-600">
              <FaInstagram />
            </i>
          </a>
          <a href="#">
            <i className="text-2xl text-red-600">
              <FaFacebookF />
            </i>
          </a>
          <a href="#">
            <i className="text-2xl text-red-600">
              <FaTwitter />
            </i>
          </a>
        </div>
      </div>
      <button className="fixed md:hidden bottom-4 left-4 p-2 text-4xl text-blue-400 z-30" onClick={toggleMenu}>
        {isMenuOpen ?
          <i className="bx bx-x"></i>
        : <i className="bx bx-menu "></i>}
      </button>
    </>
  );
};

export default Navbar;

const Controls = ({ toggleZoom, frameZoom, resetPage, activePage }) => {
  return (
    <div className="absolute top-3 right-3 space-x-2 z-10">
      <button className="text-2xl text-pink-400 cursor-pointer hidden lg:inline-block" onClick={toggleZoom}>
        <i className={frameZoom ? 'bx bx-search-minus' : 'bx bx-search-plus'} />
      </button>
      <button className={`text-2xl ${activePage === 0 ? 'text-pink-200 cursor-not-allowed' : 'text-pink-400 cursor-pointer'}`} onClick={resetPage}>
        <i className="bx bx-x-circle"></i>
      </button>
    </div>
  );
};

export default Controls;

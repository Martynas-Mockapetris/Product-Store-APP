const Controls = ({toggleZoom, frameZoom}) => {
  return (
    <div className="absolute top-3 right-3 space-x-2 z-10">
      <button className="text-2xl text-pink-400 cursor-pointer" onClick={toggleZoom}>
        <i className={frameZoom ? "bx bx-search-minus" : "bx bx-search-plus"} />
      </button>
      <button className="text-2xl text-pink-400">
        <i className="bx bx-x-circle"></i>
      </button>
    </div>
  );
};

export default Controls;



const Navbar = ({ onMenuClick }: any) => {
  return (
    <nav className="w-full py-2 bg-gray-300 flex items-center justify-between pl-5 pr-5 fixed top-0 left-0  z-50">
      <div className="font-bold  text-lg">
        <span onClick={onMenuClick} className=" md:hidden text-[20px] pr-5 cursor-pointer">
          ≣
        </span>
        NoteHere
      </div>
      <button className="w-24 bg-black text-white rounded p-0.5 text-xs cursor-pointer">
        + New Note
      </button>
    </nav>
  );
};

export default Navbar;

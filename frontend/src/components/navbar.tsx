import { Menu } from "lucide-react";
import { Plus } from "lucide-react";
const Navbar = ({ onMenuClick }: any) => {
  return (
    <nav className="w-full py-2 bg-gray-300 flex items-center justify-between pl-5 pr-5 fixed top-0 left-0  z-50">
      <div className="font-bold  text-lg flex items-center  gap-3">
        <span onClick={onMenuClick} className=" md:hidden  cursor-pointer">
          <Menu className="inline w-4 h-8 " />
        </span>
        NoteHere
      </div>
      <button className="w-24 flex gap-1 justify-center bg-black text-white rounded p-0.5 text-xs cursor-pointer">
        <Plus className="inline w-3 h-4" />
        New Note
      </button>
    </nav>
  );
};

export default Navbar;

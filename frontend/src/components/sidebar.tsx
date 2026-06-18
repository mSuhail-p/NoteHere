import { type SideBarProps } from "../interfaces/interface";
const Sidebar = ({ isOpen }: SideBarProps) => {
  return (
    <aside
      className={`fixed md:static  left-0 top-11 h-full w-64 bg-gray-200 border-1 border-gray-400 rounded transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 z-40`}
    >
      note here
    </aside>
  );
};

export default Sidebar;

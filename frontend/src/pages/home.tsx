import { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";

const Home = () => {
  let [isOpen, setIsOpen] = useState<boolean>(false);
  console.log(isOpen,"would be chagne while clicking on the hand burgen menu ")
  return (
    <div className="h-screen flex flex-col ">
      <Navbar onMenuClick={() => setIsOpen(!isOpen)} /> 
      <div className="flex flex-1">
        <Sidebar isOpen={isOpen} />
      </div>
    </div>
  );
};

export default Home;

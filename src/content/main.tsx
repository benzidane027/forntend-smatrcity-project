import { useState } from "react";
import LeftBar from "./left_bar/main";
import '../global/styles/globalstyle.css'

const MainContent: React.FC = () => {
  const apiUrl = import.meta.env.VITE_API_HOST;

  return (
    <div className="homecontent">
      <LeftBar/>
    </div>
  );
};

export default MainContent;

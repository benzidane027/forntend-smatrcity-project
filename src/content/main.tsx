import { useState } from "react";
import LeftBar from "./left_bar/main";
import '../global/styles/globalstyle.css'
import NavBar from "./nav_bar/main";
import {Content} from "./main_content/main";

const MainContent: React.FC = () => {
  const apiUrl = import.meta.env.VITE_API_HOST;

  return (
    <div className="homecontent">
      <LeftBar/>
      <div className="right-content">
          <NavBar/>
          <Content/>
      </div>
    </div>
  );
};

export default MainContent;

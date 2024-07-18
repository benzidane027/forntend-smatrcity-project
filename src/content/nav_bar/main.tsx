import { useState } from "react";

import '../../global/styles/globalstyle.css'
interface props {
  title?: string;
  color?:string,
}
const NavBar: React.FC <props>= (props: props) => {
  const default_title=props.title?.length?props.title:'Navbar'
  const default_color=props.color?.length?'linear-gradient(to right,'+props.color+', #272522)':'linear-gradient(to right,#df9401, #272522)'
  return (
    <div className="nav-bar">
      <div className="nav-bar-box" style={{backgroundImage:default_color}}>
        <h3>{default_title}</h3>
      </div>
    </div>
  );
};

export default NavBar;


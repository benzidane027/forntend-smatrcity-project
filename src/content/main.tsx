import { useState, useContext, useEffect } from "react";
import LeftBar from "./left_bar/main";
import NavBar from "./nav_bar/main";
import { Content } from "./main_content/main";
import UserContext from "../global/hooks/userContext";
import Login from "./authentication/login";

const MainContent: React.FC = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [accessToken, setAccessToken] = useState("");

  const login = () => { setIsLogin(false);};
  const logout = () => { setIsLogin(false);};


  return (
    <UserContext.Provider
      value={{
        isLogin,
        accessToken,
        login,
        logout,
      }}
    >
      {isLogin ? (
        <div className="homecontent">
          <LeftBar />
          <div className="right-content">
            <NavBar />
            <Content />
          </div>
        </div>
      ) : (
        <Login />
      )}
    </UserContext.Provider>
  );
};

export default MainContent;

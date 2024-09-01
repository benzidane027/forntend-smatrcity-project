import { useState, useContext, useEffect } from "react";
import LeftBar from "./left_bar/main";
import NavBar from "./nav_bar/main";
import { Content } from "./main_content/main";
import UserContext from "../global/hooks/userContext";
import Login from "./authentication/login";
import { BeatLoader } from "react-spinners";

const Loading = () => (
  <div
    className="d-flex justify-content-center align-items-center"
    style={{ height: "100vh" }}
  >
    <BeatLoader color="blue" size={20} />
  </div>
);
const AfterLogin = () => (
  <div className="homecontent">
    <LeftBar />
    <div className="right-content">
      <NavBar />
      <Content />
    </div>
  </div>
);
const BeforeLogin = () => <Login />;

const MainContent: React.FC = () => {
  const skipLogin=  import.meta.env.VITE_SKIP_LOGIN == "yes"
  
  const [isLogin, setIsLogin] = useState(skipLogin?true:false);
  const [checkingIsLogin, setCheckingIsLogin] = useState(skipLogin?false:true);
  const [accessToken, setAccessToken] = useState("");

  const login = (accessToken: string, refreshToken: string) => {
    localStorage.setItem("smart-city-key", refreshToken);
    setAccessToken(accessToken);
    setIsLogin(true);
    setCheckingIsLogin(false);
  };
  const logout = () => {
    setIsLogin(false);
    setCheckingIsLogin(false);
    localStorage.removeItem("smart-city-key");
    window.location.href="/"
  };
  const checkToken = () => {
    const url = `${import.meta.env.VITE_API_HOST}:${
      import.meta.env.VITE_API_PORT
    }/api/token/refresh/`;

    const refreshToken: string | null = localStorage.getItem("smart-city-key");
    if (refreshToken == null) return setCheckingIsLogin(false);
    fetch(url, {
      method: "post",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        refresh: refreshToken,
      }),
    })
      .then((data) => {
        if (data.status == 200)
          return data.json().then((data) => login(data.access, refreshToken));
        logout();
      })
      .catch((data) => {
        setTimeout(() => checkToken(), 10000);
      });
  };

  useEffect(() => {
    checkToken();    
  }, []);

  return (
    <UserContext.Provider
      value={{
        isLogin,
        accessToken,
        checkToken,
        login,
        logout,
      }}
    >
      {checkingIsLogin ? (
        <Loading />
      ) : isLogin ? (
        <AfterLogin />
      ) : (
        <BeforeLogin />
      )}
    </UserContext.Provider>
  );
};

export default MainContent;

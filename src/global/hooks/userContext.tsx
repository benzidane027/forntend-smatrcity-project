import { createContext } from "react";

const AuthContext = createContext({
  isLogin: false,
  accessToken: "",
  login: (accessToken: string, refreshToken: string) => {},
  logout: () => {},
  checkToken:()=>{}
});
export default AuthContext;

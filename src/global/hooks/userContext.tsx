import { createContext } from "react";

const AuthContext = createContext({
  isLogin: false,
  accessToken: "",
  login: () => {},
  logout: () => {},
});
export default AuthContext;

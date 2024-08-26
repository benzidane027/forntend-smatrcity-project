import { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import UserContext from "../../global/hooks/userContext";

const Login: React.FC = () => {
  const { isLogin, login } = useContext(UserContext);

  return <>Login <Button onClick={login}>Login</Button></>;
};

export default Login;

import { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import UserContext from "../../global/hooks/userContext";

const Login: React.FC = () => {
  const { isLogin, login } = useContext(UserContext);

  return (
    <div className="row p-5 m-0" style={{ height: "100vh" }}>
      {/* Login <Button onClick={login}>Login</Button> */}
      <div className="col-sm-12 col-md-6">
        <div className="h-100 d-flex justify-content-center align-items-center">
          one
        </div>
      </div>

      <div className="col-sm-12 col-md-6">
        <div className="h-100 d-flex justify-content-center align-items-center ">
          two
        </div>
      </div>
    </div>
  );
};

export default Login;

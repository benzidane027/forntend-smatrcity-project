import { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import UserContext from "../../global/hooks/userContext";
import img from "../../assets/logo_algeria.png";
import neocity from "../../assets/neocity.png";

const Login: React.FC = () => {
  const { isLogin, login } = useContext(UserContext);

  return (
    <div className="row p-0 m-0" style={{ height: "100vh", minWidth: "460px" }}>
      {/* Login <Button onClick={login}>Login</Button> */}
      <div
        className="col-sm-12 col-md-6 mb-sm-5"
        style={{ borderRight: " 1px solid rgb(0, 173, 241)" }}
      >
        <div className="h-100 d-flex justify-content-center align-items-center flex-column">
          <div className="d-flex flex-row justify-content-center align-items-center ">
            <img src={img} width={95} />
            <span className="fs-1 fw-bold text-primary ms-3">
              Wilaya <br /> d'Alger
            </span>
          </div>
          <div className="d-flex flex-column mt-4 ustify-content-center align-items-center">
            <div className="d-flex flex-row align-items-center">
              <img src={neocity} width={40} />
              <span className="fs-2 fw-bold ms-2">neocity</span>
            </div>
            <span className="text-center text-primary mt-3">
              La plateforme unifiée pour une ville <br /> connectée et
              intelligente
            </span>
          </div>
        </div>
      </div>

      <div className="col-sm-12 col-md-6">
        <div className="h-100 d-flex justify-content-center align-items-center flex-column">
          <div className="col-7 col-sm-6 col-md-9 col-lg-7">
            <span className="text-primary fw-bold">username</span>
            <input
              type="text"
              className="form-control bg-secondary bg-opacity-25"
              aria-describedby="basic-addon1"
            />
          </div>
          <div className="mt-4 mb-5 col-7 col-sm-6  col-md-9 col-lg-7">
            <span className="text-primary fw-bold">password</span>
            <input
              type="text"
              className="form-control bg-secondary bg-opacity-25"
              aria-describedby="basic-addon1"
            />
          </div>
          <div className="col-7  col-sm-6 col-md-9 col-lg-7">
            <button type="button" className="btn btn-primary w-100">
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

/* eslint-disable prefer-const */
import { useContext, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import UserContext from "../../global/hooks/userContext";
import imgLogo from "../../assets/logo_algeria.png";
import neocityImg from "../../assets/neocity.png";
import { BeatLoader } from "react-spinners";

enum state {
  NO_STATE,
  LOADING,
  SUCCESS,
  ERROR,
}

const Login: React.FC = () => {
  const { login } = useContext(UserContext);

  const [fetchingState, setFetchingState] = useState<state>(state.NO_STATE);
  const [userValidation, setUserValidation] = useState<string>("");
  const [passValidation, setPassValidation] = useState<string>("");
  const [serverValidation, setServerValidation] = useState<string>("");

  const usernameInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);
  const serverMsgRef = useRef<HTMLButtonElement>(null);

  const _login = () => {
    const username = usernameInputRef.current?.value;
    const password = passwordInputRef.current?.value;
    
    setFetchingState(state.LOADING);
    setServerValidation("");
    serverMsgRef.current?.classList.remove("is-invalid");

    if (!isValidate()) return setFetchingState(state.NO_STATE);

    const url = `${import.meta.env.VITE_API_HOST}:${
      import.meta.env.VITE_API_PORT
    }/api/token/`;

    fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    })
      .then((data) => {
        if (data.status == 200)
          return data.json().then((data) => login(data.access, data.refresh));
        setFetchingState(state.NO_STATE);
        serverMsgRef.current?.classList.add("is-invalid");
        setServerValidation(
          "user not found . please update your login information"
        );
      })
      .catch((data) => {
        setServerValidation("please try again later");
        setFetchingState(state.NO_STATE);
      });
  };
  const isValidate = () => {
    const username = usernameInputRef.current?.value;
    const password = passwordInputRef.current?.value;

    let usernameError: string[] = [];
    let passwordError: string[] = [];

    if (username!.length < 5 || username!.length > 20) {
      usernameError.push("username should be between 5-20 character");
    }
    if (!/^[a-zA-Z0-9]+$/.test(username!)) {
      usernameError.push("username should be contain only alphabet or numeric");
    }
    if (usernameError.length) {
      setUserValidation(usernameError.join(" , "));
      usernameInputRef.current?.classList.add("is-invalid");
    } else {
      setUserValidation("");
      usernameInputRef.current?.classList.remove("is-invalid");
    }
    if (password!.length < 8) {
      passwordError.push("password should be more than 8 character");
    }
    if (!/[A-Z]/.test(password!)) {
      passwordError.push(
        "password should has at least one upper case  letter"
      );
    }
    if (!/[a-z]/.test(password!)) {
      passwordError.push("password should has at least one lower case letter");
    }
    if (!/\d/.test(password!)) {
      passwordError.push("password should has at least one digits");
    }
    if (!/[^a-zA-Z0-9]/.test(password!)) {
      passwordError.push("password should has at least one special character");
    }

    if (passwordError.length) {
      setPassValidation(passwordError.join(","));
      passwordInputRef.current?.classList.add("is-invalid");
    } else {
      setPassValidation("");
      passwordInputRef.current?.classList.remove("is-invalid");
    }
    return usernameError.length + passwordError.length == 0;
  };

  return (
    <div className="row p-0 m-0" style={{ height: "100vh", minWidth: "460px" }}>
      <div
        className="col-sm-12 col-md-6 mb-sm-5"
        style={{
          borderRight: "3px solid",
          borderImage:
            "linear-gradient(to top, rgba(108,219,141,0) 25%,#0d6efd 25%,#0d6efd 75%,rgba(108,219,141,0) 75%)",
          borderImageSlice: 1,
          transition: "width 300ms ease-in-out",
        }}
      >
        <div className="h-100 d-flex justify-content-center align-items-center flex-column">
          <div className="d-flex flex-row justify-content-center align-items-center ">
            <img src={imgLogo} width={95} />
            <span className="fs-1 fw-bold text-primary ms-3">
              Wilaya <br /> d'Alger
            </span>
          </div>
          <div className="d-flex flex-column mt-4 ustify-content-center align-items-center">
            <div className="d-flex flex-row align-items-center">
              <img src={neocityImg} width={40} />
              <span className="fs-2 fw-bold ms-2">neocity</span>
            </div>
            <span className="text-center text-primary mt-3">
              La plateforme unifiée pour une ville <br /> connectée et
              intelligente
            </span>
          </div>
        </div>
      </div>

      <div
        className="col-sm-12 col-md-6"
        style={{ transition: "width 300ms ease-in-out" }}
      >
        <div className="h-100 d-flex justify-content-center align-items-center flex-column">
          <div className="col-7 col-sm-6 col-md-9 col-lg-6">
            <span className="text-primary fw-bold">username</span>
            <input
              ref={usernameInputRef}
              type="text"
              className="form-control bg-secondary bg-opacity-25 "
              aria-describedby="basic-addon1"
            />
            <div id="validationServer03Feedback" className="invalid-feedback">
              <small>{userValidation}</small>
            </div>
          </div>
          <div className="mt-4 mb-5 col-7 col-sm-6  col-md-9 col-lg-6">
            <span className="text-primary fw-bold">password</span>
            <input
              ref={passwordInputRef}
              type="password"
              className="form-control bg-secondary bg-opacity-25"
              aria-describedby="basic-addon1"
            />
            <div id="validationServer03Feedback" className="invalid-feedback">
              <small> {passValidation}</small>
            </div>
          </div>
          <div className="col-7 col-sm-6 col-md-9 col-lg-6">
            <button
              type="button"
              className="btn btn-primary w-100 fw-bold is-invalid"
              onClick={_login}
              ref={serverMsgRef}
            >
              {fetchingState == state.LOADING ? (
                <BeatLoader color="white" size={10} />
              ) : (
                "Login"
              )}
            </button>
            <div
              id="validationServer03Feedback"
              className="invalid-feedback text-center"
            >
              <small> {serverValidation}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

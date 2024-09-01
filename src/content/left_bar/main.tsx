import { useContext, useEffect, useState } from "react";
import {
  FaTable,
  FaUser,
  FaLightbulb,
  FaObjectGroup,
  FaLocationArrow,
  FaCopyright,
  FaStar,
  FaDoorOpen,
} from "react-icons/fa";
import { router } from "../main_content/main";
import neocity from "../../assets/neocity.svg";
import { range } from "../../utils/main";
import UserContext from "../../global/hooks/userContext";
import imgLogo from "../../assets/logo_algeria.png";

const LOCATION = [
  "/dashboard",
  "/admin",
  "/solutions",
  "/resource",
  "/location",
];

const LeftBar: React.FC = () => {
  const { logout } = useContext(UserContext);
  const [listmenu, setListmenu] = useState(range(0, 5).map((v) => true));
  const clickAction = (nav_to: string, _x: number) => {
    setListmenu(range(0, 5).map((value) => _x == value));
    router.navigate(nav_to);
  };
  useEffect(() => {
    const location: string = router.state.location.pathname;
    setListmenu(
      range(0, 5).map((value) => LOCATION.indexOf(location) == value)
    );
  }, []);
  return (
    <div className="LeftBar">
      <div className="d-flex flex-row justify-content-center align-items-center ">
        <img src={imgLogo} width={50} />
        <span className="fs-5 fw-bold text-white ms-3">
          Wilaya <br /> d'Alger
        </span>
      </div>
      <div className="Menubox">
        <div
          className={listmenu[0] == false ? "my-btn-box" : "my-btn-box-clicked"}
          onClick={() => clickAction("/dashboard", 0)}
        >
          <FaTable />
          <div className="space"></div>
          <div>Tableau de bord</div>
        </div>
        <div
          className={listmenu[1] == false ? "my-btn-box" : "my-btn-box-clicked"}
          onClick={() => clickAction("/admin", 1)}
        >
          <FaUser />
          <div className="space"></div>
          <div>Administrateur</div>
        </div>
        <div
          className={listmenu[2] == false ? "my-btn-box" : "my-btn-box-clicked"}
          onClick={() => clickAction("/solutions", 2)}
        >
          <FaLightbulb />
          <div className="space"></div>
          <div>Solutions</div>
        </div>
        <div
          className={listmenu[3] == false ? "my-btn-box" : "my-btn-box-clicked"}
          onClick={() => clickAction("/resource", 3)}
        >
          <FaObjectGroup />
          <div className="space"></div>
          <div>Resources</div>
        </div>
        <div
          className={listmenu[4] == false ? "my-btn-box" : "my-btn-box-clicked"}
          onClick={() => clickAction("/location", 4)}
        >
          <FaLocationArrow />
          <div className="space"></div>
          <div>Localisation</div>
        </div>
      </div>
      <div className="footer">
        <div className="my-btn" onClick={() => logout()}>
          <FaDoorOpen />
          Logout
        </div>
        <div className="logo">
          <img src={neocity} alt="React Logo" />
        </div>
        <div className="copyright">
          <FaCopyright />
          <p>2024 NEOCITY</p>
        </div>
      </div>
    </div>
  );
};
export default LeftBar;

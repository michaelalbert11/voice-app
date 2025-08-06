import { NavLink, Outlet, useNavigate } from "react-router";
import classes from "./navbar.module.css"; // Assuming you have some styles in this file
import mic from "../../../assets/mic.svg";
import search from "../../../assets/search.svg";
import VoiceNavigation from "../../voice-navigation/voice-navigation";
import { useEffect, useRef, useState } from "react";

export const NavBar = () => {
  const [modal, setModal] = useState(false);
  const [input, setInput] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);
  const btnRef = useRef(null);
  const handleClose = () => {
    setModal(false);
  };
  const handleOpen = () => {
    setModal(true);
  };

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (["home", "about", "tour", "plan"].includes(input)) {
      if (input === "home") {
        navigate("/");
      } else {
        navigate(`/${input}`);
      }
      setInput("");
    } else {
      setIsInvalid(true);
    }
  };

  return (
    <>
      <header className={`${classes.navbar}`}>
        <nav>
          <ul className="">
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? classes.active : "")}
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? classes.active : "")}
                to="/about"
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? classes.active : "")}
                to="/tour"
              >
                Tour
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? classes.active : "")}
                to="/plan"
              >
                Plan
              </NavLink>
            </li>
          </ul>
        </nav>
        <section>
          <section>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="search"
                value={input}
                onChange={(e) => {
                  setIsInvalid(false);
                  setInput(e.target.value.trim().toLowerCase());
                }}
              />
              <button ref={btnRef} type="submit">
                <img src={search} alt="" />
              </button>
            </form>
            {isInvalid && (
              <p style={{ fontSize: "14px", color: "red" }}>Invalid Search</p>
            )}
          </section>

          <button onClick={handleOpen}>
            <img src={mic} />
          </button>
        </section>
      </header>
      <VoiceNavigation
        open={modal}
        onClose={handleClose}
        setInputValue={setInput}
      />
      <Outlet />
    </>
  );
};

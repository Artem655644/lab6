import React from "react";
import { NavLink } from "react-router-dom";

const Nav: React.FC = () => {
  return (
    <nav className="main-nav" aria-label="Основная навигация">
      <NavLink to="/posts">Посты</NavLink>
      <NavLink to="/dogs">Собаки</NavLink>
      <NavLink to="/weather">Погода</NavLink>
    </nav>
  );
};

export default Nav;
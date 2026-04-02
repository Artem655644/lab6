import React from "react";
import Nav from "./Nav";

const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <h1>Лабораторная работа №6</h1>
        </div>
        <Nav />
      </div>
    </header>
  );
};

export default Header;
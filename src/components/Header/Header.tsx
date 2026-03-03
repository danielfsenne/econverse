import React from "react";
import "./Header.scss";

export default function Header() {
  return (
    <>
    <div className="page-wrapper">

    <div className="top-bar">
        <img src="/assets/images/Group833.png" alt="Imagem 2" className="top-bar-img" />
         <img src="/assets/images/Group845.png" alt="Imagem 1" className="top-bar-img" />
        <img src="/assets/images/Group832.png" alt="Imagem 3" className="top-bar-img" />
    </div>
    <header className="header">
      <img
        src="/assets/images/Group35.png"
        alt="Logo"
        className="header-logo"
      />
     <label className="search-label">
        <img src="/assets/icons/MagnifyingGlass.png" alt="Buscar" className="search-icon" />
        <input
          type="text"
          placeholder="O que você está buscando?"
        />
      </label>
      <div className="side-block">
        <img src="/assets/icons/Group.png" alt="Icon 1" className="side-block-icon" />
        <img src="/assets/icons/Heart.png" alt="Icon 2" className="side-block-icon" />
        <img src="/assets/icons/UserCircle.png" alt="Icon 3" className="side-block-icon" />
        <img src="/assets/icons/ShoppingCart.png" alt="Icon 4" className="side-block-icon" />
      </div>
    </header>
    <hr />
      <div className="categories">
     <span>Todas as Categorias</span>
      <span>Supermercado</span>
      <span>Livros</span>
      <span>Moda</span>
      <span>Lançamentos</span>
      <span className="special-category">Ofertas do dia</span>
      <span className="category-with-icon">
        <img src="/assets/icons/CrownSimple.png" alt="Assinaturas" className="category-icon" />
        Assinaturas</span>
    </div>
    </div>
    </>
  );
}
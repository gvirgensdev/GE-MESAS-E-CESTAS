import { useState } from 'react';

function Header() {

  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="header">

      <div className="logo">
        GE Mesas e Cestas
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuAberto}
        aria-controls="menu-principal"
      >
        {menuAberto ? '✕' : '☰'}
      </button>

      <nav
        id="menu-principal"
        className={`menu ${menuAberto ? 'ativo' : ''}`}
      >
        <a href="#inicio" onClick={() => setMenuAberto(false)}>Início</a>

        <a href="#sobre" onClick={() => setMenuAberto(false)}>Sobre mim</a>

        <a href="#servicos" onClick={() => setMenuAberto(false)}>Serviços</a>

        <a href="#galeria" onClick={() => setMenuAberto(false)}>Galeria</a>

        <a href="#contato" onClick={() => setMenuAberto(false)}>Contato</a>
      </nav>

    </header>
  );
}

export default Header;
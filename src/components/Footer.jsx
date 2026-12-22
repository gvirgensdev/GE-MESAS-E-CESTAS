function Footer() {
  return (
    <footer className="footer" id="contato">

      <h2>GE Mesas e Cestas</h2>

      <p>Transformando momentos em memórias especiais.</p>

      <div className="footer-divider"></div>

      <p>
        © {new Date().getFullYear()} GE Mesas e Cestas.
        Todos os direitos reservados.
      </p>

      <p className="footer-creditos">
        Desenvolvido por{' '}
        <a
          href="https://github.com/gvirgensdev"
          target="_blank"
          rel="noopener noreferrer"
        >
          Gabriel das Virgens
        </a>
      </p>

    </footer>
  )
}

export default Footer
import cestas from '../assets/images/cestas.webp'
import lanches from '../assets/images/lanches.webp'
import mesas from '../assets/images/mesas.webp'
import sobremesas from '../assets/images/sobremesas.webp'



function Servicos() {
  return (
    <section className="servicos" id="servicos">

      <h2>Nossos Serviços</h2>

      <p>Sabores especiais para momentos inesquecíveis.</p>

      <div className="servicos-grid">

        <div className="servico-card">
          <img src={cestas} alt="Cestas personalizadas" />
          <h3>Cestas Personalizadas</h3>
          <p>Presentes preparados com carinho para ocasiões especiais.</p>
        </div>

        <div className="servico-card">
          <img src={mesas} alt="Mesas decoradas" />
          <h3>Mesas Decoradas</h3>
          <p>Elegância e sabor para suas celebrações.</p>
        </div>

        <div className="servico-card">
          <img src={lanches} alt="Lanches artesanais" />
          <h3>Lanches</h3>
          <p>Delícias preparadas para eventos e confraternizações.</p>
        </div>

        <div className="servico-card">
          <img src={sobremesas} alt="Sobremesas" />
          <h3>Sobremesas</h3>
          <p>Sabores que tornam cada momento ainda mais especial.</p>
        </div>

      </div>

    </section>
  )
}

export default Servicos
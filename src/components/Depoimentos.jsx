import depoimento01 from '../assets/images/depoimentos/depoimento-01.png'
import depoimento02 from '../assets/images/depoimentos/depoimento-02.png'
import depoimento03 from '../assets/images/depoimentos/depoimento-03.png'

function Depoimentos() {
  return (
    <section className="depoimentos" id="depoimentos">

      <h2>Quem conhece, recomenda</h2>

      <p>
        O carinho de quem já vivenciou momentos
        especiais com a GE Mesas e Cestas.
      </p>

      <div className="depoimentos-grid">

        <img src={depoimento01} alt="Depoimento 1" />

        <img src={depoimento02} alt="Depoimento 2" />

        <img src={depoimento03} alt="Depoimento 3" />

      </div>

    </section>
  )
}

export default Depoimentos
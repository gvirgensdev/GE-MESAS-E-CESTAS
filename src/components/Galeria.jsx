import evento from '../assets/videos/evento-01.mp4'
import cesta01 from '../assets/images/cesta-01.webp'
import cesta02 from '../assets/images/cesta-02.webp'

function Galeria() {
    return (
        <section className="galeria" id="galeria">

            <h2>Nossos Momentos</h2>

            <p>
                Cada detalhe é preparado com carinho para
                transformar momentos em lembranças especiais.
            </p>

            <div className="galeria-grid">

                <img
                    src={cesta01}
                    alt="Cesta de café da manhã personalizada"
                />

                <video
                    src={evento}
                    controls
                    preload="metadata"
                    playsInline
                />

                <img
                    src={cesta02}
                    alt="Detalhes da cesta de café da manhã"
                />

            </div>

        </section>
    )
}

export default Galeria
import banner from '../assets/images/banner.png';

function Hero() {
    return (
        <section
            id="inicio"
            className="hero"
            style={{ backgroundImage: `url(${banner})` }}
        >

            <div className="hero-content">

                <span>GE MESAS E CESTAS</span>

                <h1>
                    Transformando momentos especiais
                    em memórias inesquecíveis.
                </h1>

                <p>
                    Cestas personalizadas e mesas decorativas,
                    preparadas com amor, carinho e atenção
                    a cada detalhe.
                </p>

                <a href="#servicos" className="hero-button">
                    Conheça nosso trabalho
                </a>

            </div>

        </section>
    );
}

export default Hero;
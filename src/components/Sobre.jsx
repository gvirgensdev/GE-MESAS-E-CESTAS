import geise from '../assets/images/geise.png';

function Sobre() {
    return (
        <section id="sobre" className="sobre">

            <div className="sobre-imagem">
                <img src={geise} alt="Geise, idealizadora da GE Mesas e Cestas" />
            </div>

            <div className="sobre-texto">

                <span>QUEM ESTÁ POR TRÁS DE CADA DETALHE</span>

                <h2>Prazer, sou a Geise!</h2>

                <p>
                    Tenho 25 anos e sou a idealizadora da
                    GE Mesas e Cestas.
                </p>

                <p>
                    Sempre fui apaixonada por trabalhos manuais
                    e decoração. Foi na criação de cestas de
                    café da manhã e mesas decorativas para
                    eventos que encontrei uma maneira de
                    transformar essa paixão em algo especial.
                </p>

                <p>
                    Cada criação carrega um pedacinho de mim,
                    da minha dedicação e do meu amor pelo
                    que faço.
                </p>

                <p>
                    Quero fazer parte dos seus momentos
                    especiais, proporcionando experiências
                    inesquecíveis, cheias de afeto,
                    cuidado e significado.
                </p>

                <span className="assinatura">
                    Com carinho, Geise.
                </span>

            </div>

        </section>
    );
}

export default Sobre;
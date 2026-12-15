import V8 from "./assets/motor-v8-original-dots-laranja.gif";

export default function App() {
  return (
    <main className="page">

      {/* APRESENTAÇÃO */}
      <section className="hero-section">

        <img src={V8} alt="Motor V8" className="motor" />

        <header className="header">
          <h3 className="dotFonts">
            Pneumatic Studios<span className="orange">.</span>
          </h3>

          <nav>
            <a href="https://discord.gg/fQ6HeaeGc3">contato</a>
            <a href="https://github.com/PneumaticStudios">github</a>
          </nav>
        </header>

        <div className="hero">
          <div className="eyebrow">
            Estúdio Independente de Software
          </div>

          <h1 className="name">
            Pneumatic<br />
            <span>Studios.</span>
          </h1>

          <p className="description">
            um studio de criação de sofware buscando a perfeição em nosso trabalho
          </p>

          <div className="line" />

          <div className="hero-bottom">
            <div className="status" />
            Criatividade e precisão em cada solução.
          </div>
        </div>

        <div className="scroll-indicator">
          DESLIZE PARA EXPLORAR <span>↓</span>
        </div>

        <div className="hero-index">01 / 03</div>

      </section>


      {/* SOBRE NÓS */}
      <section className="about-section" id="about">

        <div className="section-heading">
          <span className="eyebrow">02 — O QUE Fizemos até hoje ?</span>
          <h2>Ideias que se tornaram <span>realidade.</span></h2>
        </div>


        {/* PRIMEIRO BLOCO */}
        <article className="feature feature-left">

          <div className="image-slot">
            <div className="image-placeholder">
              
            </div>
          </div>

          <div className="feature-content">
            <span className="feature-number">01 — Compactador de texto</span>

            <h3>Pneumatic<br /><span>Press.</span></h3>

            <p>
              conseguimos fazer com que qualquer palavra da lingua portuguesa ocupe apenas 4 bytes, alem disso, estamos a buscar o compactamento de frases usando o mesmo método para que possamos reduzir o máximo possivel de um txt
            </p>

            <div className="feature-line" />

            <span className="feature-tag">
              SOFTWARE / BASEADO EM RUST
            </span>
          </div>

        </article>


        {/* SEGUNDO BLOCO */}
        <article className="feature feature-right">

          <div className="image-slot">
            <div className="image-placeholder2">
              <span>EM BREVE</span>
              <span className="placeholder-icon"></span>
            </div>
          </div>

          <div className="feature-content">
            <span className="feature-number">02 - otimizador de sistemas</span>

            <h3>Em<br /><span>Breve</span></h3>

            <p>
              em breve desenvolveremos um otimizador de sistemas operacionais que consiste em desativar TODOS os recursos que não são utilizados dentro do seu OS. o foco é fazer para funcionar em qualquer sistema, seja Windows, Linux ou Mac.
            </p>

            <div className="feature-line" />

            <span className="feature-tag">
              INOVAÇÃO / PESQUISA
            </span>
          </div>

        </article>

      </section>


      {/* RODAPÉ */}
      <footer className="footer">
        <div className="footer-brand">
          Pneumatic Studios<span className="orange">.</span>
        </div>

        <div className="footer-copy">
          © 2026 — Desenvolvido por Eduardo Bissoli.
        </div>

        <div className="footer-end">
          BRASIL <span>///</span> TODOS OS DIREITOS RESERVADOS
        </div>
      </footer>

    </main>
  );
}

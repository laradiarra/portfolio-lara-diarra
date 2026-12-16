import HeroArtwork from './HeroArtwork';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__eyebrow">Portfólio pessoal</p>

          <h1 className="hero__title">
            Dados, software e inteligência territorial.
          </h1>

          <p className="hero__description">
            Sou Lara Carolina Batista Costa, analista de dados com atuação em
            engenharia de dados e desenvolvimento web. Crio soluções que conectam
            dados, território e tecnologia.
          </p>

          <div className="hero__actions">
            <a className="button button--primary" href="#projetos">
              Ver projetos
            </a>
            <a className="button button--secondary" href="#blog">
              Ler o blog
            </a>
          </div>
        </div>

        <HeroArtwork />
      </div>
    </section>
  );
}

export default Hero;

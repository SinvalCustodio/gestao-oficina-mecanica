import { Link } from 'react-router-dom';
import Icon from '../layout/Icon';

const AuthLayout = ({ step, eyebrow, title, description, cardClassName = '', children }) => (
  <main className="login-screen">
    <section className="login-story" aria-label="Garagem+, gestão automotiva">
      <Link className="login-brand brand-lockup" to="/login">
        <span className="brand-mark"><Icon name="wrench" size={20} /></span>
        <span className="brand-type"><strong>garagem<span>+</span></strong><small>GESTÃO AUTOMOTIVA</small></span>
      </Link>

      <div className="story-content">
        <span className="eyebrow eyebrow-light">
          <span className="story-indicator" />
          GESTÃO INTELIGENTE PARA SUA OFICINA
        </span>
        <h1>Seu próximo<br />grande serviço<br />começa <span>por aqui.</span></h1>
        <p>Clientes, veículos e ordens de serviço em um só lugar. Mais organização para você focar no que importa: fazer acontecer.</p>

        <div className="story-showcase" aria-hidden="true">
          <div className="showcase-caption"><span>OFICINA EM MOVIMENTO</span><span>01 — 03</span></div>
          <div className="showcase-illustration">
            <div className="showcase-glow" />
            <div className="showcase-orbit showcase-orbit-one" />
            <div className="showcase-orbit showcase-orbit-two" />
            <svg className="showcase-car" viewBox="0 0 400 180" fill="none">
              <path d="m75 111 19-40c5-11 13-18 25-21l43-10c10-3 17-8 25-17l17-19c5-6 12-9 20-9h54c11 0 19 5 26 15l34 49 34 15c12 5 18 14 20 26l3 25H54l4-16c2-9 7-14 17-18Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="m132 68 18-33c4-7 9-11 17-12l39-9-5 54h-69Zm81-54 42-1c8 0 14 4 19 11l29 42H209l4-52Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="m81 111 237 1m-167-57 60 1m21 0h62M66 126h22m226 1h22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="119" cy="127" r="26" fill="#19211e" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="119" cy="127" r="10" stroke="currentColor" strokeWidth="2" />
              <circle cx="300" cy="128" r="26" fill="#19211e" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="300" cy="128" r="10" stroke="currentColor" strokeWidth="2" />
              <path d="M56 96h30m259 1h20" stroke="#C9F27A" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <span className="showcase-stamp"><Icon name="wrench" size={18} /><span>PRONTO<br />PRA RODAR</span></span>
          </div>
          <div className="showcase-progress"><span /></div>
        </div>
      </div>

      <div className="story-footer">
        <span>FEITO PARA QUEM FAZ ACONTECER.</span>
        <span>© GARAGEM+ 2026</span>
      </div>
    </section>

    <section className="login-panel">
      <div className="login-panel-top"><span>ÁREA DA EQUIPE</span><span>{step}</span></div>
      <div className={`login-card ${cardClassName}`.trim()}>
        <span className="login-icon"><Icon name="wrench" size={21} /></span>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p className="login-description">{description}</p>
        {children}
      </div>
      <div className="login-panel-footer"><span>ACESSO DA EQUIPE DA OFICINA</span><span>GESTÃO SEM COMPLICAÇÃO <Icon name="arrow" size={13} /></span></div>
    </section>
  </main>
);

export default AuthLayout;

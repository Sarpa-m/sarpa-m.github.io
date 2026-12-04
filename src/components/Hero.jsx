export default function Hero() {
  return (
    <header className="pf-hero" id="hero">
      <div className="pf-container">
        <div className="pf-hero__content">
          <p className="pf-hero__role">Segurança da Informação · GRC &amp; Automação</p>

          <h1 className="pf-hero__name">Maurício Sarpa</h1>

          <p className="pf-hero__summary">
            Atuação em Governança, Risco e Conformidade na AuditSafe, com base sólida
            em infraestrutura de redes, sistemas Linux/Windows e desenvolvimento de
            automações aplicadas a dados e operações.
          </p>

          <div className="pf-hero__meta">
            <span>Mogi Mirim / São Paulo, SP</span>
            <span>Engenharia da Computação — FHO</span>
          </div>

          <div className="pf-hero__actions">
            <a href="#experiencia" className="pf-btn pf-btn--primary">
              Ver trajetória
            </a>
            <a href="#contato" className="pf-btn pf-btn--secondary">
              Entrar em contato
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

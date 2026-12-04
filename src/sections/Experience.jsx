const experiences = [
  {
    role: 'Assistente de Segurança da Informação',
    company: 'AuditSafe',
    location: 'São Paulo, SP · Híbrido',
    period: 'Mai 2026 – Atual',
    items: [
      'Atuação no time de GRC (Governança, Risco e Conformidade) com foco em auditoria de segurança da informação, SoD (Segregação de Funções) e Acesso Crítico.',
      'Elaboração de relatórios técnicos e status report de projetos.',
      'Elaboração e revisão de políticas, normas e procedimentos de segurança da informação.',
      'Registro de atividades e acompanhamento de demandas na ferramenta Jira.',
      'Desenvolvimento de automações e ferramentas internas, incluindo a elaboração de automações para criação de matriz de SoD e Acesso Crítico.',
      'Revisões periódicas de acessos, análise de riscos, controles internos e atendimento a auditorias.',
    ],
  },
  {
    role: 'Analista de Suporte Júnior',
    company: 'EtheriumTech',
    location: 'Barueri, SP',
    period: 'Ago 2025 – Abr 2026',
    items: [
      'Administração de ambientes virtualizados (VMware) e infraestrutura de rede.',
      'Padronização e documentação de processos técnicos de infraestrutura.',
      'Implementação e monitoramento de políticas de segurança em firewalls FortiGate.',
      'Resolução analítica de problemas complexos de redes e sistemas.',
    ],
  },
  {
    role: 'Estagiário de Suporte e Redes',
    company: 'Prefeitura de Mogi Mirim',
    location: 'Mogi Mirim, SP',
    period: 'Jul 2023 – Jul 2025',
    items: [
      'Coleta de dados e monitoramento de infraestrutura municipal via videomonitoramento e firewalls.',
      'Apoio na implantação de soluções tecnológicas para departamentos internos.',
      'Help Desk com documentação de atendimentos e soluções aplicadas.',
      'Troubleshooting em redes de fibra óptica e manutenção de hardware.',
    ],
  },
  {
    role: 'Presidente',
    company: 'Ordem DeMolay — Capítulo Mogi Mirim',
    location: 'Mogi Mirim, SP',
    period: 'Jul 2022 – Jan 2023',
    items: [
      'Liderança de equipe com mais de 120 voluntários em projetos sociais e filantrópicos.',
      'Planejamento estratégico, gestão de recursos financeiros e resolução de crises.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experiencia" className="pf-section pf-section--alt" aria-labelledby="exp-heading">
      <div className="pf-container pf-section-grid">
        <div className="pf-section-aside">
          <h2 id="exp-heading" className="pf-section-title">Experiência</h2>
          <p className="pf-section-meta">Trajetória &amp; Formação</p>
        </div>

        <div>
          <div className="pf-exp-list">
            {experiences.map((exp) => (
              <article key={`${exp.company}-${exp.period}`} className="pf-exp-card">
                <div className="pf-exp-card__head">
                  <h3 className="pf-exp-card__role">{exp.role}</h3>
                  <span className="pf-exp-card__period">{exp.period}</span>
                </div>
                <p className="pf-exp-card__company">
                  {exp.company} · {exp.location}
                </p>
                <ul className="pf-exp-card__items">
                  {exp.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="pf-edu-card">
            <div>
              <h3 className="pf-edu-card__title">Engenharia da Computação</h3>
              <p className="pf-edu-card__sub">FHO | Fundação Hermínio Ometto — Araras, SP</p>
            </div>
            <span className="pf-edu-card__period">2020 – 2027</span>
          </div>
        </div>
      </div>
    </section>
  );
}

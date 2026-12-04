const skillGroups = [
  {
    label: 'Segurança da Informação & GRC',
    items: ['GRC', 'ISO/IEC 27001', 'SoD', 'Acesso Crítico', 'Auditoria de SI', 'Políticas de Segurança'],
  },
  {
    label: 'Infraestrutura & Redes',
    items: ['Linux', 'Windows Server', 'VMware', 'Active Directory', 'FortiGate', 'Redes L2/L3'],
  },
  {
    label: 'Desenvolvimento',
    items: ['PHP', 'Node.js', 'Git', 'APIs REST'],
  },
  {
    label: 'Dados & IA',
    items: ['LLMs', 'Banco de Dados', 'Zabbix', 'Automação'],
  },
  {
    label: 'Idiomas',
    items: ['Espanhol (Intermediário)', 'Inglês (Básico)'],
    wide: true,
  },
];

export default function About() {
  return (
    <section id="sobre" className="pf-section" aria-labelledby="sobre-heading">
      <div className="pf-container pf-section-grid">
        <div className="pf-section-aside">
          <h2 id="sobre-heading" className="pf-section-title">Sobre</h2>
          <p className="pf-section-meta">Perfil &amp; Competências</p>
        </div>

        <div>
          <div className="pf-prose">
            <p>
              Profissional de TI cursando <strong>Engenharia da Computação</strong>,
              com base sólida em infraestrutura, redes e desenvolvimento de software.
            </p>
            <p>
              Perfil analítico e proativo, com foco em{' '}
              <strong>IA aplicada, automação de processos e análise de dados</strong>.
              Busco transformar lógica de programação e experiência técnica em
              soluções que otimizem operações e gerem resultados reais.
            </p>
            <p>
              Baseado em <strong>Mogi Mirim, SP</strong> — disponível para
              atuação remota ou híbrida.
            </p>
          </div>

          <div className="pf-skills-grid">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className={`pf-skill-card${group.wide ? ' pf-skill-card--wide' : ''}`}
              >
                <h3 className="pf-skill-card__title">{group.label}</h3>
                <div className="pf-skill-list">
                  {group.items.map((item) => (
                    <span key={item} className="pf-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

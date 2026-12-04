# Regras de Web Design — sarpa.dev

> **Direção estética:** *Technical Audit & Engineering Ledger*
> **Status:** Normativo e obrigatório. Toda nova página, seção ou componente criado neste repositório **DEVE** seguir estritamente estas regras.

---

## 1. Princípios Fundamentais

1. **Clareza técnica acima de ornamento:** O visual deve transmitir precisão, sobriedade e legibilidade de um relatório técnico/auditoria. Evite gradientes decorativos, glassmorphism excessivo, sombras pesadas ou animações chamativas.
2. **Hierarquia por contraste e tipografia:** A separação visual é feita por superfícies escuras discretas (`--pf-bg` vs `--pf-surface`), bordas finas de `1px` e alternância entre fonte sem serifa (`IBM Plex Sans`) e monoespaçada (`IBM Plex Mono`).
3. **Tema escuro único (Dark-only):** Não crie variantes claras sem solicitação explícita. Toda página deve herdar o escopo `.portfolio` ou usar os mesmos tokens `--pf-*`.

---

## 2. Tokens de Cor (Obrigatórios)

Definidos em `src/App.css` dentro de `.portfolio`. Nunca utilize cores hexadecimais soltas para fundos, textos ou bordas quando houver um token correspondente.

| Token | Valor | Uso obrigatório |
|---|---|---|
| `--pf-bg` | `#0B0D10` | Fundo principal da página e fundo interno de cards em seções alternadas |
| `--pf-surface` | `#12151B` | Fundo de seções alternadas (`.pf-section--alt`), cards em seções padrão e botões secundários |
| `--pf-surface-hover` | `#181C24` | Estado `:hover` de botões secundários, links de contato e controles |
| `--pf-border` | `#242A35` | Borda padrão (`1px solid`) de seções, cards, chips e navbar |
| `--pf-border-strong` | `#364050` | Borda em estado `:hover` de cards e botões secundários |
| `--pf-text` | `#F1F3F5` | Títulos (`h1`–`h4`), links padrão, destaques (`strong`) e texto principal de controles |
| `--pf-text-secondary` | `#B0B8C5` | Corpo de texto, parágrafos, itens de lista e labels de navegação |
| `--pf-text-muted` | `#848E9E` | Metadados secundários, subtítulos de empresa/instituição, rodapé e labels auxiliares |
| `--pf-accent` | `#E5A93C` | Acento único (âmbar técnico): CTA primário, role no hero, períodos, foco (`:focus-visible`), hover de links e bordas de destaque |
| `--pf-accent-hover` | `#F0BD5E` | Estado `:hover` do botão primário |
| `--pf-accent-ink` | `#0B0D10` | Texto sobre fundo `--pf-accent` (contraste garantido) |
| `--pf-accent-subtle` | `rgba(229, 169, 60, 0.1)` | Fundo sutil de destaque quando estritamente necessário |

### Regras de Uso de Cor
- **Alternância de superfícies:** Seções consecutivas devem alternar entre `--pf-bg` (`.pf-section`) e `--pf-surface` (`.pf-section--alt`), sempre separadas por `border-top: 1px solid var(--pf-border)`.
- **Contraste de cards:** Cards dentro de fundo `--pf-bg` usam `background: var(--pf-surface)`. Cards dentro de `.pf-section--alt` (`--pf-surface`) usam `background: var(--pf-bg)`.
- **Acento único:** `--pf-accent` (`#E5A93C`) é a única cor de destaque. Não introduza azul/roxo/ciano/verde decorativos fora de indicadores semânticos explícitos.

---

## 3. Tipografia

Fontes carregadas em `index.html` via Google Fonts:

| Token | Família | Uso obrigatório |
|---|---|---|
| `--pf-font-sans` | `'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif` | Títulos, corpo de texto, botões e links de navegação |
| `--pf-font-mono` | `'IBM Plex Mono', monospace` | Metadados, cargos/tags de contexto, datas/períodos, títulos de caixas de competência, chips, e-mail em destaque, links de contato, brand e rodapé |

### Escala e Regras Tipográficas
- **Base:** `16px`, `line-height: 1.65`, cor padrão `--pf-text-secondary`.
- **Títulos (`h1`–`h4`):** `font-family: var(--pf-font-sans)`, `color: var(--pf-text)`, `line-height: 1.15`, `letter-spacing: -0.02em`.
- **Hero H1 (`.pf-hero__name`):** `clamp(2.75rem, 6.5vw, 4.5rem)`, `font-weight: 700`, `letter-spacing: -0.035em`, `line-height: 1.05`.
- **Título de Seção (`.pf-section-title`):** `1.35rem`, `font-weight: 600`.
- **Largura de leitura:** Parágrafos e listas textuais devem limitar a largura máxima entre `56ch` e `65ch`.
- **Números tabulares:** Datas, períodos e contadores em `--pf-font-mono` devem usar `font-variant-numeric: tabular-nums`.

---

## 4. Layout, Grid e Espaçamento

- **Container padrão (`.pf-container`):** `max-width: 1000px`, centralizado, `padding: 0 2rem` (`1.25rem` em `<= 640px`).
- **Padding vertical de seções (`.pf-section`):** `6rem 0` (`4rem 0` em `<= 640px`).
- **Grid de seção com coluna lateral (`.pf-section-grid`):**
  - Desktop: `grid-template-columns: 220px 1fr; gap: 3rem; align-items: start;`
  - A coluna lateral (`.pf-section-aside`) usa `position: sticky; top: 5.5rem;` e contém título (`.pf-section-title`) + metadado mono (`.pf-section-meta`).
  - Tablet/Mobile (`<= 820px`): colapsa para `1fr` com `gap: 1.75rem` e `position: static`.
- **Grid de cards em 2 colunas (`.pf-skills-grid`):**
  - `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem;` (`1fr` em `<= 640px`).
  - **Regra de simetria:** Nunca deixe um card órfão em uma linha incompleta. Caso o número de cards seja ímpar ou um bloco tenha poucos itens (ex.: Idiomas), utilize largura total (`grid-column: 1 / -1` com layout flex horizontal).
- **Raios de borda:** Apenas `--pf-radius-sm` (`4px`) para botões, chips e controles, e `--pf-radius-md` (`6px`) para cards e caixas.

---

## 5. Padrões de Componentes

1. **Navegação (`.pf-nav`):**
   - `position: sticky; top: 0; z-index: 100;`
   - Fundo translúcido `rgba(11, 13, 16, 0.92)` com `backdrop-filter: blur(8px)` e borda inferior `1px solid var(--pf-border)`.
   - Deve incluir menu mobile acessível (`.pf-nav__toggle` com `aria-expanded`, `aria-controls`, `aria-label` dinâmico e fechamento via tecla `Escape`) abaixo de `640px`.
2. **Botões (`.pf-btn`):**
   - Primário (`.pf-btn--primary`): fundo `--pf-accent`, texto `--pf-accent-ink`, borda `1px solid var(--pf-accent)`.
   - Secundário (`.pf-btn--secondary`): fundo `--pf-surface`, texto `--pf-text`, borda `1px solid var(--pf-border-strong)`.
   - Nunca use sombra ou escala no hover; altere apenas `background`, `border-color` e `color`.
3. **Cards (`.pf-skill-card`, `.pf-exp-card`, `.pf-contact-box`):**
   - Borda `1px solid var(--pf-border)`, raio `var(--pf-radius-md)`, padding entre `1.25rem` e `2rem`.
   - Transição suave apenas em `border-color` (`0.15s var(--pf-ease)`) para `--pf-border-strong` no hover.
4. **Card de destaque/barra lateral (`.pf-edu-card`):**
   - Usa `border-left: 3px solid var(--pf-accent)` para diferenciar itens complementares (ex.: formação acadêmica) em layout horizontal (`flex`, `justify-content: space-between`).
5. **Chips/Tags (`.pf-chip`):**
   - Monoespaçados (`0.76rem`), padding `0.25rem 0.6rem`, raio `--pf-radius-sm`, fundo `--pf-bg`, borda `1px solid var(--pf-border)`.

---

## 6. Movimento e Transições

- **Curva padrão:** `--pf-ease: cubic-bezier(0.23, 1, 0.32, 1)`.
- **Duração padrão de microinterações:** `0.15s` (cores e bordas).
- **Entrada inicial (`.pf-hero__content`):** `pfEnter` (`0.35s`, apenas `opacity` e `translateY(12px)`).
- **Movimento reduzido (obrigatório):** Toda animação ou transição deve respeitar `@media (prefers-reduced-motion: reduce)` desativando animações e transições.

---

## 7. Acessibilidade (Obrigatória)

- **Skip link:** Toda página deve iniciar com `<a href="#main-content" className="skip-link">Pular para o conteúdo</a>` apontando para `<main id="main-content">`.
- **Foco visível:** Nunca remova o outline de foco. O padrão obrigatório é `:focus-visible { outline: 2px solid var(--pf-accent); outline-offset: 3px; border-radius: 2px; }`.
- **Semântica e landmarks:** Use `<nav>`, `<header>`, `<main>`, `<section aria-labelledby="...">`, `<article>` e `<footer>` adequadamente.
- **Ícones decorativos:** SVGs puramente visuais devem ter `aria-hidden="true"`.

---

## 8. Breakpoints Responsivos

Use exclusivamente os dois breakpoints padronizados do projeto:
- **`max-width: 820px`:** Colapso do grid de seções (`.pf-section-grid` para `1fr`) e remoção do `sticky` no aside.
- **`max-width: 640px`:** Padding horizontal reduzido para `1.25rem`, troca da navbar desktop pelo botão/menu mobile, redução do padding vertical das seções e colapso de grids internos para `1fr`.

---

## 9. Proibições (Anti-patterns)

- **Não** usar sombras pesadas (`box-shadow` difuso) em cards ou botões.
- **Não** adicionar bordas maiores que `1px` (exceto o indicador lateral `3px` em `.pf-edu-card`).
- **Não** usar `border-radius` acima de `6px` em containers (exceto `50%` em pontos/indicadores circulares).
- **Não** misturar novas famílias tipográficas além de `IBM Plex Sans` e `IBM Plex Mono`.
- **Não** criar páginas fora do wrapper `.portfolio` com estilos globais desconectados deste sistema.

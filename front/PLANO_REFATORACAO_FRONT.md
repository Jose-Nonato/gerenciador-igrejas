# Plano de refatoração do front — identidade IPB Itajaí

## 1. Diagnóstico do front atual

- React 19 + Vite + react-router; **sem biblioteca de UI**; todo o estilo em um único `src/index.css` (~230 linhas), com classes em português (`.botao`, `.cartao`, `.selo`…).
- 20 páginas e ~45 componentes (~6.300 linhas). Já existem bons blocos reutilizáveis: `Campo`, `CampoSelect`, `Dialogo`, `DialogoConfirmar`, `CartaoAuth`, `Carregando`.
- Tokens de cor já existem como variáveis CSS (`--primaria`, `--fundo`…), então a troca de identidade é barata. Primária atual: azul `#1f4e8c`.
- Dark mode só por `prefers-color-scheme` (sem alternância manual).
- Marca é só texto ("Gerenciador de Igrejas"): a logo não aparece em lugar nenhum; o favicon é o padrão do Vite.
- Problemas de UX visíveis no código:
  - Menu superior com até 8 links em linha (`Layout.tsx`): quebra em várias linhas no celular.
  - Combinações de cores dos selos repetidas à mão (`.selo.status-*`, `.categoria-*`, `.post-*`), sem semântica comum.
  - Início (`InicioPage`) mostra só 3 atalhos, sem EBD nem Agenda.
  - Tabelas com `white-space: nowrap` e rolagem horizontal; sem versão em cartões no mobile.

## 2. Identidade visual (extraída das logos)

Arquivos: `logo_ipb.png` (637×120, horizontal, verde sobre fundo transparente) e `logo_ipb_branco.png` (mesma arte, branca, para fundos escuros).

Cor medida na logo: verde-floresta **≈ `#004828`**. A logo usa só esse verde, branco e cinza; o restante da paleta abaixo é derivado.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--primaria` | `#004828` | `#4CAF7D` | botões, links, item ativo do menu |
| `--primaria-hover` | `#00331C` | `#6CC795` | hover/pressed |
| `--primaria-suave` | `#E6F0EA` | `#12261B` | fundos de destaque, selo "informativo", item ativo |
| `--sobre-primaria` | `#FFFFFF` | `#08140E` | texto sobre botão primário |
| `--fundo` | `#F6F7F5` | `#0E1411` | fundo da página (cinza com leve tom verde) |
| `--superficie` | `#FFFFFF` | `#151D18` | cartões, tabelas, diálogos |
| `--borda` | `#D9DFDB` | `#27332C` | divisórias |
| `--texto` | `#18211C` | `#E6ECE8` | texto principal |
| `--texto-suave` | `#58655D` | `#9AA9A0` | texto secundário |
| `--topo-fundo` | `#004828` | `#0A110D` | barra superior (logo branca sobre verde) |
| `--erro` / `--erro-fundo` | `#A61B1B` / `#FDECEC` | `#FF9B9B` / `#3A1C1C` | mantidos |
| `--atencao` / `--atencao-fundo` | `#8A5A00` / `#FFF4DC` | `#F2C46D` / `#33270E` | **novo**: pendente/solicitado/remarcação |

Pontos a validar:
- Contraste: `#004828` sobre branco ≈ 10:1 (AAA). Os pares do escuro precisam ser conferidos com um verificador (meta AA, 4,5:1).
- **Decisão sua:** a logo não tem cor de destaque. Proponho usar só o verde + a cor de "atenção" funcional acima, sem inventar um dourado de marca. Se a igreja tiver uma cor secundária oficial, entra como `--destaque`.
- Tipografia: manter fonte do sistema (rápido, zero dependência) ou usar uma fonte com serifa nos títulos para dar ar institucional? Sugiro começar com a do sistema e decidir depois.

## 3. Princípios

1. **Tokens primeiro**: nenhuma cor/raio/espaço fixo fora de `:root`. Selos usam tokens semânticos (`ok`, `atencao`, `erro`, `info`, `neutro`), não cores por tela.
2. **Mobile first e PWA**: o desenho parte do celular (360 px) e cresce com `min-width` (768 px tablet, 1100 px desktop); nada de CSS pensado para desktop e "espremido" depois. Alvo de toque ≥ 44 px (já respeitado hoje), respeitar áreas seguras (`env(safe-area-inset-*)`), `viewport-fit=cover`, sem hover como única forma de interação, fontes de formulário ≥ 16 px (evita zoom no iOS), `theme-color` e modo `standalone` (sem barra do navegador) tratados desde o início.
3. **Acessibilidade**: foco visível, contraste AA, `aria-current` no menu, nada que dependa só de cor (selos com texto).
4. **Sem dependência pesada**: manter CSS próprio organizado. Não vale trazer Tailwind/MUI para ~20 telas. Dividir o CSS por camadas em vez de adotar framework.
5. **Refatorar sem mudar comportamento**: lógica, rotas e chamadas de API não mudam nesta frente.

## 4. Fases

### Fase 0 — Preparação (0,5 dia)
- Copiar logos para `front/public/brand/` (`logo-ipb.png`, `logo-ipb-branco.png`) e, idealmente, obter versão **SVG** (a PNG de 120 px de altura fica borrada em telas HiDPI no topo; pedir o vetor à igreja ou vetorizar).
- Gerar favicon e ícone PWA a partir do brasão (casa + árvore), recortando só o símbolo.
- Capturar prints das telas atuais para comparação antes/depois.
- Critério de pronto: assets no repositório e `index.html` com título "Primeira IPB Itajaí – Gestão" + favicon novo.

### Fase 1 — Tokens e base (1 dia)
- Quebrar `index.css` em arquivos importados por `main.tsx`: `tokens.css` (cores/espaço/raio/sombra, claro e escuro), `base.css` (reset, tipografia, formulários), `componentes.css` (botão, cartão, selo, tabela, diálogo, abas), `layout.css`, `paginas/*.css` só se necessário.
- Substituir a paleta azul pela verde da seção 2; adicionar `--primaria-suave`, `--atencao*`, `--topo-*`, escala de espaçamento (`--esp-1..6`) e sombras discretas.
- Dark mode: manter `prefers-color-scheme` e adicionar `data-tema` (claro/escuro/sistema) para permitir alternância manual guardada em `localStorage`.
- Critério: o app inteiro já aparece em verde sem tocar em nenhum componente TSX; `npm run build` passa.

### Fase 2 — Casca do app e navegação (1–1,5 dia)
- **Celular (padrão):** barra superior compacta verde com a **logo branca** (só o brasão + nome curto) e **barra de abas fixa na parte inferior** com os 4–5 destinos mais usados (Início, Comunicados, Agenda, e "Mais"); "Mais" abre uma gaveta com Rol, Sociedades, EBD, Usuários, Alterar senha e Sair. Os itens exibidos variam por perfil (como já faz o `Layout`).
- **Tablet/desktop (`min-width`):** a barra inferior vira navegação lateral ou superior com todos os links, usuário e "Sair" em menu da conta.
- Área segura no iPhone (entalhe/barra inferior), conteúdo com `padding-bottom` para não ficar atrás da barra, `aria-current` no item ativo, link "pular para o conteúdo".
- Rodapé simples com nome da igreja (só em telas largas).
- Critério: navegação com uma mão em 360 px, sem rolagem horizontal da página, também em modo standalone.

### Fase 3 — Telas públicas (0,5 dia)
- `CartaoAuth` (login, esqueci/redefinir senha): logo verde centralizada no topo do cartão, fundo com a cor `--fundo` ou faixa verde, título e mensagens mais acolhedores.
- Critério: as 3 telas coerentes entre si e com a casca interna.

### Fase 4 — Biblioteca de componentes (1,5 dia)
Consolidar e documentar (uma página interna `/_estilos`, só em desenvolvimento, mostrando cada componente):
- `Botao` (primário, secundário, perigo, link, tamanhos), `Selo` (variantes semânticas), `Cartao`, `Tabela` (**no celular vira lista de cartões** com os campos principais; tabela clássica só a partir de 768 px), `Abas` (rolagem horizontal no celular, com setas/teclado), `Aviso`, `EstadoVazio`, `CabecalhoPagina` (título + ações + migalha), `Paginacao`, `Dialogo` já existente (**no celular abre como folha inferior**, "bottom sheet", ocupando a largura toda).
- Formulários: um campo por linha no celular, teclados corretos (`inputMode`, `type=email/tel/date`, `autocomplete`), botão de ação principal fixo no rodapé em formulários longos (ex.: cadastro de membro).
- Feedback: estados de carregando com esqueleto, avisos tipo "toast" para sucesso/erro, botões que mostram progresso e evitam duplo envio.
- Trocar as classes `.selo.status-*` espalhadas por `<Selo tom="ok|atencao|erro|info|neutro">`, mapeando status → tom em `rotulos.ts`.
- Critério: nenhum estilo de status duplicado; páginas usam os componentes.

### Fase 5 — Migração por módulo (3–4 dias, uma PR por módulo)
Ordem sugerida, do mais visto ao menos visto:
1. **Início**: virar painel por perfil (atalhos para todos os módulos que a pessoa acessa, incluindo EBD e Agenda; avisos recentes).
2. **Comunicados** (mural, gerenciar, formulário).
3. **Agenda de conversas** (`AgendaPage`, `AgendarTab`, `AtendimentosLista`, `DisponibilidadeTab`).
4. **Rol de membros** (lista com filtros, ficha, formulários) — a tela mais pesada; priorizar a tabela responsiva e a ficha.
5. **Sociedades** e **EBD** (abas, frequência, relatórios).
6. **Usuários** e troca de senha.
- Em cada módulo: aplicar componentes da Fase 4, revisar espaçamentos, estados vazios/carregando/erro, e conferir claro/escuro e 360/768/1280 px.

### Fase 6 — PWA (2–3 dias)
Pode começar em paralelo à Fase 5, pois só depende das Fases 0–2.
- **Manifest** (`manifest.webmanifest`): nome "IPB Itajaí", `short_name`, `display: standalone`, `start_url: /`, `theme_color` e `background_color` verdes/claros, ícones 192/512 e **maskable** (brasão com margem de segurança), atalhos (Comunicados, Agenda).
- **Service worker** com `vite-plugin-pwa` (Workbox):
  - *Precache* do "app shell" (HTML, JS, CSS, logos, fontes).
  - **Chamadas à API nunca em cache por padrão**: dados de membros são sensíveis (LGPD) e mudam; somente leitura de **Comunicados** pode usar "stale-while-revalidate" e, quando offline, mostrar o último mural visto com aviso "você está offline". Nunca guardar rol, fichas ou agenda em cache de disco sem decisão explícita.
  - Tela offline amigável para rotas sem cache; ações de escrita offline ficam fora do escopo (botões desativados com mensagem clara).
- **Atualização**: aviso "Nova versão disponível — atualizar" (estratégia `prompt`) para não deixar o usuário preso a uma versão antiga.
- **Instalação**: tela/banner "Instalar app" (Android via `beforeinstallprompt`; no iOS, instrução "Compartilhar → Adicionar à Tela de Início"), exibido com discrição depois do login.
- **Autenticação em modo standalone**: conferir como a sessão é guardada (cookie vs token) e se sobrevive ao fechar o app; links de e-mail (convite, redefinir senha) devem abrir dentro do PWA instalado ou no navegador sem quebrar o fluxo (`scope`/`start_url` corretos).
- **Requisitos de infraestrutura**: HTTPS em produção; backend servindo o front com cabeçalhos corretos (`Service-Worker-Allowed`, sem cache longo no `sw.js` e no `index.html`); CORS/`FRONTEND_URL` do backend revisados.
- (Opcional, depois) Notificações push para comunicados e confirmação de conversa na agenda: exige backend (VAPID, inscrições) e, no iOS, só funciona com o app instalado.
- Critério: Lighthouse PWA/instalável sem avisos, instalação testada em Android (Chrome) e iPhone (Safari), app abre offline mostrando a casca + mensagem clara.

### Fase 7 — Acabamento e verificação (1 dia)
- Auditoria de acessibilidade (teclado, foco, contraste, leitor de tela nos diálogos e abas).
- Testes em **dispositivos reais** (um Android e um iPhone) em modo navegador e standalone, retrato e paisagem; rede lenta (3G simulada) e offline.
- Revisão final de claro/escuro e impressão (rol e relatórios costumam ser impressos: folha `@media print` limpa, logo verde, sem menu e sem barra inferior).
- Desempenho: Lighthouse mobile ≥ 90, divisão de código por rota (`React.lazy`) para reduzir o JS inicial.
- Remover CSS morto, rodar `npm run lint` e `npm run build`.
- Critério: checklist de telas × tema × largura × modo (navegador/PWA) preenchido, sem regressões funcionais.

**Estimativa total:** ~11–14 dias de trabalho focado, entregáveis a cada fase (o app permanece utilizável o tempo todo).

## 5. Riscos e cuidados

- Cache do service worker × dados sensíveis: sem regra explícita, o PWA pode guardar fichas de membros no aparelho. A regra da Fase 6 (API fora do cache) deve valer.
- iOS tem limitações de PWA (push só instalado, armazenamento pode ser limpo após inatividade): testar cedo em iPhone real.
- Logo PNG pequena: sem SVG, não usar acima de ~40 px de altura no topo; ideal obter o vetor.
- Dark mode exige conferir contraste do verde (o `#004828` não serve como cor de texto/link sobre fundo escuro — por isso o `#4CAF7D`).
- Uso da marca: confirmar com a igreja que pode usar a logo/identidade no sistema e se há manual de marca com cor oficial (Pantone/hex) para trocar a medida `#004828`.
- Sem testes automatizados de UI no projeto: a verificação das fases será manual (e, se quiser, posso montar um roteiro com o navegador integrado).

## 6. Decisões pendentes

1. Existe versão vetorial (SVG/AI) da logo e/ou manual de marca com a cor oficial?
2. Aceita só verde + cor funcional de atenção, ou há cor secundária da igreja?
3. Alternância manual claro/escuro entra no escopo ou basta seguir o sistema?
4. Início como painel por perfil (Fase 5.1) entra agora ou fica para depois?
5. Onde será hospedado o front em produção (precisa de HTTPS e controle dos cabeçalhos de cache)?
6. Notificações push entram no escopo do PWA ou ficam para uma etapa futura?
7. Offline: basta ler o mural de comunicados, ou há outra tela que precisa funcionar sem internet?

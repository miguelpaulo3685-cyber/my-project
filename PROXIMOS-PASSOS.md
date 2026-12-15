# Próximos passos — M&M Estudos

Arquivo de passagem entre conversas com o Claude. Numa conversa nova, comece com:
"leia o PROXIMOS-PASSOS.md e vamos continuar". Aqui fica só o que falta; o que já foi feito sai
(o histórico completo continua no Git).

## O projeto

- Site de estudos para o ENEM, de Miguel e Matheus. Divulgação forte de janeiro a março de 2027 (ENEM 2027).
- Site: **https://mmestudos.com.br** (GitHub Pages, arquivo `index.html`).
- API: Render (`server.js` e módulos). Banco: Neon (Postgres); migrações em `migrations/init.js`.
- Aulas: `aulas/` e `trilhas/indice.js`; as de Humanas, Linguagens e Redação saem de `ferramentas-aulas/gerar-aulas.py`.
- Conferências: `npm test` (servidor), `npm run lint` (ESLint) e `npm run test:telas` (navegador). O GitHub roda as três.

## Regras combinadas
- **Comentários no código (15/12):** só os essenciais: segurança, regras do tipo "nunca faça X", diferenças entre navegadores
  e marcadores de ferramentas ("Gerado por ... Edite lá", <gerado:...>). Nada de narrar o que o código faz nem "pedido de fulano"
  (isso vai na mensagem do commit).
- **Skills (Matheus, 04/12):** só usar skills quando Miguel ou Matheus pedirem, e sempre perguntar quais skills querem usar.

- Desenvolver num branch e **publicar no master só com o "sim" explícito** de Miguel ou Matheus.
- **Nunca** escrever segredos (chaves do Brevo/Resend, ADMIN_KEY, SEGREDO_IMAGENS, senhas) no
  repositório nem nas respostas: o repositório é público.
- Muitos usuários são **menores de idade**: recompensas só visuais; mensagens privadas com freios
  (padrão "só quem eu sigo", bloquear, denunciar, sem links, limites por dia); site a partir de 13 anos.
- Respostas em português, simples e diretas.
- **Divulgação (Miguel, 18/11):** nunca falar de quem criou o site ("dois estudantes/amigos que criaram..."),
  nem em legenda, bio ou vídeo. O foco é o site e a comunidade.

## Esperando o "pode publicar"
- **ESLint e testes das telas** (ramo `claude/eslint-testes-telas`): não muda nada para o aluno.
- **Prévia do Jarvis** (ramo `claude/previa-jarvis`): nunca aprovada.

## Próximos passos (em ordem)
1. **Duas aulas que faltam:** ondas eletromagnéticas e radiações (Física) e tecnologias da informação (Linguagens).
2. **Emojis → ícones desenhados (decisão de 14/12):** passam ar infantil/desleixado. Primeiro a interface (botões,
   menus, filtros, títulos, avisos), depois os ícones das aulas e da trilha. Emoji só onde o aluno escolhe
   (reações) ou escreve. Emblemas da Arena: decidir se entram. Prévia aprovada em estilo (traço fino, cor do tema).
3. **Velocidade no celular:** medir e carregar só a tela aberta.
4. **Olhar os dados antes de aprofundar:** aulas mais usadas e assuntos com mais erro no Treinar.
5. **Aprofundar ~25 assuntos de cálculo em curso completo** (Física: circuitos, cinemática, Newton, energia,
   calorimetria, ondas; Química: estequiometria, mol, concentração, pH, termoquímica; Biologia: genética, ecologia).
6. **Humanas e Linguagens:** bloco "5 questões do ENEM sobre isso" no fim de cada aula.
7. **Plano de estudos automático** (4 perguntas, prioridade por área, semana em blocos, quadro "Hoje").
8. **Código, aos poucos:** separar o `index.html` tela por tela (tela que mexer, sai separada) e trocar os
   `onclick` junto; conferência de segurança onde o HTML é montado com dados de aluno; regra de bloqueio de
   scripts de fora primeiro só em modo relatório.

## Pendências antigas ainda abertas
- [ ] Conferir as variáveis do Render: BREVO_API_KEY, SITE_URL, SEGREDO_IMAGENS, ADMIN_KEY.
- [ ] Pedir o registro do nome "M&M" no INPI (pesquisa feita em 11/11: liberado).
- [ ] Teste de 7 dias com amigos (anotar tudo que der errado ou confundir).
- [ ] Criar as primeiras séries de Reels (Reels → Séries → Nova série).
- [ ] Resoluções comentadas: 16 escritas; para mais, copie a lista "Mais erradas" da Administração e peça
      "escreva as resoluções destas questões em resolucoes.json".
- [ ] Redação: conferir as regras das aulas com a Cartilha do Participante do INEP (dois corretores,
      terceiro corretor, o que zera).

## Ideias guardadas (não fazer sem pedido)

### Selo de professor por e-mail institucional (Matheus, 11/12: "deixa essa opção guardada")
- Hoje: a coluna `usuarios.professor` já existe; só administradores ligam (painel de Redação, por e-mail, rota
  `POST /api/admin/professores`). Vale só na Redação (fila da escola, correção com selo que fecha a nota).
- Ideia: botão "Sou professor" → a pessoa informa o e-mail institucional → o site manda um código → selo na hora.
  Só aceitar domínios **exclusivos de professor**, conferindo rede por rede antes de ligar. Ex.: rede estadual de SP,
  professor `@professor.educacao.sp.gov.br` e aluno `@al.educacao.sp.gov.br` (aluno nunca pode ganhar o selo).
- Escola particular ou cursinho: o domínio costuma ser o mesmo para aluno e professor, então não dá para ser automático.
- Outras ideias da mesma conversa (ainda não decididas): professor verificado confirma colega da mesma escola
  (se confirmar errado, os dois perdem o selo); fila rápida de um toque para o resto; selo suspenso automaticamente
  com denúncias; selo no perfil, comentários, Comunidade e Reels. Motivo da cautela: muitos alunos são menores e o
  selo passa confiança.

### IDEIA: aulas para universitários (Miguel, 19/11/2026, ainda não começada)
- Miguel está no 2º período de Engenharia Mecânica (Programação, Cálculo 2, Álgebra Linear, Física 1) e
  sentiu na pele a falta de material bom. Ideia: uma trilha "Faculdade" com aulas interativas no mesmo estilo.
- A favor: universitário é adulto (paga sozinho, sem a questão dos menores), sofre com as mesmas matérias em
  todo o país, e simulação combina muito com cálculo (derivada = inclinação, integral = área) e álgebra linear
  (matriz que gira/estica o plano). O site continua útil depois do ENEM: o aluno não vai embora quando passa.
- Contra: tira o foco do ENEM agora, que ainda precisa de alunos e do PRO; é outro público e outra divulgação.
- Ponte natural: a **trilha de Física do ENEM** (já existe) cobre boa parte de Física 1 (cinemática,
  leis de Newton, energia). Fazer a Física do ENEM primeiro serve aos dois públicos.
- Sugestão: decidir depois do lançamento do PRO (2027). Começar pelas matérias que o Miguel está cursando,
  com ele como primeiro aluno e testador.

### PLANO PRO (ideia de 17/11/2026, ainda não começado)
- Continua GRÁTIS: aulas da trilha, comunidade, simulado e a nota estimada pela TRI (decisão do Miguel).
- PRO (ordem de força): 1) correção de redação (limite por mês, custa por correção); 2) relatório do simulado
  (o que derruba a nota, o que estudar primeiro); 3) revisão dos erros / cartões tipo Anki com revisão espaçada;
  4) plano de estudos até o ENEM; 5) questões sem limite com explicação; 6) selo e estilo no perfil.
- Quem paga é adulto responsável (menores, LGPD). Preço pensado: R$ 9,90 a 19,90/mês + plano "até o ENEM".
- Antes de construir: lista de espera para medir interesse.
- **Decisões do Miguel (18/11):**
  - Redação: grátis = correção da comunidade + IA leve (Haiku 5.5, ~1 centavo por correção; antes, comparar
    ~10 redações Haiku × Opus); PRO = IA forte (Opus 5.5) + **correção por professor** (~2 por mês, até 72 h;
    o professor vê só o texto, nunca contato com o aluno). A parte do professor já existe em `redacoes.js`.
  - **Trilhas continuam grátis** (diferencial nº 2).
  - PRO também: cartões com revisão espaçada (dos erros e próprios), relatório do simulado, plano de estudos, selo.
  - **Outros vestibulares no PRO (UECE, UERJ...):** só a parte de múltipla escolha, sem TRI. Risco de direitos
    autorais (sobretudo os textos de terceiros dentro das questões), maior por ser pago. Ideia do Miguel: adaptar
    alternativas e textos. Mais seguro: questões novas "no estilo" do vestibular, ou resolução comentada com link
    para a prova oficial; ou pedir autorização por e-mail à CEV/UECE e ao vestibular da UERJ.
  - **IDEIA (Miguel, 18/11) — aulas em vídeo animado no plano de estudos do PRO.** Referências que ele mandou
    (TikTok): **@fragmentosdarazao** ("E se um buraco negro do tamanho de uma moeda aparecesse na sua mesa?":
    cena 3D de almoço de domingo, números grandes na tela — "1,1 TERRAS", "46 TRILHÕES g" —, legenda curta
    embaixo, contagem regressiva, o fenômeno acontecendo na frente do aluno) e **@frutasocultas.ai** (desenho
    animado 2D com personagens simples, uma palavra grande por vez na tela no ritmo da narração, história do
    dia a dia). Ou seja: pergunta "e se...?" que prende, situação do cotidiano brasileiro, número de impacto,
    1 a 2 minutos, vertical. Casa com o diferencial das simulações: cada aula do plano poderia ter um vídeo
    assim + a simulação para mexer. Os vídeos servem também de divulgação no TikTok (com o endereço no fim).
  - **Preço e vídeo de lançamento (Miguel, 19/11):** Miguel acha R$ 15 barato para tudo que o PRO terá. Sugestão:
    preço cheio R$ 24,90 a 29,90, com "preço de fundador" (ex.: R$ 14,90 para sempre) para quem estiver na lista de
    espera, e plano "até o ENEM" com desconto. Taxa de assinatura sobe mais com valor percebido do que com preço baixo:
    amostra grátis do PRO (ex.: 1 correção por professor), 7 dias grátis, lista de espera aquecida, falar também com
    os pais (quem paga). **IDEIA: vídeo animado de lançamento** — "custa menos que uma pizza por mês" (só vale se for
    verdade no preço escolhido; pizza média ~R$ 40-60), mostrando tudo que vem no PRO. Cuidado com publicidade para
    menores: sem pressão do tipo "compre já" ou "peça aos seus pais"; falar com o aluno e com a família.
  - **Provas próprias "no estilo" e a confiança do aluno (18/11):** o medo é o aluno desconfiar e não pagar R$ 15.
    Como passar confiança: (1) simulado "estilo UECE" curto grátis para provar a qualidade; (2) mostrar a base de
    cada questão ("assunto mais cobrado pela UECE nos últimos 5 anos: Genética, 12%"); (3) "revisada por
    professor(a) de X" com nome (os mesmos professores da redação); (4) % de acerto e comentários da comunidade
    em cada questão; (5) nome honesto: "no estilo UECE", nunca "prova da UECE"; (6) anunciar a devolução em
    7 dias (o Código de Defesa do Consumidor já obriga nas compras pela internet). E o PRO não se vende pelas
    questões: vende o pacote que ninguém tem junto (redação com professor, plano com aulas animadas, cartões
    dos erros, treino do vestibular da sua cidade). As questões "no estilo" são bônus.

# Ciência do aprendizado aplicada aos cursos

Resultados com muita evidência (vários estudos, em sala de aula e em laboratório) e o que cada um vira no curso.
Ao escrever um curso, seguir as regras da coluna "No curso". Quando a evidência é mais fraca, está dito.

## O que mais funciona

### 1. Testar a memória (prática de recuperação)
Tentar lembrar fixa mais do que reler. Roediger e Karpicke (2006); revisão de Dunlosky e colegas (2013), que
classificou a prática com testes como uma das duas técnicas de "alta utilidade".
**No curso:** cada capítulo termina com perguntas respondidas sem olhar a teoria. O capítulo seguinte começa com
1 ou 2 perguntas do anterior. Nunca terminar um capítulo só com leitura.

### 2. Espaçar a revisão (prática distribuída)
Revisar em dias diferentes fixa muito mais do que estudar tudo de uma vez. Cepeda e colegas (2006, revisão de
centenas de experimentos); Dunlosky e colegas (2013), a outra técnica de "alta utilidade".
**No curso:** perguntas de capítulos anteriores reaparecem nos seguintes e na revisão final. O texto do fim do curso
sugere refazer o teste final depois de alguns dias. (Revisão espaçada automática dos erros é uma função do site
que ainda não existe: anotar a ideia, não prometer ao aluno.)

### 3. Misturar tipos de problema (intercalação)
Fazer exercícios misturados obriga o aluno a reconhecer qual método usar, que é o que a prova cobra.
Rohrer e Taylor (2007); Rohrer, Dedrick e Stershic (2015), em sala de aula de Matemática.
**No curso:** o nível 1 pode ser por capítulo; os níveis 2 e 3 e o teste final misturam capítulos, sem dizer qual
assunto é. Incluir de vez em quando uma questão de um curso anterior relacionado.

### 4. Exemplos resolvidos, depois tirando o apoio aos poucos
Para quem está começando, estudar exemplos resolvidos ensina mais do que resolver sozinho logo de cara (efeito do
exemplo resolvido, Sweller e Cooper, 1985). Depois, tirar os passos aos poucos funciona melhor (Renkl e Atkinson,
2003). Para quem já sabe, exemplo demais atrapalha (efeito da reversão da experiência, Kalyuga e colegas, 2003).
**No curso:** em cada capítulo, exemplo 1 todo resolvido; exemplo 2 com um passo para o aluno completar; depois
exercício sozinho. O nível 3 não traz exemplo, só a resolução depois.

### 5. Explicar o porquê para si mesmo (autoexplicação e interrogação elaborativa)
Perguntar "por que esse passo vale?" melhora o entendimento (Chi e colegas, 1989 e 1994). Evidência moderada.
**No curso:** nos exemplos resolvidos, um passo-chave vem com a pergunta "Por que isso vale?" e a resposta escondida
num toque. A teoria sempre mostra de onde a fórmula vem.

### 6. Retorno que explica (feedback)
O retorno que diz por que a resposta está certa ou errada ajuda mais do que só "certo/errado" (Hattie e Timperley,
2007; Shute, 2008).
**No curso:** toda questão tem resolução em passos (`r`). As alternativas erradas vêm de erros reais e a
`armadilha` diz qual confusão leva a cada uma.

### 7. Tentar antes de aprender (pré-teste e erro produtivo)
Tentar responder antes da explicação, mesmo errando, melhora o que se aprende depois (Richland, Kornell e Kao, 2009;
Kapur, 2014). Evidência moderada; funciona quando a explicação vem logo em seguida.
**No curso:** alguns capítulos abrem com uma pergunta ou um desafio na simulação ("faça a bola chegar a 20 m de
altura") antes da teoria.

## Como apresentar (carga cognitiva e multimídia)

A memória de trabalho é pequena (teoria da carga cognitiva, Sweller). Os princípios de Mayer (Multimedia Learning,
3ª ed., 2021) vêm de muitos experimentos:
- **Coerência:** tirar o que não ensina (enfeite, curiosidade solta, texto sobrando).
- **Sinalização:** destacar o que importa (negrito, cor, a "ideia-chave").
- **Segmentação:** um passo de cada vez; capítulos curtos em vez de um texto enorme.
- **Proximidade:** a legenda fica junto do desenho; a fórmula junto do gráfico.
- **Palavra + imagem (codificação dupla, Paivio):** cada conceito com fórmula, gráfico e frase juntos.
- **Do concreto ao abstrato:** começar com uma situação real ou desenho e chegar na regra geral (Fyfe e colegas, 2014).
  Usar contextos variados, não sempre o mesmo.

## Simulações

Simulação ajuda quando tem objetivo e orientação. Explorar livre, sem guia, ensina pouco para iniciantes (Kirschner,
Sweller e Clark, 2006; pesquisa das simulações PhET, Wieman e colegas, 2008).
**No curso:** toda simulação tem uma tarefa ("deixe Δ = 0", "ache o maior retângulo"). Pedir para o aluno **prever**
antes de mexer ("o que acontece com a parábola se a ficar negativo?") e depois conferir (prever, observar, explicar).

## Vídeos

Vídeos curtos prendem mais: o engajamento cai bastante depois de uns 6 minutos (Guo, Kim e Rubin, 2014, dados do
edX). Narração com imagem ensina mais do que texto longo na tela repetindo a narração (Mayer).
**No curso:** vídeo de 60 a 90 s com uma ideia só, imagem que mostra o conceito acontecendo e pouco texto na tela.

## O que evitar

- **Reler e grifar** como estudo principal: "baixa utilidade" (Dunlosky e colegas, 2013).
- **Estilos de aprendizagem** ("visual", "auditivo"): não há evidência de que ensinar no "estilo" do aluno ajude
  (Pashler e colegas, 2008). Nunca usar.
- **Questões fáceis demais em sequência:** a dificuldade que faz pensar ajuda a lembrar (dificuldades desejáveis,
  Bjork, 1994). Dicas em degraus em vez de dar a resposta.
- **Elogio vazio e pressão:** os alunos são menores; incentivo é visual e ligado ao esforço e ao progresso.

## Skills da Education Skills Library que combinam (se estiver instalada)

Usar como apoio de método, sempre dentro do formato desta skill:
- `digital-worked-example-sequence`: sequência de exemplos resolvidos com apoio saindo aos poucos (item 4).
- `explicit-instruction-sequence-builder`: ordem "mostrar, fazer junto, fazer sozinho" de cada capítulo.
- `interleaving-unit-planner`: mistura dos exercícios dos níveis 2 e 3 e do teste final (item 3).
- `hinge-question-designer`: perguntas cujas alternativas erradas revelam a confusão (item 6).
- `adaptive-hint-sequence-designer`: dicas em degraus.
- `cpa-sequence-designer`: do concreto ao abstrato.
- `formative-assessment-loop-designer`: perguntas de conferência ao longo do capítulo.

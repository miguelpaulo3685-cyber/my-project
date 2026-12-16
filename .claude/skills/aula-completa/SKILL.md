---
name: aula-completa
description: Criar ou aprofundar aulas e cursos das trilhas do M&M Estudos no nível de um cursinho (teoria completa, simulação, exemplos resolvidos, exercícios em 3 níveis, questões reais do ENEM e revisão). Use quando pedirem aula nova, curso completo, "aprofundar a aula", "deixar no nível do cursinho" ou usar livros de cursinho como referência.
---

# Aula completa (nível cursinho)

Objetivo (Miguel, 16/12): cada trilha inteira (Física, Química, Matemática...) é um cursinho completo. Cada assunto
cobre os mesmos subtópicos e chega ao mesmo nível de dificuldade dos livros de referência que o Miguel e o Matheus
mandarem (meta: 5 ou mais coleções por matéria, como Poliedro, Farias Brito e Ari de Sá). Nada de aula rasa.
O diferencial do site vem por cima disso: simulações para mexer, um vídeo curto por curso (feito pelo Miguel no
HyperFrames) e questões reais do ENEM com resolução. Tudo escrito do zero.

## Livros de cursinho: régua, nunca fonte (regra fixa)

Miguel e Matheus têm acesso a PDFs de cursinhos (Poliedro, Farias Brito e outros) pela parceria do colégio. Esse
acesso é para estudo; o conteúdo continua sendo dos cursinhos.

- O PDF serve só para montar uma **lista de conferência**: quais subtópicos o capítulo cobre, até que nível de
  dificuldade vai e que tipos de problema aparecem. Mostrar essa lista antes de escrever.
- **Nunca** copiar, resumir de perto ou reescrever texto, exemplos, exercícios, figuras ou a sequência de explicação
  do livro. Trocar palavras ou números não basta: isso continua sendo obra derivada.
- Escolher de propósito contextos, números e exercícios **diferentes** dos do livro.
- Os PDFs ficam em `referencias-cursinho/` (está no `.gitignore`) ou fora do repositório. **Nunca** fazer commit de
  PDF nem colocar em pasta compartilhada do Drive: o repositório é público.
- No repositório, as referências aparecem só por código (R1, R2...). A legenda dos códigos (qual livro é qual) fica
  em `referencias-cursinho/legenda.md`, que não vai para o Git.
- PDF grande demais para ler de uma vez: começar pelo sumário e ler os capítulos só quando for a vez daquele tema.

## Trilha inteira: planejar tudo, construir capítulo por capítulo

Nunca fazer a trilha inteira numa leva só (fica rasa e ninguém consegue conferir). O caminho é:

1. **Mapa da trilha, uma vez só.** Com os sumários de todas as referências, montar a lista de todos os assuntos que
   pelo menos uma cobre, na ordem de ensino. Cruzar com as aulas e cursos que já existem e com o que mais cai no
   ENEM (questões do banco). Daí sai a lista de cursos, com o que cada um cobre e a ordem de prioridade (mais cai no
   ENEM e mais erram primeiro). Mostrar o mapa ao Miguel ou ao Matheus antes de começar.
2. **Acompanhamento** em `trilhas/mapa-<materia>.md`: cada curso do mapa, o que cobre, as referências usadas (por
   código), situação (a fazer, feito, conferido por quem) e o que foi apontado na conferência. Atualizar a cada curso.
3. **Um curso por vez**, seguindo o mapa: os capítulos daquele tema em todas as referências viram a lista de
   conferência; o curso é escrito, testado, conferido com os livros e publicado antes de passar ao próximo.
4. O que for apontado como raso na conferência de um curso vale também para os próximos.

## Como ensinar: ciência do aprendizado

Ler `ciencia-do-aprendizado.md` (nesta pasta) antes de escrever. Resumo do que é obrigatório:
- Todo capítulo termina com perguntas sem olhar a teoria, e o seguinte começa revisando o anterior.
- Exemplo 1 todo resolvido, exemplo 2 com um passo para o aluno, depois exercício sozinho.
- Níveis 2 e 3 e o teste final misturam os capítulos.
- Toda simulação tem uma tarefa e pede para prever antes de mexer.
- Alternativas erradas vêm de erros reais; toda questão explica o porquê.
- Um passo de cada vez, sem enfeite; fórmula, gráfico e frase juntos.
- Nunca usar "estilos de aprendizagem" nem estudo baseado em reler e grifar.

## O padrão de um curso completo

Os cursos ficam em `aulas/cursos/<id>/curso.js` e são registrados com `cursoMM.definir(id, {...})` (ver
`aulas/curso.js` e o curso `funcao-quadratica` como exemplo). Um curso completo tem:

1. **Capítulos (`caps` + `paginas` + `sims`)**: um por subtópico do assunto, sem pular os que o cursinho cobre.
   Cada capítulo: abertura com situação real, a teoria com o **porquê** (de onde a fórmula vem, não só a fórmula),
   uma simulação em `sims` sempre que o conceito puder ser mexido, 2 a 3 exemplos resolvidos passo a passo, a
   "ideia-chave" e 2 perguntas de "Confira se entendeu".
2. **Exercícios em 3 níveis**, todos com resolução em passos (`r`) e, quando houver, a `armadilha`:
   - `basico`: 10 a 12, para fixar cada capítulo.
   - `enem`: 10 a 12, contexto e dificuldade do ENEM.
   - `dificil`: 8 a 10, o que separa nota alta (nível dos vestibulares mais difíceis).
3. **`reais`**: questões reais do ENEM sobre o assunto (de preferência 4 ou mais), copiadas do banco do site com a
   fonte "ENEM AAAA · Questão N" e resolução própria. Questão do INEP pode; questão de outro vestibular, não.
4. **`final`**: 8 a 10 questões misturando os níveis.
5. **`revisao`**: mapa (conceito → o que lembrar), resumo e armadilhas.
6. **Vídeo**: um roteiro curto (60 a 90 s) da ideia principal do curso, para o Miguel produzir no HyperFrames. Quando
   o vídeo existir, ele entra na etapa "Base" do curso.

A régua é a lista de conferência: se a referência cobre um subtópico ou um tipo de problema, o curso também cobre,
no mesmo nível ou acima. Os números de exercícios acima são o mínimo; tema grande ou com muitos tipos de problema
leva mais. Questões de outros vestibulares não podem ser copiadas, então o volume vem de exercícios próprios e do
Treinar (questões reais do ENEM com nota TRI).

Assunto grande demais para um curso vira dois cursos. A aula curta da trilha (`aulas/<id>.html` + `.js`) continua
sendo a porta de entrada; o curso é o aprofundamento.

## Como fazer

1. Ler o curso que já existe (se existir) e listar o que ele cobre.
2. Se houver PDF de referência, montar a lista de conferência (regra acima) e comparar. Sem PDF, comparar com a
   Matriz de Referência do ENEM e com as questões do banco sobre o assunto.
3. Mostrar a lista do que falta e o plano de capítulos antes de escrever.
4. Escrever, conferir cada conta e cada gabarito (fazer a conta de novo, não confiar no texto).
5. Rodar `npm test`, `npm run lint` e `npm run test:telas` (o teste de telas abre todas as aulas curtas, não os
   cursos) e abrir cada etapa do curso no navegador (`cursoMM.abrir(id)` e `cursoMM.etapa(id, etapa)`), mexendo nas
   simulações, no celular (390 px) e no PC, sem erro no console.

## Regras do projeto que valem aqui

- Português simples; "aulas interativas" ou "com simulação", nunca "aulas que você mexe".
- Número inventado em exemplo de nota ou estatística leva "EXEMPLO". Física, química e matemática usam valores
  plausíveis.
- Muitos alunos são menores: nada de pressão, recompensa só visual.
- Comentários no código só os essenciais. O nome de quem pediu vai na mensagem do commit, nunca no código.
- Desenvolver num ramo; publicar no master só com o "pode publicar" do Miguel ou do Matheus.

# Redação, Módulos 1 e 2 (pedido de 11/12: a redação vale até 1000 pontos e não tinha trilha). Ver gerar-aulas.py.
# Regras conferidas com a Cartilha do Participante do INEP: 5 competências de 0 a 200, dois corretores,
# terceiro corretor quando a diferença passa de 100 pontos no total ou de 80 numa competência.
MATERIA = 'Redação'
CHAVE = 'redacao'
ICONE = '✍️'
TREINAR = ('redacao', 'Redação')
TREINAR_TEXTO = 'Escrever uma redação →'

MODULOS = [{
    'id': 'red1', 'numero': 1, 'nome': 'A prova de redação',
    'sobre': 'Como a redação do ENEM é corrigida, o que dá nota zero e como ler a proposta sem fugir do tema.',
    'aulas': [
        {
            'id': 'redacao-enem', 'icone': '📝',
            'titulo': 'Como a redação do ENEM funciona',
            'abre': 'A redação vale até 1000 pontos, tanto quanto uma área inteira da prova. E ela não é corrigida "no gosto" do corretor: são 5 competências, cada uma valendo até 200. Toque em cada uma.',
            'cena': {'tipo': 'partes', 'titulo': 'As 5 competências', 'itens': [
                ['c1', '1️⃣', 'Competência 1: norma culta', 'Escrever de acordo com a <b>norma-padrão</b>: ortografia, acentuação, concordância, regência, pontuação e frases bem construídas.'],
                ['c2', '2️⃣', 'Competência 2: tema e tipo de texto', 'Entender a <b>proposta</b>, desenvolver o tema completo, escrever um texto <b>dissertativo-argumentativo</b> e usar <b>repertório</b> de várias áreas do conhecimento.'],
                ['c3', '3️⃣', 'Competência 3: argumentação', 'Selecionar e organizar <b>argumentos</b> em defesa de um ponto de vista, com um projeto de texto claro do começo ao fim.'],
                ['c4', '4️⃣', 'Competência 4: coesão', 'Ligar bem as ideias com <b>conectivos</b> e retomadas, entre as frases e entre os parágrafos.'],
                ['c5', '5️⃣', 'Competência 5: proposta de intervenção', 'Propor uma <b>solução</b> detalhada para o problema discutido, respeitando os direitos humanos.']]},
            'blocos': [
                ['O texto que o ENEM pede', [
                    'É um texto <b>dissertativo-argumentativo</b>, em prosa, com no máximo <b>30 linhas</b>. Você defende um ponto de vista sobre um problema social brasileiro, com argumentos, e no final propõe uma intervenção. Não é carta, não é poema, não é narração.',
                    'Cada competência recebe uma nota de 0 a 200, em níveis de 40 em 40. A soma dá a nota da redação, de 0 a 1000.']],
                ['Quem corrige', [
                    'Cada redação é lida por <b>dois corretores</b>, que não sabem a nota um do outro. A nota final é a média das duas. Se elas forem muito diferentes (mais de 100 pontos no total ou mais de 80 em uma competência), um <b>terceiro corretor</b> avalia o texto.']],
                ['O que dá nota zero', [
                    'Fugir totalmente do tema; não escrever um texto dissertativo-argumentativo; escrever 7 linhas ou menos; copiar os textos motivadores (as linhas copiadas não contam); escrever predominantemente em outra língua; colocar desenhos, ofensas ou trechos sem relação com o tema de propósito; deixar a folha em branco.',
                    'Repare que <b>tangenciar</b> o tema (falar só do assunto geral, sem o recorte pedido) não zera, mas derruba muito a nota.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o caminho da sua redação', 'passos': [
                [2600, 'Sua folha de redação é digitalizada.', '📄', 'folha'],
                [2600, 'Dois corretores dão notas sem saber a do outro.', '👥', '2 notas'],
                [2800, 'Se as notas ficam muito distantes, entra um terceiro.', '⚖️', 'desempate'],
                [2800, 'A nota final é a média das notas válidas.', '🏁', 'nota final']],
                'fecho': 'até 1000 pontos'},
            'enem': [
                '5 competências × 200 pontos = <b>1000</b>.',
                'Texto <b>dissertativo-argumentativo</b>, até 30 linhas.',
                'Com <b>7 linhas ou menos</b>, a redação é zerada.',
                '<b>Fuga</b> do tema zera; <b>tangenciamento</b> derruba a nota.'],
            'perguntas': [
                ['Quanto vale, no máximo, cada competência da redação do ENEM?', ['100 pontos', '200 pontos', '250 pontos'], 1, 'São 5 competências de até 200 pontos.'],
                ['Qual destas situações zera a redação?', ['usar poucos conectivos', 'escrever uma narração em vez de um texto dissertativo-argumentativo', 'não colocar título'], 1, 'Não respeitar o tipo textual pedido dá nota zero. O título é opcional.']],
        },
        {
            'id': 'ler-tema', 'icone': '🔎',
            'titulo': 'Como ler a proposta sem fugir do tema',
            'abre': 'Muita gente perde centenas de pontos antes de escrever a primeira linha, porque leu o tema pela metade. Responda: mito ou verdade?',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade sobre o tema', 'itens': [
                ['Se o tema é sobre "valorização da herança africana no Brasil", posso escrever só sobre racismo em geral.', False, 'Mito. Isso é <b>tangenciar</b>: você fala do assunto amplo, mas não do <b>recorte</b> pedido. A nota cai muito.'],
                ['As palavras "desafios", "caminhos" e "no Brasil" fazem parte do tema e precisam aparecer no texto.', True, 'Verdade. Cada palavra do tema é uma exigência. "Desafios para..." pede que você discuta os <b>obstáculos</b>, no Brasil.'],
                ['Posso copiar frases dos textos motivadores para ganhar tempo.', False, 'Mito. Os trechos copiados <b>não contam</b> como linhas escritas por você. Os textos motivadores servem de inspiração.'],
                ['Os textos motivadores ajudam a entender o recorte do tema.', True, 'Verdade. Eles trazem dados e pontos de vista que mostram o que o tema quer discutir.'],
                ['O tema da redação vem sempre em forma de pergunta.', False, 'Mito. Ele vem como uma frase nominal, como "O estigma associado às doenças mentais na sociedade brasileira".']]},
            'blocos': [
                ['Assunto, tema e recorte', [
                    'O <b>assunto</b> é a área geral (por exemplo, saúde mental). O <b>tema</b> é o recorte específico que o ENEM pede ("o estigma associado às doenças mentais na sociedade brasileira"). Seu texto precisa discutir o recorte, não só o assunto.',
                    'Uma boa técnica: sublinhe as <b>palavras-chave</b> do tema e escreva com suas palavras, numa frase, o problema que ele propõe. Use essas palavras-chave (ou sinônimos) na introdução e na conclusão.']],
                ['Para que servem os textos motivadores', [
                    'Eles trazem dados, trechos de leis, gráficos e opiniões. Servem para orientar a sua leitura do tema e dar ideias. Você pode usar uma informação deles, mas precisa explicar com suas palavras e ir além: o corretor valoriza o <b>repertório próprio</b>.']],
                ['Os três erros de leitura', [
                    '<b>Fuga total</b>: escrever sobre outro assunto. Zera. <b>Tangenciamento</b>: falar do assunto geral, sem o recorte. Nota baixa. <b>Leitura parcial</b>: discutir só uma parte do tema, como esquecer o "no Brasil" ou o "desafios". Perde pontos.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: do assunto ao recorte', 'passos': [
                [2600, 'Assunto: o trabalho.', '💼', 'assunto'],
                [2600, 'Recorte: o trabalho de cuidado.', '🧺', 'recorte'],
                [2800, 'Mais recorte: feito pela mulher, e invisível.', '👩', 'quem'],
                [2800, 'Tema: desafios para enfrentar essa invisibilidade no Brasil.', '🎯', 'tema']],
                'fecho': 'escreva sobre o recorte'},
            'enem': [
                'Sublinhe as <b>palavras-chave</b> e reescreva o tema com suas palavras antes de começar.',
                '<b>Tangenciar</b> é o erro mais comum: falar do assunto e esquecer o recorte.',
                'Linhas <b>copiadas</b> dos textos motivadores não contam.',
                'Os temas pedem quase sempre um <b>problema brasileiro</b>.'],
            'perguntas': [
                ['Escrever sobre "violência" em geral quando o tema é "violência contra a mulher no Brasil" é:', ['fuga total ao tema', 'tangenciamento do tema', 'abordagem completa'], 1, 'O assunto está certo, mas falta o recorte.'],
                ['Os textos motivadores da proposta devem ser:', ['copiados na introdução', 'usados como inspiração, sem cópia', 'ignorados'], 1, 'Trechos copiados são desconsiderados.']],
        },
        {
            'id': 'temas-anteriores', 'icone': '🗂️',
            'titulo': 'Os temas que já caíram',
            'abre': 'Os temas do ENEM têm um padrão: um problema social brasileiro, muitas vezes ligado a grupos invisibilizados e a direitos. Arraste para ver os temas ano a ano.',
            'cena': {'tipo': 'tempo', 'titulo': 'Temas da redação do ENEM', 'itens': [
                ['2015', 'Violência contra a mulher', '🟣', '"A persistência da violência contra a mulher na sociedade brasileira".'],
                ['2016', 'Intolerância religiosa', '🕊️', '"Caminhos para combater a intolerância religiosa no Brasil".'],
                ['2017', 'Educação de surdos', '🤟', '"Desafios para a formação educacional de surdos no Brasil".'],
                ['2018', 'Dados na internet', '📱', '"Manipulação do comportamento do usuário pelo controle de dados na internet".'],
                ['2019', 'Acesso ao cinema', '🎬', '"Democratização do acesso ao cinema no Brasil".'],
                ['2020', 'Doenças mentais', '🧠', '"O estigma associado às doenças mentais na sociedade brasileira".'],
                ['2021', 'Registro civil', '🪪', '"Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil".'],
                ['2022', 'Povos tradicionais', '🌳', '"Desafios para a valorização de comunidades e povos tradicionais no Brasil".'],
                ['2023', 'Trabalho de cuidado', '🧺', '"Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil".'],
                ['2024', 'Herança africana', '🌍', '"Desafios para a valorização da herança africana no Brasil".']]},
            'blocos': [
                ['O padrão dos temas', [
                    'Quase todos tratam de um <b>problema social brasileiro</b> e de um <b>grupo</b> que tem direitos negados ou é pouco visto: mulheres, surdos, pessoas sem registro, povos tradicionais. Por isso aparecem tantas palavras como "desafios", "invisibilidade", "valorização" e "garantia".']],
                ['Como se preparar sem adivinhar', [
                    'Não dá para acertar o tema, mas dá para montar um <b>repertório</b> que serve para muitos temas: a Constituição de 1988 (direitos de todos), dados do IBGE, um pensador sobre sociedade, um fato histórico brasileiro. E treinar escrever sobre temas diferentes, um por semana.']],
                ['Leia os temas antigos', [
                    'Escreva redações sobre os temas antigos. Eles são o melhor treino porque têm o mesmo estilo de recorte. Depois de escrever, confira se você discutiu cada palavra do tema.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: a fórmula dos temas', 'passos': [
                [2600, 'Um problema social brasileiro.', '🇧🇷', 'problema'],
                [2600, 'Um grupo afetado, muitas vezes invisível.', '👥', 'grupo'],
                [2800, 'Um direito que não está garantido.', '⚖️', 'direito'],
                [2800, 'Você discute as causas e propõe uma solução.', '💡', 'solução']],
                'fecho': 'o estilo do ENEM'},
            'enem': [
                'Temas = <b>problema social brasileiro</b> + grupo afetado + direitos.',
                'Repertório que serve para muitos temas: <b>Constituição de 1988</b>, dados do IBGE, fatos históricos.',
                'Treine com os temas antigos: o estilo se repete.',
                'Palavras como "desafios" e "caminhos" mudam o que você precisa discutir.'],
            'perguntas': [
                ['O que os temas de 2017 (surdos), 2021 (registro civil) e 2022 (povos tradicionais) têm em comum?', ['tratam de tecnologia', 'tratam de grupos com direitos pouco garantidos no Brasil', 'tratam de economia internacional'], 1, 'É o padrão dos temas do ENEM.'],
                ['Uma forma eficiente de se preparar para a redação é:', ['decorar uma redação pronta', 'montar repertório útil para vários temas e treinar com temas antigos', 'escrever só na véspera'], 1, 'Redação decorada costuma fugir do tema.']],
        },
    ],
    'teste': [
        ['A redação do ENEM deve ser um texto:', ['dissertativo-argumentativo em prosa', 'narrativo', 'em forma de carta'], 0, 'Outro tipo textual zera a redação.'],
        ['Qual é a nota máxima de cada competência?', ['200', '100', '1000'], 0, 'As 5 competências somam até 1000.'],
        ['Um terceiro corretor é chamado quando:', ['as notas dos dois primeiros diferem mais de 100 pontos no total ou mais de 80 em uma competência', 'o aluno pede revisão', 'a redação tem título'], 0, 'É a regra de discrepância do INEP.'],
        ['Qual destas situações dá nota zero?', ['texto com 7 linhas ou menos', 'texto sem título', 'texto com 25 linhas'], 0, 'O título é opcional; o limite é de 30 linhas.'],
        ['Tangenciar o tema significa:', ['falar do assunto geral sem discutir o recorte pedido', 'escrever sobre um assunto sem nenhuma relação', 'usar muitos conectivos'], 0, 'Não zera, mas derruba a nota.'],
        ['As frases copiadas dos textos motivadores:', ['não são consideradas como escritas pelo participante', 'valem pontos extras', 'são obrigatórias'], 0, 'Use os textos motivadores só como inspiração.'],
        ['A Competência 5 avalia:', ['a proposta de intervenção para o problema', 'a ortografia', 'o uso de conectivos'], 0, 'A proposta deve respeitar os direitos humanos.'],
        ['A Competência 4 avalia:', ['os mecanismos de coesão, como conectivos e retomadas', 'o repertório sociocultural', 'a letra do candidato'], 0, 'É a ligação entre frases e parágrafos.'],
        ['O tema "Desafios para a valorização da herança africana no Brasil" pede que o texto discuta:', ['os obstáculos para valorizar a herança africana no país', 'a história do Egito antigo', 'o racismo em outros países'], 0, 'Cada palavra do tema é uma exigência.'],
        ['Os temas da redação do ENEM costumam tratar de:', ['problemas sociais brasileiros', 'curiosidades científicas', 'gostos pessoais do candidato'], 0, 'Quase sempre com um grupo afetado e um direito em jogo.'],
    ],
}, {
    'id': 'red2', 'numero': 2, 'nome': 'A estrutura do texto',
    'sobre': 'Introdução, desenvolvimento e conclusão: o que vai em cada parte e como ligar uma na outra.',
    'aulas': [
        {
            'id': 'introducao', 'icone': '🚪',
            'titulo': 'A introdução',
            'abre': 'A introdução é a primeira impressão do corretor. Em 4 ou 5 linhas, ela apresenta o tema, mostra sua opinião e diz o que vem pela frente. Toque em cada peça.',
            'cena': {'tipo': 'partes', 'titulo': 'As peças de uma boa introdução', 'itens': [
                ['contexto', '🧭', 'Contextualização', 'Uma frase que situa o tema: um fato histórico, uma lei, um dado, uma obra ou uma citação. Ela chama a atenção e já é repertório.'],
                ['ligacao', '🔗', 'Ligação com o tema', 'Mostre que o contexto tem a ver com o problema do tema. Por exemplo: "Contudo, essa garantia não se concretiza para...".'],
                ['tese', '🎯', 'Tese', 'O seu <b>ponto de vista</b> sobre o problema, numa frase clara. Sem tese, o texto vira só uma exposição de informações.'],
                ['anuncio', '🗺️', 'Anúncio dos argumentos', 'Diga rapidamente quais serão as duas causas ou os dois aspectos que você vai discutir. Isso mostra ao corretor que há um <b>projeto de texto</b>.']]},
            'blocos': [
                ['Um modelo para começar', [
                    'Uma estrutura que funciona: <b>contextualização</b> (repertório) + <b>ligação</b> com o tema + <b>tese</b> + <b>anúncio</b> dos dois argumentos. Exemplo para o tema de 2021: "A Constituição Federal de 1988 garante a todos o direito à cidadania. Contudo, a falta de registro civil ainda deixa milhares de brasileiros invisíveis para o Estado, seja pela falta de informação, seja pela dificuldade de acesso aos cartórios em regiões afastadas."']],
                ['O que evitar', [
                    'Evite frases vazias que servem para qualquer tema ("Hoje em dia, a sociedade passa por muitos problemas"), perguntas sem resposta e começar com "Este texto vai falar sobre". Evite também dar a solução já na introdução: ela fica para a conclusão.']],
                ['Treine a tese', [
                    'Uma boa tese responde a: <b>qual é o problema e por que ele existe?</b> Se o tema fala em "desafios", sua tese pode apontar os principais desafios. Os parágrafos de desenvolvimento vão explicar cada um.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: montando a introdução', 'passos': [
                [2600, 'Comece com um repertório que contextualiza.', '📚', 'contexto'],
                [2600, 'Ligue esse repertório ao problema do tema.', '🔗', 'ligação'],
                [2800, 'Afirme seu ponto de vista: a tese.', '🎯', 'tese'],
                [2800, 'Anuncie os dois argumentos que virão.', '🗺️', 'anúncio']],
                'fecho': 'projeto de texto'},
            'enem': [
                'Introdução = <b>contexto + tese + anúncio dos argumentos</b>.',
                'Use as <b>palavras-chave</b> do tema na introdução.',
                'Repertório logo na primeira frase já conta para a Competência 2.',
                'Evite frases genéricas que serviriam para qualquer tema.'],
            'perguntas': [
                ['A tese de uma redação é:', ['o ponto de vista defendido sobre o problema', 'a primeira palavra do texto', 'a proposta de intervenção'], 0, 'Os argumentos existem para sustentar a tese.'],
                ['Qual destas frases é a pior forma de começar uma redação?', ['"A Constituição de 1988 garante a saúde como direito de todos."', '"Hoje em dia, a sociedade enfrenta muitos problemas."', '"Segundo o IBGE, milhões de brasileiros..."'], 1, 'É genérica e serve para qualquer tema.']],
        },
        {
            'id': 'desenvolvimento', 'icone': '🧱',
            'titulo': 'O desenvolvimento',
            'abre': 'São dois parágrafos (às vezes três), cada um defendendo um argumento. Todo parágrafo de desenvolvimento tem a mesma estrutura por dentro. Toque em cada parte.',
            'cena': {'tipo': 'partes', 'titulo': 'Por dentro de um parágrafo', 'itens': [
                ['topico', '📌', 'Tópico frasal', 'A primeira frase diz qual é a ideia do parágrafo: "Em primeiro lugar, a falta de informação dificulta..."'],
                ['repertorio', '📚', 'Repertório', 'Um dado, uma lei, um pensador, um fato histórico que comprove ou ilumine o argumento.'],
                ['explicacao', '🧠', 'Explicação', 'A parte mais importante: explique <b>como</b> o repertório se relaciona com o problema. É aqui que muita gente perde nota, porque só cita e não explica.'],
                ['consequencia', '➡️', 'Consequência', 'Mostre o efeito do problema na vida das pessoas. Isso aprofunda o argumento.'],
                ['fecho', '🔒', 'Fechamento', 'Uma frase que conclui o parágrafo e retoma a tese: "Dessa forma, fica claro que...".']]},
            'blocos': [
                ['Um argumento por parágrafo', [
                    'Cada parágrafo defende <b>uma</b> ideia, a que foi anunciada na introdução. O primeiro desenvolvimento trata do primeiro argumento; o segundo, do segundo. Isso deixa o texto organizado e facilita a vida do corretor.']],
                ['Citar não basta', [
                    'O erro mais comum é jogar um filósofo ou um dado e seguir em frente. O repertório precisa ser <b>produtivo</b>: você explica a relação dele com o tema. Exemplo: não basta dizer "Bauman fala em modernidade líquida"; explique por que essa ideia ajuda a entender o problema.']],
                ['Tamanho e equilíbrio', [
                    'Em 30 linhas, uma boa divisão é: introdução com 4 a 6 linhas, dois desenvolvimentos com 7 a 9 linhas cada e conclusão com 5 a 7 linhas. Parágrafos muito desequilibrados indicam que um argumento ficou raso.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: do repertório ao argumento', 'passos': [
                [2600, 'Tópico frasal: a ideia do parágrafo.', '📌', 'tópico'],
                [2600, 'Repertório: um dado ou um autor.', '📚', 'repertório'],
                [2800, 'Explicação: por que isso tem a ver com o tema.', '🧠', 'explicação'],
                [2800, 'Fechamento: volta para a tese.', '🔒', 'fecho']],
                'fecho': 'argumento completo'},
            'enem': [
                '<b>Um argumento por parágrafo</b>, na ordem anunciada na introdução.',
                'Repertório sem explicação vale pouco: ele precisa ser <b>produtivo</b>.',
                'Tópico frasal no começo, fechamento no fim.',
                'Dois desenvolvimentos bem feitos valem mais do que três rasos.'],
            'perguntas': [
                ['O tópico frasal de um parágrafo é:', ['a frase que apresenta a ideia central do parágrafo', 'a última frase do texto', 'uma citação obrigatória'], 0, 'Ele orienta o leitor.'],
                ['Citar um pensador sem relacionar a ideia dele ao tema:', ['garante nota máxima na Competência 2', 'vale pouco, porque o repertório não foi usado de forma produtiva', 'zera a redação'], 1, 'O repertório precisa servir à argumentação.']],
        },
        {
            'id': 'conclusao', 'icone': '🏁',
            'titulo': 'A conclusão',
            'abre': 'A conclusão fecha o texto e traz a proposta de intervenção, que vale até 200 pontos sozinha. Toque em cada peça.',
            'cena': {'tipo': 'partes', 'titulo': 'As peças da conclusão', 'itens': [
                ['retomada', '🔁', 'Retomada', 'Comece retomando a tese ou o problema com outras palavras: "Portanto, é necessário combater...".'],
                ['proposta', '🛠️', 'Proposta de intervenção', 'O que deve ser feito, por quem, como e para quê. É a Competência 5 inteira.'],
                ['segunda', '➕', 'Segunda proposta', 'Não é obrigatória. Uma proposta completa, com os cinco elementos, já pode valer a nota máxima. Uma segunda ajuda se a primeira estiver incompleta.'],
                ['fecho', '🎬', 'Volta ao repertório (opcional)', 'Se quiser e sobrar espaço, feche retomando o repertório da introdução. Não é obrigatório, mas dá unidade ao texto e mostra que ele foi planejado.']]},
            'blocos': [
                ['O que vai na conclusão', [
                    'A conclusão tem duas funções: <b>fechar a discussão</b> e <b>propor uma solução</b>. A proposta precisa ter relação com os problemas que você discutiu no desenvolvimento. Se você falou de falta de informação, proponha algo que leve informação.']],
                ['O que evitar', [
                    'Não traga argumento novo na conclusão. Evite propostas vagas ("o governo deve fazer algo", "a sociedade precisa se conscientizar") e frases de efeito sem conteúdo ("Só assim teremos um mundo melhor").']],
                ['Feche o círculo (se quiser)', [
                    'Retomar na última frase o repertório usado na introdução (a lei, o autor, o fato) mostra ao corretor que o texto foi planejado do começo ao fim. Não é obrigatório: a proposta completa é o que garante a Competência 5. Mas, se sobrar espaço, é um detalhe que ajuda na Competência 3.',
                    'Exemplo: se a introdução começou com "A Constituição de 1988 garante a todos o direito à saúde", a última frase pode ser: "Assim, o direito à saúde previsto na Constituição deixará de ser apenas uma promessa no papel."']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: fechando o texto', 'passos': [
                [2600, 'Retome o problema com outras palavras.', '🔁', 'retomada'],
                [2600, 'Proponha a solução com agente, ação e meio.', '🛠️', 'proposta'],
                [2800, 'Diga para que ela serve e detalhe um elemento.', '🎯', 'finalidade'],
                [2800, 'Feche voltando à ideia da introdução.', '🎬', 'fecho']],
                'fecho': 'texto completo'},
            'enem': [
                'Conclusão = <b>retomada + proposta de intervenção</b>.',
                'A proposta deve atacar os problemas discutidos no texto.',
                'Nada de argumento novo na conclusão.',
                'Fechar retomando a introdução mostra projeto de texto.'],
            'perguntas': [
                ['Na conclusão da redação do ENEM, é essencial:', ['trazer um argumento novo', 'apresentar a proposta de intervenção', 'repetir a introdução palavra por palavra'], 1, 'A proposta vale até 200 pontos.'],
                ['A frase "A sociedade precisa se conscientizar" é uma proposta:', ['completa e detalhada', 'vaga, sem agente específico, meio nem finalidade', 'proibida pelo ENEM'], 1, 'Faltam os elementos da Competência 5.']],
        },
    ],
    'teste': [
        ['Uma introdução completa costuma ter:', ['contextualização, tese e anúncio dos argumentos', 'só uma pergunta', 'a proposta de intervenção completa'], 0, 'A proposta fica para a conclusão.'],
        ['A tese é:', ['o ponto de vista defendido no texto', 'um dado estatístico', 'o título'], 0, 'Os argumentos sustentam a tese.'],
        ['Anunciar os argumentos na introdução ajuda porque:', ['mostra ao corretor que há um projeto de texto', 'aumenta o número de linhas', 'substitui o desenvolvimento'], 0, 'É um ponto da Competência 3.'],
        ['Em um parágrafo de desenvolvimento, a parte mais importante é:', ['a explicação que relaciona o repertório ao tema', 'a citação em latim', 'o uso de pontos de exclamação'], 0, 'Repertório sem explicação vale pouco.'],
        ['Quantos argumentos principais cada parágrafo de desenvolvimento deve defender?', ['um', 'quatro', 'nenhum'], 0, 'Um argumento por parágrafo deixa o texto organizado.'],
        ['O tópico frasal fica geralmente:', ['no início do parágrafo', 'no fim do texto', 'no título'], 0, 'Ele apresenta a ideia do parágrafo.'],
        ['Qual destas frases é um bom início de introdução?', ['"A Constituição Federal de 1988 garante a educação como direito de todos."', '"Neste texto vou falar sobre um tema."', '"Desde sempre, as coisas são assim."'], 0, 'É repertório legítimo e ligado a direitos.'],
        ['Na conclusão, deve-se evitar:', ['apresentar argumentos novos', 'retomar a tese', 'propor uma intervenção'], 0, 'Argumentos novos ficam soltos, sem desenvolvimento.'],
        ['Retomar na última frase o repertório da introdução:', ['mostra planejamento e dá unidade ao texto', 'zera a redação', 'é proibido'], 0, 'É um recurso de projeto de texto.'],
        ['A proposta de intervenção deve:', ['ter relação com os problemas discutidos no texto', 'tratar de outro assunto', 'ser escrita só com perguntas'], 0, 'Solução e problema precisam conversar.'],
    ],
}]

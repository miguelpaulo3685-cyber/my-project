# Redação, Módulos 3 a 5: as competências uma a uma e a revisão final. Ver gerar-aulas.py.
MATERIA = 'Redação'
CHAVE = 'redacao'
ICONE = '✍️'
TREINAR = ('redacao', 'Redação')
TREINAR_TEXTO = 'Escrever uma redação →'

MODULOS = [{
    'id': 'red3', 'numero': 3, 'nome': 'Norma culta e repertório',
    'sobre': 'Competências 1 e 2: os erros de português que mais tiram ponto, todas as regras de pontuação e como usar repertório do jeito certo.',
    'aulas': [
        {
            'id': 'norma-culta', 'icone': '✒️',
            'titulo': 'Competência 1: os erros que mais tiram ponto',
            'abre': 'Para os 200 pontos da Competência 1, o texto pode ter no máximo um ou dois desvios leves. Os erros que mais aparecem são sempre os mesmos. Responda: mito ou verdade?',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade: norma culta', 'itens': [
                ['"Os jovens, que usam redes sociais, estão expostos." e "Os jovens que usam redes sociais estão expostos." dizem a mesma coisa.', False, 'Mito. Com vírgulas, a frase diz que <b>todos</b> os jovens usam redes sociais. Sem vírgulas, fala só <b>dos</b> que usam. A pontuação muda o sentido.'],
                ['Nunca se coloca vírgula entre o sujeito e o verbo.', True, 'Verdade. "A falta de investimentos<b>,</b> prejudica a educação" está errado. Só pode haver vírgulas se houver um trecho intercalado, com vírgula antes e depois.'],
                ['"Onde" pode ser usado para qualquer coisa, como em "uma situação onde...".', False, 'Mito. "Onde" é só para <b>lugar</b>. Para situações, use "em que" ou "na qual".'],
                ['"Há" indica tempo passado e "a", tempo futuro ou distância.', True, 'Verdade. "Isso ocorre <b>há</b> décadas" (passado). "Daqui <b>a</b> dez anos" (futuro).'],
                ['Na frase "Fazem dez anos que a lei foi criada", o verbo está certo.', False, 'Mito. O verbo "fazer" indicando tempo não vai para o plural: "<b>Faz</b> dez anos".'],
                ['Crase ocorre antes de palavra feminina que pede o artigo "a", como em "acesso à educação".', True, 'Verdade. "Acesso a + a educação" = "acesso à educação". Antes de palavra masculina ou de verbo, não há crase.']]},
            'blocos': [
                ['O que a Competência 1 avalia', [
                    'Ortografia, acentuação, concordância, regência, crase, pontuação e a <b>construção das frases</b>. Frases longas demais, truncadas ou sem verbo principal também são desvios. O corretor considera o texto inteiro: uns poucos deslizes não impedem uma nota alta.']],
                ['Frases claras', [
                    'Prefira frases de tamanho médio, na ordem direta (sujeito, verbo, complemento). Um período de cinco linhas sem ponto quase sempre tem algum problema de estrutura. Se a frase está confusa, divida em duas.']],
                ['Registro formal', [
                    'Evite gírias, abreviações ("pq", "vc"), marcas de oralidade ("tipo assim", "né") e a primeira pessoa em excesso. Use a terceira pessoa ou a primeira do plural ("percebemos que") com moderação.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: arrumando uma frase', 'passos': [
                [2600, 'Frase confusa: cinco linhas sem nenhum ponto.', '🌀', 'confusa'],
                [2600, 'Divida em duas frases.', '✂️', 'dividir'],
                [2800, 'Tire a vírgula entre o sujeito e o verbo.', '🧹', 'vírgula'],
                [2800, 'Confira a concordância do verbo com o sujeito.', '✅', 'concordância']],
                'fecho': 'frase clara'},
            'enem': [
                '<b>Nunca</b> vírgula entre sujeito e verbo.',
                '"Onde" só para lugar; para o resto, "em que" ou "na qual".',
                '"Há" (passado) × "a" (futuro); "faz dez anos" no singular.',
                'Frases longas demais são o desvio de estrutura mais comum.'],
            'perguntas': [
                ['Qual destas frases está de acordo com a norma-padrão?', ['"A falta de saneamento, prejudica a saúde."', '"Existem situações em que o Estado falha."', '"Fazem anos que o problema existe."'], 1, 'As outras têm vírgula entre sujeito e verbo e "fazer" no plural.'],
                ['Na frase "O acesso ___ cultura é um direito", a lacuna é preenchida por:', ['à', 'a', 'há'], 0, 'Acesso a + a cultura = à cultura.']],
        },
        {
            'id': 'virgula', 'icone': '❟',
            'titulo': 'Todas as regras da vírgula',
            'abre': 'A vírgula é o sinal que mais tira ponto na Competência 1. A boa notícia: ela segue regras, não a respiração. São 4 lugares onde é proibida, 13 onde é obrigatória e alguns onde é opcional. Toque em cada regra.',
            'cena': {'tipo': 'partes', 'titulo': 'As regras da vírgula', 'itens': [
                ['p1', '🚫', 'Proibido: sujeito e verbo', '"A falta de investimentos<b>,</b> prejudica a educação." ✗ Sujeito e verbo nunca se separam por uma vírgula só, mesmo quando o sujeito é longo.'],
                ['p2', '🚫', 'Proibido: verbo e complemento', '"O governo deve garantir<b>,</b> o acesso à saúde." ✗ O verbo não se separa do seu objeto.'],
                ['p3', '🚫', 'Proibido: nome e complemento', '"O acesso<b>,</b> à cultura" ✗; "A valorização<b>,</b> da herança africana" ✗. A palavra e o que a completa ficam juntas.'],
                ['p4', '🚫', 'Proibido: antes do "que" que completa', '"É necessário<b>,</b> que o Estado aja." ✗ "Sabe-se<b>,</b> que..." ✗ A oração que funciona como sujeito ou complemento não leva vírgula.'],
                ['o1', '✅', 'Aposto', '"<b>Kant, filósofo alemão,</b> defendia..." A explicação sobre um nome fica entre vírgulas (uma antes e outra depois).'],
                ['o2', '✅', 'Vocativo', '"<b>Jovens,</b> votem com consciência." Quem é chamado fica separado. É raro na redação, mas cai em Linguagens.'],
                ['o3', '✅', 'Enumeração', '"Saúde, educação, moradia e lazer." Separa os itens de uma lista. Antes do "e" final, não vai vírgula.'],
                ['o4', '✅', 'Expressão deslocada no começo', '"<b>No Brasil contemporâneo,</b> a desigualdade persiste." Expressão de tempo, lugar ou modo antes do sujeito leva vírgula, principalmente se for longa.'],
                ['o5', '✅', 'Expressão intercalada no meio', '"A desigualdade<b>, no Brasil contemporâneo,</b> persiste." No meio da frase, vai entre duas vírgulas.'],
                ['o6', '✅', 'Conectivo no começo da frase', '"<b>Além disso,</b> ...", "<b>Portanto,</b> ...", "<b>Nesse sentido,</b> ...". O conectivo que abre a frase ou o parágrafo leva vírgula depois.'],
                ['o7', '✅', 'Conectivo no meio da frase', '"O Estado<b>, porém,</b> não age." Conectivo deslocado vai entre vírgulas. Também: "isto é", "ou seja", "por exemplo".'],
                ['o8', '✅', 'Antes de mas, porém, pois', '"A lei existe<b>, mas</b> não é cumprida." "Investir é urgente<b>, pois</b> o problema cresce." Orações de oposição, explicação e conclusão se separam com vírgula.'],
                ['o9', '✅', 'Oração no começo', '"<b>Embora existam leis,</b> o racismo persiste." "<b>Se o Estado investir,</b> ..." Quando a oração de causa, condição, concessão ou tempo vem antes da principal, leva vírgula.'],
                ['o10', '✅', 'Gerúndio e particípio no começo', '"<b>Diante desse cenário,</b> ...", "<b>Sendo assim,</b> ...", "<b>Considerando os dados,</b> ...". Separam-se da oração principal.'],
                ['o11', '✅', '"Que" explicativo', '"Os idosos<b>, que</b> são mais vulneráveis<b>,</b> ..." = <b>todos</b> os idosos. Sem vírgulas ("Os idosos que moram sozinhos...") = <b>só alguns</b>. A vírgula muda o sentido.'],
                ['o12', '✅', 'Verbo omitido', '"Uns defendem campanhas; outros<b>,</b> leis mais duras." A vírgula marca o lugar do verbo que não foi repetido ("defendem").'],
                ['o13', '✅', 'Local e data', '"São Paulo<b>,</b> 14 de dezembro de 2026." Aparece em cartas e documentos.'],
                ['f1', '🤷', 'Opcional: expressão curta no começo', '"<b>Hoje</b> o Brasil..." ou "<b>Hoje,</b> o Brasil...": as duas estão certas quando a expressão é curta. Na dúvida, use a vírgula.'],
                ['f2', '🤷', 'Opcional: "e" com sujeitos diferentes', '"O governo criou a lei<b>,</b> e a população aprovou." Com sujeitos diferentes, a vírgula antes do "e" é aceita e deixa a frase mais clara. Com o mesmo sujeito, não use.'],
                ['f3', '🤷', '"E" repetido de propósito', '"E grita<b>,</b> e chora<b>,</b> e pede ajuda." Quando o "e" se repete para dar ênfase (polissíndeto), a vírgula separa as partes. É recurso de estilo, mais comum em literatura.']]},
            'blocos': [
                ['O teste do sujeito e do verbo', [
                    'Antes de pôr uma vírgula, encontre o <b>sujeito</b> e o <b>verbo</b> da frase. Entre eles, e entre o verbo e o complemento, não pode haver vírgula, a menos que exista um trecho intercalado com <b>duas</b> vírgulas, uma de cada lado: "A educação<b>, segundo a Constituição,</b> é direito de todos."',
                    'Na ordem direta (sujeito, verbo, complemento), quase não há vírgulas. Elas aparecem quando algo foi <b>deslocado</b> ou <b>intercalado</b>.']],
                ['Os cinco lugares em que mais se erra na redação', [
                    '1) Vírgula entre o sujeito longo e o verbo. 2) Falta de vírgula depois do conectivo que abre o parágrafo ("Além disso o Estado..."). 3) Só uma vírgula num trecho intercalado ("O Estado, porém não age"). 4) Falta de vírgula antes de "mas" e "pois". 5) Vírgula antes de "que" em "é necessário que" e "sabe-se que".']],
                ['Vírgula, ponto e vírgula e ponto', [
                    'Se a frase ficou longa e cheia de vírgulas, talvez seja hora de um <b>ponto</b>. O <b>ponto e vírgula</b> separa partes maiores que já têm vírgulas por dentro, como os itens de uma proposta de intervenção: "O Ministério deve criar campanhas, com depoimentos reais; as escolas, por sua vez, devem..."']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: corrigindo as vírgulas de uma frase', 'passos': [
                [2600, '"A falta de saneamento, prejudica a saúde."', '❌', 'erro'],
                [2600, 'Ache o sujeito: "A falta de saneamento".', '🔍', 'sujeito'],
                [2800, 'Ache o verbo: "prejudica". Entre os dois, sem vírgula.', '🧹', 'verbo'],
                [2800, '"A falta de saneamento prejudica a saúde."', '✅', 'certo']],
                'fecho': 'vírgula segue a estrutura'},
            'enem': [
                '<b>Nunca</b> entre sujeito e verbo, nem entre verbo e complemento.',
                'Conectivo no começo leva vírgula depois; no meio, vai entre <b>duas</b> vírgulas.',
                'Expressão ou oração deslocada para o começo leva vírgula.',
                'Com vírgula, o "que" explica (todos); sem vírgula, restringe (só alguns). Em Linguagens, o ENEM cobra essa diferença de sentido.'],
            'perguntas': [
                ['Qual frase está pontuada corretamente?', ['"O acesso à cultura, é um direito de todos."', '"Além disso, o acesso à cultura é um direito de todos."', '"Além disso o acesso, à cultura é um direito."'], 1, 'Vírgula depois do conectivo; nunca entre sujeito e verbo.'],
                ['Em "Os estudantes que trabalham estudam menos", a ausência de vírgulas indica que:', ['todos os estudantes trabalham', 'só alguns estudantes, os que trabalham, estudam menos', 'a frase está errada'], 1, 'Sem vírgulas, o "que" restringe: fala só de uma parte dos estudantes.']],
        },
        {
            'id': 'pontuacao-redacao', 'icone': '❗',
            'titulo': 'Os outros sinais de pontuação',
            'abre': 'Além da vírgula, há mais nove sinais. Alguns ajudam muito na redação (ponto, ponto e vírgula, dois-pontos, aspas), outros quase nunca devem aparecer nela (exclamação, reticências). Toque em cada sinal.',
            'cena': {'tipo': 'partes', 'titulo': 'Os sinais e as regras', 'itens': [
                ['ponto', '⏺️', 'Ponto final (.)', 'Fecha uma frase completa. Use bastante: frases curtas e médias são mais claras. Também aparece em abreviações ("Sr.", "etc."). Se a abreviação fecha a frase, um ponto só basta.'],
                ['pv', '⁏', 'Ponto e vírgula (;)', 'Pausa maior que a vírgula. Usos: 1) separar partes que já têm vírgulas por dentro; 2) separar itens de uma lista longa; 3) ligar duas orações de sentido próximo; 4) antes de conectivo deslocado: "O Estado criou a lei; os resultados, contudo, demoram."'],
                ['dp', '⁚', 'Dois-pontos (:)', 'Anunciam algo: 1) uma <b>citação</b> ("Segundo Kant: ..."); 2) uma <b>enumeração</b> ("três fatores: ..."); 3) uma <b>explicação</b> ou consequência ("O motivo é claro: falta investimento."). Depois deles, minúscula, a não ser em citação ou nome próprio.'],
                ['aspas', '❝', 'Aspas (" ")', '1) <b>Citação</b> literal de alguém; 2) <b>título</b> de obra; 3) palavra estrangeira ou gíria; 4) <b>ironia</b> ou sentido especial ("a \'solução\' do governo"). Citação longa e inventada é risco: cite só o que tem certeza.'],
                ['travessao', '—', 'Travessão (—)', '1) Destaca uma explicação no meio da frase, como as vírgulas, com mais ênfase: "A educação — direito de todos — ainda é desigual."; 2) marca a fala do personagem em diálogos (narrativa, não redação). Não confunda com o hífen (-), que liga palavras.'],
                ['parenteses', '( )', 'Parênteses', 'Isolam uma informação extra, menos importante: uma sigla "(IBGE)", uma data, uma explicação curta. Na redação, use pouco; para explicar algo importante, prefira vírgulas.'],
                ['interrogacao', '❓', 'Interrogação (?)', 'Marca pergunta direta. Na redação, evite perguntas retóricas sem resposta: elas deixam o argumento no ar. Pergunta indireta não leva "?": "Pergunta-se por que o problema persiste."'],
                ['exclamacao', '❕', 'Exclamação (!)', 'Marca emoção, espanto, ordem. Na redação dissertativa, que é impessoal e argumentativa, <b>evite</b>. Em anúncios e poemas (Linguagens), ela indica a função apelativa ou emotiva.'],
                ['reticencias', '…', 'Reticências (...)', 'Indicam pensamento interrompido, hesitação ou suspense. Na redação, evite. Entre colchetes, [...], marcam um corte num trecho citado.'],
                ['maiuscula', '🔠', 'Maiúscula depois do sinal', 'Depois de ponto, interrogação e exclamação que fecham a frase: maiúscula. Depois de vírgula, ponto e vírgula e dois-pontos: minúscula (salvo nomes próprios e citações).']]},
            'blocos': [
                ['O que mais serve na redação', [
                    '<b>Ponto final</b> para frases claras; <b>ponto e vírgula</b> para organizar a proposta de intervenção e listas longas; <b>dois-pontos</b> para apresentar uma citação ou uma explicação; <b>aspas</b> para citações e títulos de obras.',
                    'Exemplo com vários sinais: "Segundo a Constituição, a saúde é \'direito de todos e dever do Estado\'. Na prática, porém, o acesso é desigual: faltam médicos no interior; faltam leitos nas capitais."']],
                ['O que evitar na redação', [
                    'Exclamação, reticências e perguntas sem resposta deixam o texto emocional ou vago. Parênteses demais quebram a leitura. E o travessão não substitui a vírgula em todo lugar: use-o só para destacar.']],
                ['Pontuação em Linguagens', [
                    'Na prova objetiva, o ENEM pergunta o <b>efeito de sentido</b>: por que o autor usou reticências (suspense, hesitação), aspas (ironia, citação) ou exclamação (emoção, apelo). Pense no que o sinal faz no texto, não só na regra.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: um parágrafo bem pontuado', 'passos': [
                [2600, 'Aspas para a citação da Constituição.', '❝', 'aspas'],
                [2600, 'Vírgulas para o conectivo intercalado.', '❟', 'vírgulas'],
                [2800, 'Dois-pontos para explicar o problema.', '⁚', 'dois-pontos'],
                [2800, 'Ponto e vírgula para separar os exemplos.', '⁏', 'ponto e vírgula']],
                'fecho': 'cada sinal com sua função'},
            'enem': [
                '<b>Ponto e vírgula</b>: separa partes que já têm vírgulas, como os itens da proposta.',
                '<b>Dois-pontos</b>: anunciam citação, lista ou explicação.',
                '<b>Aspas</b>: citação, título, estrangeirismo e ironia.',
                'Na redação, <b>evite</b> exclamação, reticências e perguntas retóricas sem resposta.'],
            'perguntas': [
                ['Em "Há três causas para o problema: a falta de verba, a burocracia e o descaso", os dois-pontos:', ['anunciam uma enumeração', 'indicam uma pergunta', 'são proibidos'], 0, 'Eles apresentam a lista das causas.'],
                ['Na redação do ENEM, o uso de exclamações e reticências deve ser:', ['frequente, para emocionar o corretor', 'evitado, porque o texto é dissertativo e impessoal', 'obrigatório na conclusão'], 1, 'Esses sinais deixam o texto emocional ou vago.']],
        },
        {
            'id': 'repertorio', 'icone': '📚',
            'titulo': 'Competência 2: repertório sociocultural',
            'abre': 'Repertório é o conhecimento de outras áreas que você traz para o texto: uma lei, um dado, um livro, um fato histórico. Ele precisa ser legitimado, pertinente e produtivo. Toque em cada tipo.',
            'cena': {'tipo': 'partes', 'titulo': 'Tipos de repertório', 'itens': [
                ['lei', '⚖️', 'Leis e Constituição', 'A <b>Constituição de 1988</b> serve para quase todo tema: direitos à saúde, à educação, à cultura, à igualdade. Também o ECA, o Estatuto da Pessoa Idosa, a Lei Maria da Penha.'],
                ['dados', '📊', 'Dados', 'Números do IBGE, da OMS ou de pesquisas reconhecidas. Não invente dados: se não souber o número exato, fale de forma geral ("milhões de brasileiros").'],
                ['historia', '🏛️', 'Fatos históricos', 'A abolição sem integração dos ex-escravizados, a Era Vargas, a ditadura, a Constituição de 1988. Ótimos para explicar as raízes de um problema.'],
                ['pensador', '🧠', 'Pensadores', 'Um filósofo ou sociólogo cuja ideia ilumine o tema. Só use se souber explicar a ideia e ligá-la ao problema.'],
                ['obra', '📖', 'Livros, filmes e músicas', 'Uma obra que mostre o problema: um romance, um filme, uma canção. Funciona bem se você explicar como ela retrata o tema.'],
                ['legitimado', '✅', 'Legitimado', 'Vem de uma fonte confiável e é verdadeiro. Inventar citações ou atribuir frases falsas a autores derruba a nota.'],
                ['pertinente', '🎯', 'Pertinente', 'Tem relação com o tema. Um dado sobre economia não ajuda num texto sobre cinema, a menos que você mostre a ligação.'],
                ['produtivo', '⚙️', 'Produtivo', 'Está a serviço da argumentação: você explica o que ele mostra sobre o problema. Repertório só citado é pouco produtivo.']]},
            'blocos': [
                ['O que vale mais', [
                    'Um repertório comum, como a Constituição, bem explicado, vale mais que um filósofo famoso jogado no texto. O corretor avalia se o repertório é <b>legitimado</b>, <b>pertinente</b> ao tema e usado de forma <b>produtiva</b>.']],
                ['Monte o seu banco', [
                    'Separe um caderno com repertórios "coringa": artigos da Constituição (o 5º fala de igualdade e direitos individuais; o 6º, dos direitos sociais), dois ou três fatos da história do Brasil, dois pensadores que você entende bem e uma ou duas obras. Para cada um, escreva em uma frase o que ele mostra.']],
                ['As outras partes da Competência 2', [
                    'A Competência 2 também avalia se você <b>abordou o tema completo</b> e se escreveu um texto <b>dissertativo-argumentativo</b>, com introdução, desenvolvimento e conclusão. Por isso ela pesa tanto: fugir do tema zera; tangenciar derruba.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: repertório produtivo', 'passos': [
                [2600, 'Escolha um repertório confiável.', '✅', 'legitimado'],
                [2600, 'Confira se ele tem a ver com o tema.', '🎯', 'pertinente'],
                [2800, 'Explique o que ele mostra sobre o problema.', '🧠', 'explicação'],
                [2800, 'Ligue a explicação à sua tese.', '⚙️', 'produtivo']],
                'fecho': 'repertório que dá nota'},
            'enem': [
                'Repertório: <b>legitimado</b>, <b>pertinente</b> e <b>produtivo</b>.',
                '<b>Nunca invente</b> dados ou citações.',
                'A Constituição de 1988 é o repertório coringa mais seguro.',
                'Repertório citado e não explicado vale pouco.'],
            'perguntas': [
                ['Um repertório "produtivo" é aquele que:', ['é muito famoso', 'é explicado e ligado à argumentação', 'aparece no título'], 1, 'Ele precisa servir para defender a tese.'],
                ['Inventar um dado estatístico para impressionar o corretor:', ['é uma boa estratégia', 'prejudica o texto, porque o repertório não é legitimado', 'é obrigatório'], 1, 'Prefira afirmações gerais e verdadeiras.']],
        },
    ],
    'teste': [
        ['Qual frase está correta segundo a norma-padrão?', ['"Há muitos anos o problema persiste."', '"A muitos anos o problema persiste."', '"Fazem muitos anos que o problema persiste."'], 0, '"Há" indica tempo passado; "fazer" de tempo fica no singular.'],
        ['A vírgula entre sujeito e verbo, como em "Os governantes, devem agir":', ['é um desvio da norma-padrão', 'é obrigatória', 'indica ênfase correta'], 0, 'Sujeito e verbo não se separam por uma vírgula só.'],
        ['A palavra "onde" deve ser usada para:', ['indicar lugar', 'qualquer situação', 'indicar tempo'], 0, 'Para situações, use "em que" ou "na qual".'],
        ['Para separar partes que já têm vírgulas por dentro, como os itens de uma proposta de intervenção, usa-se:', ['ponto e vírgula', 'reticências', 'ponto de exclamação'], 0, 'O ponto e vírgula marca uma pausa maior que a vírgula.'],
        ['Qual frase está pontuada corretamente?', ['"O Estado, porém, não garante esse direito."', '"O Estado, porém não garante esse direito."', '"O Estado porém, não garante, esse direito."'], 0, 'Conectivo no meio da frase vai entre duas vírgulas.'],
        ['Um repertório legitimado é aquele que:', ['vem de fonte confiável e é verdadeiro', 'é inventado para o tema', 'é uma opinião pessoal sem base'], 0, 'Citações falsas prejudicam a nota.'],
        ['Em "Kant, filósofo alemão, defendia a dignidade humana", as vírgulas isolam:', ['um aposto', 'o sujeito do verbo', 'um vocativo'], 0, 'O aposto explica o nome e fica entre vírgulas.'],
        ['Qual repertório serve para muitos temas de direitos sociais?', ['a Constituição Federal de 1988', 'a tabela periódica', 'o placar de um jogo'], 0, 'O artigo 6º trata dos direitos sociais.'],
        ['Citar um filósofo sem explicar a ideia dele:', ['torna o repertório pouco produtivo', 'garante 200 pontos', 'zera a redação'], 0, 'É preciso relacionar a ideia ao problema.'],
        ['Além do repertório, a Competência 2 avalia:', ['a abordagem completa do tema e o tipo de texto', 'a letra', 'a quantidade de parágrafos de conclusão'], 0, 'Por isso fugir do tema zera.'],
    ],
}, {
    'id': 'red4', 'numero': 4, 'nome': 'Argumentação e coesão',
    'sobre': 'Competências 3 e 4: argumentos bem organizados, como não repetir palavras e o banco completo de conectivos.',
    'aulas': [
        {
            'id': 'argumentacao-redacao', 'icone': '🧩',
            'titulo': 'Competência 3: argumentar com projeto',
            'abre': 'A Competência 3 avalia se seus argumentos são bons e bem organizados, do começo ao fim. Conheça os tipos de argumento que mais funcionam na redação. Toque em cada um.',
            'cena': {'tipo': 'partes', 'titulo': 'Tipos de argumento', 'itens': [
                ['causa', '🔍', 'Causa e consequência', 'Mostra <b>por que</b> o problema existe e <b>o que</b> ele provoca. É o mais usado: "A falta de fiscalização favorece... o que resulta em...".'],
                ['historico', '🏛️', 'Histórico', 'Explica as raízes do problema no passado. Ex.: a abolição sem políticas de integração ajuda a entender a desigualdade racial atual.'],
                ['autoridade', '🎓', 'Autoridade', 'Usa a ideia de um especialista ou instituição para reforçar o ponto de vista.'],
                ['dados', '📊', 'Comprovação', 'Dados e fatos que mostram que o problema é real e grande.'],
                ['comparacao', '⚖️', 'Comparação', 'Compara com outro país, outra época ou outra situação para mostrar o que poderia ser diferente.'],
                ['exemplo', '🧍', 'Exemplificação', 'Um caso concreto que ilustra o problema. Use exemplos verdadeiros e conhecidos, não histórias inventadas.']]},
            'blocos': [
                ['Projeto de texto', [
                    'O corretor procura um <b>projeto de texto</b>: a introdução anuncia, o desenvolvimento cumpre e a conclusão retoma. Quando cada parte conversa com as outras, a nota sobe. Planeje antes de escrever: anote a tese, os dois argumentos e a proposta no rascunho.']],
                ['Profundidade', [
                    'Argumentos superficiais repetem o óbvio ("isso é muito ruim para a sociedade"). Para aprofundar, pergunte: <b>por quê?</b> e <b>e daí?</b> Por que o problema acontece? Que efeito ele tem na vida das pessoas? Quem é mais afetado?']],
                ['Coerência', [
                    'Evite contradições (defender uma ideia e depois o contrário) e informações soltas, que não ajudam a tese. Tudo no texto precisa estar a serviço do seu ponto de vista.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: aprofundando um argumento', 'passos': [
                [2600, 'Afirmação: o problema existe.', '📌', 'afirmação'],
                [2600, 'Por quê? Aponte a causa.', '🔍', 'causa'],
                [2800, 'E daí? Mostre a consequência.', '➡️', 'consequência'],
                [2800, 'Quem sofre mais? Mostre o grupo afetado.', '👥', 'afetados']],
                'fecho': 'argumento aprofundado'},
            'enem': [
                'Competência 3 = argumentos <b>selecionados</b>, <b>organizados</b> e <b>aprofundados</b>.',
                'Planeje: tese, dois argumentos e proposta antes de escrever.',
                'Pergunte "<b>por quê?</b>" e "<b>e daí?</b>" para aprofundar.',
                'Nada de contradições ou informações soltas.'],
            'perguntas': [
                ['O argumento que explica as raízes de um problema no passado é o:', ['histórico', 'de comparação', 'de exemplificação'], 0, 'Ele mostra de onde o problema vem.'],
                ['Um "projeto de texto" claro aparece quando:', ['cada parágrafo trata de um assunto diferente, sem ligação', 'a introdução anuncia, o desenvolvimento cumpre e a conclusão retoma', 'o texto tem mais de 30 linhas'], 1, 'É o que a Competência 3 procura.']],
        },
        {
            'id': 'coesao-redacao', 'icone': '🔗',
            'titulo': 'Competência 4: conectivos e coesão',
            'abre': 'Conectivos são as "pontes" do texto. Usados com variedade e no sentido certo, eles valem até 200 pontos. Toque em cada função.',
            'cena': {'tipo': 'partes', 'titulo': 'Conectivos por função', 'itens': [
                ['adicao', '➕', 'Adição', '<b>Além disso</b>, ademais, também, não só... mas também. Para somar uma ideia.'],
                ['oposicao', '↔️', 'Oposição', '<b>Contudo</b>, no entanto, entretanto, todavia, embora (este pede o verbo no subjuntivo: "embora <b>exista</b>").'],
                ['causa', '🔍', 'Causa', '<b>Porque</b>, visto que, uma vez que, já que, em virtude de.'],
                ['consequencia', '➡️', 'Consequência e conclusão', '<b>Portanto</b>, logo, dessa forma, assim, por isso, consequentemente.'],
                ['ordem', '🔢', 'Ordem', '<b>Em primeiro lugar</b>, em segundo lugar, por fim. Ótimos para começar os parágrafos.'],
                ['exemplo', '💡', 'Exemplo e explicação', '<b>Por exemplo</b>, isto é, ou seja, a saber.'],
                ['retomada', '👆', 'Retomada', 'Pronomes e sinônimos que evitam repetir palavras: "o Estado... <b>ele</b>...", "a lei... <b>essa norma</b>...".']]},
            'blocos': [
                ['Entre os parágrafos e dentro deles', [
                    'O corretor olha a coesão em dois níveis: <b>entre os parágrafos</b> (cada parágrafo começa com um conectivo que o liga ao anterior: "Em primeiro lugar", "Além disso", "Portanto") e <b>dentro dos parágrafos</b> (as frases ligadas entre si).']],
                ['Variedade e sentido certo', [
                    'Repetir o mesmo conectivo ("além disso... além disso...") ou usar um com o sentido errado (um "portanto" onde deveria haver oposição) tira pontos. Tenha dois ou três conectivos de cada função na manga.']],
                ['Evite repetir palavras', [
                    'Use pronomes, sinônimos e expressões como "esse cenário", "tal problema", "essa população" para retomar o que já foi dito. Mas cuidado: o pronome precisa deixar claro a que se refere. A próxima aula mostra seis jeitos de fazer isso, e a seguinte traz o banco completo de conectivos.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: ligando os parágrafos', 'passos': [
                [2600, 'Introdução apresenta a tese.', '🚪', 'introdução'],
                [2600, '"Em primeiro lugar" abre o primeiro argumento.', '1️⃣', 'D1'],
                [2800, '"Além disso" abre o segundo argumento.', '➕', 'D2'],
                [2800, '"Portanto" abre a conclusão.', '🏁', 'conclusão']],
                'fecho': 'texto bem amarrado'},
            'enem': [
                'Conectivo no <b>começo de cada parágrafo</b>.',
                '<b>Varie</b> os conectivos e use cada um no sentido certo.',
                '"Embora" pede subjuntivo; "contudo" e "no entanto" vêm depois de ponto ou ponto e vírgula.',
                'Retome com pronomes e sinônimos para não repetir palavras.'],
            'perguntas': [
                ['Qual conectivo indica oposição?', ['portanto', 'no entanto', 'além disso'], 1, 'Também: contudo, entretanto, todavia.'],
                ['Em "Existem leis contra o racismo. ___, ele persiste no Brasil.", o conectivo adequado é:', ['Portanto', 'No entanto', 'Por exemplo'], 1, 'A segunda frase se opõe à primeira: é uma relação de oposição.']],
        },
        {
            'id': 'repeticao-palavras', 'icone': '🔁',
            'titulo': 'Como não repetir palavras',
            'abre': 'Escrever "o Brasil" cinco vezes no mesmo parágrafo cansa o leitor e tira ponto na Competência 4. Há pelo menos seis jeitos de retomar uma palavra sem repetir. Toque em cada um.',
            'cena': {'tipo': 'partes', 'titulo': 'Seis jeitos de retomar', 'itens': [
                ['pronome', '👆', 'Pronome', '"O Estatuto da Pessoa com Deficiência... <b>Ele</b> garante..." Também: <b>este, esse, aquele, o qual, cujo, seu</b>. Cuidado: precisa ficar claro a quem o pronome se refere.'],
                ['sinonimo', '🔤', 'Sinônimo', '"a escola" → "a <b>instituição de ensino</b>"; "o problema" → "o <b>impasse</b>", "o <b>entrave</b>", "o <b>desafio</b>"; "os jovens" → "os <b>adolescentes</b>", "a <b>juventude</b>".'],
                ['hiperonimo', '🗂️', 'Palavra mais geral', '"o Brasil" → "o <b>país</b>", "a <b>nação</b>"; "o WhatsApp" → "o <b>aplicativo</b>"; "a dengue" → "a <b>doença</b>". É o hiperônimo: uma palavra que inclui a outra.'],
                ['resumo', '🧺', 'Expressão que resume', 'Retoma uma ideia inteira: "<b>esse cenário</b>", "<b>tal panorama</b>", "<b>essa conjuntura</b>", "<b>essa problemática</b>", "<b>tal quadro</b>", "<b>esse impasse</b>", "<b>essa realidade</b>".'],
                ['papel', '🏛️', 'Nome pelo papel', '"o governo" → "o <b>poder público</b>", "o <b>Estado</b>", "as <b>autoridades</b>"; "os pais" → "os <b>responsáveis</b>", "a <b>família</b>".'],
                ['elipse', '✂️', 'Omitir (elipse)', '"Os estudantes chegaram cedo. <b>Estavam</b> ansiosos." O sujeito fica subentendido pelo verbo, sem repetir "os estudantes".']]},
            'blocos': [
                ['Antes e depois', [
                    'Repetido: "O Brasil tem muitos idosos. O Brasil não preparou as cidades para os idosos, e os idosos sofrem com isso."',
                    'Reescrito: "O <b>Brasil</b> tem muitos idosos. <b>O país</b>, no entanto, não preparou as cidades para <b>essa população</b>, que sofre com <b>tal descaso</b>." Quatro retomadas, nenhuma repetição.']],
                ['O que pode repetir', [
                    'As <b>palavras-chave do tema</b> podem e devem aparecer na introdução e na conclusão: elas mostram que você não fugiu do tema. O problema é a mesma palavra várias vezes no mesmo parágrafo, quando havia outra forma de dizer.']],
                ['Monte sua lista', [
                    'Antes de escrever, anote no rascunho três ou quatro formas de dizer as palavras principais do tema. Para "pessoas com deficiência": esse grupo, essa parcela da população, esses cidadãos, tais indivíduos.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: uma palavra, quatro formas', 'passos': [
                [2600, 'Primeira vez: o Brasil.', '🇧🇷', 'nome'],
                [2600, 'Depois: o país.', '🗺️', 'geral'],
                [2800, 'Depois: essa nação.', '🏛️', 'sinônimo'],
                [2800, 'Depois: esse cenário, para a ideia toda.', '🧺', 'resumo']],
                'fecho': 'coesão sem repetição'},
            'enem': [
                'Repetir a mesma palavra no parágrafo <b>tira ponto</b> na Competência 4.',
                'Retome com <b>pronome</b>, <b>sinônimo</b>, <b>palavra mais geral</b>, <b>expressão que resume</b> ou <b>elipse</b>.',
                'As palavras-chave do tema podem aparecer na introdução e na conclusão.',
                'Todo pronome precisa deixar claro a que se refere.'],
            'perguntas': [
                ['Em "O Brasil tem leis avançadas. Contudo, o país não as cumpre.", a palavra "país":', ['retoma "Brasil" com uma palavra mais geral', 'é um erro de repetição', 'muda o tema'], 0, 'É um hiperônimo: evita repetir "Brasil".'],
                ['Qual expressão retoma uma ideia inteira já apresentada?', ['"além disso"', '"esse cenário"', '"por exemplo"'], 1, '"Além disso" e "por exemplo" são conectivos; "esse cenário" resume o que foi dito.']],
        },
        {
            'id': 'banco-conectivos', 'icone': '🧰',
            'titulo': 'Banco de conectivos',
            'abre': 'Os conectivos que aparecem nas redações nota máxima não são mágicos: são variados e usados no sentido certo. Aqui estão todos, separados por função e por parágrafo. Toque em cada grupo e monte sua lista.',
            'cena': {'tipo': 'partes', 'titulo': 'Todos os conectivos', 'itens': [
                ['intro', '🚪', 'Para abrir a introdução', '"<b>De acordo com</b> a Constituição...", "<b>Segundo</b> o filósofo...", "<b>Na obra</b>...", "<b>Historicamente</b>,", "<b>Sob essa ótica</b>,", "<b>Nesse contexto</b>,".'],
                ['d1', '1️⃣', 'Para abrir o 1º desenvolvimento', '<b>Em primeiro lugar</b>, <b>em primeira análise</b>, <b>a princípio</b>, <b>primeiramente</b>, <b>inicialmente</b>, <b>de início</b>, <b>sob esse viés</b>.'],
                ['d2', '2️⃣', 'Para abrir o 2º desenvolvimento', '<b>Além disso</b>, <b>ademais</b>, <b>outrossim</b>, <b>em segundo lugar</b>, <b>somado a isso</b>, <b>paralelamente</b>, <b>convém ressaltar ainda</b>, <b>por outro lado</b>.'],
                ['conclusao', '🏁', 'Para abrir a conclusão', '<b>Portanto</b>, <b>diante do exposto</b>, <b>dessa forma</b>, <b>em suma</b>, <b>logo</b>, <b>assim</b>, <b>por conseguinte</b>, <b>em vista disso</b>, <b>urge, portanto,</b>.'],
                ['adicao', '➕', 'Adição', 'e, também, além disso, ademais, outrossim, não só... mas também, inclusive, somado a isso, bem como, além de.'],
                ['oposicao', '↔️', 'Oposição', 'mas, porém, contudo, todavia, entretanto, no entanto, não obstante, em contrapartida, por outro lado, ao passo que.'],
                ['concessao', '🤝', 'Concessão', '<b>embora, ainda que, mesmo que, conquanto, se bem que</b> (pedem o verbo no subjuntivo: "embora <b>haja</b>"), <b>apesar de, a despeito de, não obstante</b> (pedem substantivo ou infinitivo).'],
                ['causa', '🔍', 'Causa', 'porque, pois (antes do verbo), visto que, uma vez que, já que, haja vista, dado que, em virtude de, devido a, em razão de, por causa de.'],
                ['consequencia', '➡️', 'Consequência', 'de modo que, de forma que, de maneira que, tanto que, consequentemente, por isso, à vista disso, por conseguinte, o que resulta em, o que acarreta.'],
                ['conclusiva', '✅', 'Conclusão', 'portanto, logo, assim, dessa forma, dessa maneira, desse modo, por conseguinte, pois (depois do verbo), em suma, enfim.'],
                ['finalidade', '🎯', 'Finalidade (ótimo na proposta)', 'para, para que, a fim de, a fim de que, com o intuito de, com o objetivo de, com a finalidade de, visando a, de modo a.'],
                ['meio', '🔧', 'Modo e meio (proposta)', 'por meio de, mediante, através de, por intermédio de, com o auxílio de, a partir de, via.'],
                ['condicao', '❓', 'Condição', 'se, caso, desde que, contanto que, a menos que, a não ser que (pedem subjuntivo: "caso o Estado <b>invista</b>").'],
                ['comparacao', '⚖️', 'Comparação', 'assim como, tal como, da mesma forma que, do mesmo modo, semelhantemente, analogamente, como, mais do que, menos do que.'],
                ['conformidade', '📜', 'Conformidade', 'conforme, segundo, consoante, de acordo com, em consonância com, à luz de, sob a ótica de. Ótimos para apresentar repertório.'],
                ['tempo', '⏳', 'Tempo', 'quando, enquanto, à medida que, desde que (tempo), logo que, assim que, atualmente, hodiernamente, na contemporaneidade, historicamente.'],
                ['explicacao', '💡', 'Explicação e exemplo', 'isto é, ou seja, quer dizer, por exemplo, a exemplo de, como é o caso de, tal como ocorre em, a saber.'],
                ['enfase', '❗', 'Ênfase', 'sobretudo, principalmente, especialmente, inclusive, até mesmo, convém destacar, vale ressaltar, é imperioso notar.']]},
            'blocos': [
                ['O segredo não é a palavra difícil', [
                    'Redações nota máxima costumam usar conectivos variados e no <b>sentido certo</b>, em todos os parágrafos e dentro deles. "Outrossim" e "hodiernamente" não dão ponto extra por serem difíceis: se você não tem segurança, um "além disso" bem usado vale o mesmo. Errar o sentido (um "portanto" onde cabia oposição) tira ponto.']],
                ['Um esqueleto com conectivos', [
                    'Introdução: "<b>De acordo com</b> [repertório]... <b>Entretanto</b>, [problema]... <b>seja</b> por [causa 1], <b>seja</b> por [causa 2]."',
                    'D1: "<b>Em primeira análise</b>, [causa 1]... <b>Isso ocorre porque</b>... <b>Dessa forma</b>, ..."',
                    'D2: "<b>Além disso</b>, [causa 2]... <b>Segundo</b> [repertório]... <b>Por conseguinte</b>, ..."',
                    'Conclusão: "<b>Portanto</b>, [agente] deve [ação], <b>por meio de</b> [meio], <b>a fim de</b> [finalidade]."']],
                ['Como treinar', [
                    'Escolha dois conectivos de cada função e use-os nas próximas três redações até ficarem naturais. Depois, troque por outros dois. Releia o texto procurando conectivos repetidos.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o caminho dos conectivos', 'passos': [
                [2600, '"De acordo com..." apresenta o repertório.', '📜', 'introdução'],
                [2600, '"Em primeira análise" abre o primeiro argumento.', '1️⃣', 'D1'],
                [2800, '"Ademais" abre o segundo argumento.', '➕', 'D2'],
                [2800, '"Portanto... a fim de..." fecha com a proposta.', '🏁', 'conclusão']],
                'fecho': 'variedade e sentido certo'},
            'enem': [
                'Conectivos <b>variados</b>, no <b>sentido certo</b>, entre os parágrafos e dentro deles.',
                '<b>Embora, ainda que, caso</b> pedem verbo no subjuntivo.',
                '<b>A fim de</b> e <b>por meio de</b> ajudam a montar a proposta de intervenção.',
                'Palavra difícil usada errado vale menos que palavra simples usada certo.'],
            'perguntas': [
                ['"Ademais" e "outrossim" indicam:', ['oposição', 'adição', 'conclusão'], 1, 'Valem como "além disso".'],
                ['Qual frase usa o conectivo de forma correta?', ['"Embora existe a lei, o problema continua."', '"Embora exista a lei, o problema continua."', '"Embora a lei, o problema continua."'], 1, '"Embora" pede subjuntivo: "exista".']],
        },
    ],
    'teste': [
        ['A Competência 3 avalia:', ['a seleção e a organização dos argumentos', 'a ortografia', 'a quantidade de linhas'], 0, 'É a qualidade da argumentação.'],
        ['O argumento de causa e consequência:', ['mostra por que o problema existe e o que ele provoca', 'compara dois países', 'cita um especialista'], 0, 'É o tipo mais usado na redação.'],
        ['Para aprofundar um argumento, é útil perguntar:', ['"por quê?" e "e daí?"', '"qual é o título?"', '"quantas linhas faltam?"'], 0, 'Causa e consequência aprofundam a discussão.'],
        ['Informações soltas, que não ajudam a defender a tese:', ['prejudicam a Competência 3', 'aumentam a nota', 'são obrigatórias'], 0, 'Tudo deve servir ao ponto de vista.'],
        ['"Ademais" e "outrossim" têm o mesmo sentido de:', ['além disso', 'no entanto', 'portanto'], 0, 'São conectivos de adição, bons para abrir o segundo desenvolvimento.'],
        ['Para não repetir "o Brasil" no mesmo parágrafo, uma boa retomada é:', ['"o país"', '"o mundo"', '"a cidade"'], 0, 'Uma palavra mais geral (hiperônimo) que se refere ao mesmo lugar.'],
        ['A Competência 4 avalia:', ['os mecanismos linguísticos que ligam as partes do texto', 'a proposta de intervenção', 'o repertório'], 0, 'Conectivos e retomadas.'],
        ['Repetir sempre o mesmo conectivo:', ['prejudica a nota de coesão', 'é recomendado', 'não faz diferença'], 0, 'A variedade é valorizada.'],
        ['"Embora" exige o verbo no:', ['subjuntivo', 'imperativo', 'infinitivo sempre'], 0, '"Embora existam leis..."'],
        ['Usar "esse cenário" para retomar algo já dito é um recurso de:', ['coesão referencial', 'fuga do tema', 'proposta de intervenção'], 0, 'Evita repetir palavras.'],
    ],
}, {
    'id': 'red5', 'numero': 5, 'nome': 'Proposta de intervenção e revisão',
    'sobre': 'Competência 5: os cinco elementos da proposta. E o checklist final antes de passar a limpo.',
    'aulas': [
        {
            'id': 'proposta-intervencao', 'icone': '🛠️',
            'titulo': 'Competência 5: proposta de intervenção',
            'abre': 'A proposta completa tem cinco elementos. Quem coloca os cinco, bem ligados ao problema, pode chegar aos 200 pontos. Toque em cada elemento.',
            'cena': {'tipo': 'partes', 'titulo': 'Os 5 elementos da proposta', 'itens': [
                ['agente', '👤', 'Agente', '<b>Quem</b> vai fazer. Seja específico: em vez de "o governo", diga "o Ministério da Educação", "as prefeituras", "as escolas", "a mídia", "as ONGs".'],
                ['acao', '🛠️', 'Ação', '<b>O que</b> será feito: "criar campanhas", "ampliar o acesso", "capacitar professores".'],
                ['meio', '🔧', 'Modo ou meio', '<b>Como</b> será feito: "por meio de parcerias com...", "mediante verbas do...", "com o uso das redes sociais".'],
                ['finalidade', '🎯', 'Finalidade', '<b>Para quê</b>: "a fim de reduzir...", "para que a população...". Liga a proposta ao problema.'],
                ['detalhamento', '🔬', 'Detalhamento', 'Uma informação a mais sobre qualquer elemento: um exemplo, o público, a frequência. "Campanhas <b>com depoimentos de pessoas surdas</b>".'],
                ['direitos', '🤝', 'Direitos humanos', 'A proposta precisa respeitar os direitos humanos. Propor violência, pena de morte ou exclusão de grupos não é aceito e derruba a nota da Competência 5.']]},
            'blocos': [
                ['Um exemplo completo', [
                    'Tema de 2020 (estigma das doenças mentais): "<b>O Ministério da Saúde</b> (agente) deve <b>promover campanhas de informação sobre saúde mental</b> (ação), <b>por meio das redes sociais e da televisão</b> (meio), <b>com depoimentos de pessoas que fazem tratamento</b> (detalhamento), <b>a fim de reduzir o preconceito</b> (finalidade)."']],
                ['Ligue a proposta ao problema', [
                    'A proposta precisa responder às causas que você discutiu. Se o desenvolvimento falou da falta de informação e da falta de profissionais, as soluções devem tratar de informação e de profissionais. Proposta solta, sem relação com o texto, perde pontos.']],
                ['Uma ou duas propostas?', [
                    'Uma proposta com os cinco elementos já pode chegar à nota máxima. Escrever duas é uma forma de garantir: se faltar um elemento numa, a outra pode completar. O importante é que estejam completas e articuladas ao texto.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: montando a proposta', 'passos': [
                [2600, 'Quem? O agente.', '👤', 'agente'],
                [2600, 'O quê? A ação.', '🛠️', 'ação'],
                [2800, 'Como? O meio, com um detalhe.', '🔧', 'meio'],
                [2800, 'Para quê? A finalidade.', '🎯', 'finalidade']],
                'fecho': 'proposta completa'},
            'enem': [
                'Cinco elementos: <b>agente, ação, meio, finalidade e detalhamento</b>.',
                'Agente <b>específico</b> (Ministério, prefeituras, escolas, mídia), não só "o governo".',
                'A proposta deve atacar as causas discutidas no texto.',
                'Respeite os <b>direitos humanos</b>.'],
            'perguntas': [
                ['Em "Para que o preconceito diminua", qual elemento da proposta aparece?', ['agente', 'finalidade', 'meio'], 1, 'É o "para quê".'],
                ['Qual destes é um agente mais adequado para uma proposta?', ['"alguém"', '"o Ministério da Educação"', '"todo mundo"'], 1, 'Agentes específicos valem mais.']],
        },
        {
            'id': 'revisao-redacao', 'icone': '✅',
            'titulo': 'Revisão final e mitos da redação',
            'abre': 'Antes de passar a limpo, uma revisão de cinco minutos pode salvar dezenas de pontos. E muita "regra" que circula por aí é mito. Responda: mito ou verdade?',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade: redação do ENEM', 'itens': [
                ['O título é obrigatório.', False, 'Mito. O título é <b>opcional</b>. Se usar, ele conta como linha escrita.'],
                ['É preciso escrever as 30 linhas para tirar nota alta.', False, 'Mito. Não há número mínimo para nota alta, só o limite de 30. Mas textos muito curtos costumam ter argumentos rasos.'],
                ['Citar um filósofo garante nota máxima na Competência 2.', False, 'Mito. O repertório precisa ser pertinente e <b>produtivo</b>, ou seja, explicado e ligado ao tema.'],
                ['Perguntas retóricas devem ser evitadas ou respondidas logo depois.', True, 'Verdade. Pergunta sem resposta deixa o argumento no ar. Prefira afirmar.'],
                ['A redação pode ser escrita a lápis na folha definitiva.', False, 'Mito. Na folha definitiva, use <b>caneta esferográfica preta</b> de tubo transparente. O lápis serve para o rascunho.'],
                ['Uma proposta de intervenção completa pode valer 200 pontos sozinha.', True, 'Verdade. A Competência 5 vale até 200 pontos.']]},
            'blocos': [
                ['Gerencie o tempo', [
                    'No dia de Linguagens e Humanas, a redação divide o tempo com 90 questões. Uma divisão comum: cerca de <b>1 hora</b> para a redação (planejar, escrever o rascunho e passar a limpo). Comece pela redação ou deixe um tempo garantido para ela: redação incompleta é a pior perda.']],
                ['Checklist antes de passar a limpo', [
                    '1) Discuti <b>todas</b> as palavras do tema? 2) A tese está clara na introdução? 3) Cada desenvolvimento tem tópico, repertório explicado e fechamento? 4) Os parágrafos começam com conectivos variados? 5) A proposta tem os cinco elementos? 6) Há vírgula entre sujeito e verbo, "onde" sem ser lugar ou frase longa demais?']],
                ['Treino que funciona', [
                    'Escreva <b>uma redação por semana</b> sobre um tema diferente, peça correção (no site, pela comunidade) e reescreva a parte com a nota mais baixa. Reescrever ensina mais do que escrever textos novos sem olhar os erros.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a revisão em quatro passos', 'passos': [
                [2600, 'Releia o tema e confira cada palavra.', '🔎', 'tema'],
                [2600, 'Confira a tese e os dois argumentos.', '🎯', 'argumentos'],
                [2800, 'Confira os conectivos e os cinco elementos da proposta.', '🔗', 'proposta'],
                [2800, 'Cace os erros de português mais comuns.', '✒️', 'norma']],
                'fecho': 'pronto para passar a limpo'},
            'enem': [
                'Título é <b>opcional</b>; o limite é de <b>30 linhas</b>.',
                'Caneta preta na folha definitiva.',
                'Reserve cerca de <b>1 hora</b> para a redação.',
                'Escreva, peça correção e <b>reescreva</b>: é o treino que mais dá resultado.'],
            'perguntas': [
                ['Sobre o título na redação do ENEM, é correto afirmar que ele:', ['é obrigatório', 'é opcional', 'zera a redação'], 1, 'Se usar, ele conta como linha.'],
                ['Qual é o treino mais eficiente para a redação?', ['ler redações nota 1000 e decorar', 'escrever, receber correção e reescrever', 'escrever só no dia da prova'], 1, 'Reescrever fixa o que você errou.']],
        },
    ],
    'teste': [
        ['Os cinco elementos da proposta de intervenção são:', ['agente, ação, meio, finalidade e detalhamento', 'introdução, tese, argumento, conectivo e título', 'causa, consequência, dado, autor e obra'], 0, 'É o que a Competência 5 avalia.'],
        ['Em "por meio de campanhas nas redes sociais", qual elemento aparece?', ['meio', 'agente', 'finalidade'], 0, 'É o "como".'],
        ['Qual agente é mais específico?', ['as secretarias municipais de saúde', 'a sociedade', 'alguém'], 0, 'Agentes específicos valem mais.'],
        ['A proposta de intervenção precisa:', ['respeitar os direitos humanos', 'propor punições violentas', 'tratar de outro tema'], 0, 'Propostas que desrespeitam direitos humanos não são aceitas.'],
        ['A proposta deve ter relação com:', ['as causas discutidas no desenvolvimento', 'assuntos que não foram mencionados', 'o título'], 0, 'Problema e solução precisam conversar.'],
        ['"A fim de garantir o acesso à cultura" é um exemplo de:', ['finalidade', 'agente', 'detalhamento'], 0, 'É o "para quê".'],
        ['O título na redação do ENEM:', ['é opcional', 'é obrigatório', 'vale 200 pontos'], 0, 'Se usado, conta como linha.'],
        ['Na folha definitiva da redação, deve-se usar:', ['caneta esferográfica preta', 'lápis', 'caneta vermelha'], 0, 'O lápis é só para o rascunho.'],
        ['Perguntas retóricas na redação:', ['devem ser evitadas ou respondidas', 'são obrigatórias na introdução', 'valem pontos extras'], 0, 'Afirmar é mais forte que perguntar.'],
        ['Qual é a melhor forma de usar uma correção recebida?', ['reescrever a parte com a nota mais baixa', 'ignorar e escrever outro texto', 'decorar o texto corrigido'], 0, 'A reescrita fixa o aprendizado.'],
    ],
}]

# Sociologia, Módulos 1 (Os clássicos), 2 (Cultura e identidade) e 3 (Trabalho). Ver gerar-aulas.py.
MATERIA = 'Sociologia'
CHAVE = 'sociologia'
ICONE = '👥'

MODULOS = [{
    'id': 'soc1', 'numero': 1, 'nome': 'Os clássicos da Sociologia', 'sobre': 'Durkheim, Weber e Marx: três jeitos de entender a sociedade.',
    'aulas': [
        {
            'id': 'durkheim', 'icone': '🏛️',
            'titulo': 'Durkheim: o fato social',
            'abre': 'Você não inventou a língua que fala, nem as regras de trânsito, nem a moda: elas já existiam antes de você e se impõem a todos. Para Émile Durkheim, isso é o fato social. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Conceitos de Durkheim', 'itens': [
                ['fato-social', '🧩', 'Fato social', 'Maneiras de agir, pensar e sentir que existem fora do indivíduo e se impõem a ele. Ex.: língua, leis, costumes, religião.'],
                ['exterioridade', '↗️', 'Exterioridade', 'O fato social existe <b>antes</b> e <b>fora</b> de cada pessoa: quando você nasce, as regras já estão lá.'],
                ['coercitividade', '⛓️', 'Coercitividade', 'O fato social <b>se impõe</b>: quem o desrespeita sofre sanções, que podem ser leis e multas ou só olhares de reprovação.'],
                ['generalidade', '👥', 'Generalidade', 'É <b>coletivo</b>: vale para o grupo, não é um gosto individual.'],
                ['solidariedade-mecanica', '🔗', 'Solidariedade mecânica', 'Nas sociedades simples, as pessoas se unem pela <b>semelhança</b>: mesmas crenças e mesmos trabalhos.'],
                ['solidariedade-organica', '⚙️', 'Solidariedade orgânica', 'Nas sociedades modernas, as pessoas se unem pela <b>diferença</b> e pela dependência mútua, com a <b>divisão do trabalho</b>, como os órgãos de um corpo.'],
                ['anomia', '🌀', 'Anomia', 'Situação em que as regras sociais enfraquecem e as pessoas ficam sem referência, como em crises econômicas.'],
                ['suicidio', '📊', 'O Suicídio', 'Durkheim mostrou com estatísticas que até um ato que parece individual tem <b>causas sociais</b>, como a integração da pessoa aos grupos.']]},
            'blocos': [
                ['A sociedade como objeto', [
                    'Émile <b>Durkheim</b> (1858–1917), francês, é um dos fundadores da Sociologia como ciência. Para ele, os <b>fatos sociais</b> devem ser estudados "como coisas", com objetividade, como a física estuda a natureza. A sociedade é mais do que a soma dos indivíduos.']],
                ['Três características', [
                    'Todo fato social é <b>exterior</b> (existe fora de nós), <b>coercitivo</b> (se impõe) e <b>geral</b> (vale para o grupo). A <b>educação</b>, por exemplo, é o processo pelo qual a sociedade forma as novas gerações segundo suas regras.']],
                ['O que mantém a sociedade unida', [
                    'Durkheim chamou de <b>solidariedade</b> o laço social. Nas sociedades tradicionais, ela é <b>mecânica</b> (todos parecidos); nas modernas, <b>orgânica</b> (cada um tem uma função diferente e depende dos outros). Quando as regras perdem força, surge a <b>anomia</b>.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o fato social no dia a dia', 'passos': [
                [2600, 'Você nasce, e a língua portuguesa já existe.', '👶', 'exterior'],
                [2600, 'Se falar de um jeito "errado", vai ser corrigido.', '⛓️', 'coercitivo'],
                [2800, 'Todos ao seu redor seguem as mesmas regras.', '👥', 'geral'],
                [2800, 'A língua é um fato social.', '🧩', 'fato social']],
                'fecho': 'exterior, coercitivo e geral'},
            'enem': [
                'Fato social: <b>exterior, coercitivo e geral</b>.',
                'Solidariedade <b>mecânica</b> (semelhança) × <b>orgânica</b> (divisão do trabalho).',
                '<b>Anomia</b>: enfraquecimento das normas sociais.',
                'Durkheim estuda a sociedade "como coisa", com <b>objetividade</b>.'],
            'perguntas': [
                ['Para Durkheim, uma característica do fato social é a coercitividade, que significa:', ['que ele se impõe aos indivíduos, mesmo contra sua vontade', 'que depende só da vontade de cada um', 'que existe apenas na mente de uma pessoa'], 0, 'Quem desrespeita um fato social sofre algum tipo de sanção.'],
                ['A solidariedade orgânica, típica das sociedades modernas, se baseia:', ['na divisão do trabalho e na dependência mútua entre funções diferentes', 'na semelhança total entre as pessoas', 'na ausência de regras'], 0, 'Como os órgãos de um corpo, cada um faz uma parte e todos dependem uns dos outros.']],
        },
        {
            'id': 'weber', 'icone': '🧭',
            'titulo': 'Weber: ação social e dominação',
            'abre': 'Por que as pessoas fazem o que fazem? Max Weber queria entender o sentido que os indivíduos dão às suas ações. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Conceitos de Weber', 'itens': [
                ['acao-social', '🎯', 'Ação social', 'Toda ação que leva em conta o comportamento dos outros e tem um <b>sentido</b> para quem age. A Sociologia deve <b>compreender</b> esse sentido.'],
                ['racional-fins', '🧮', 'Ação racional com relação a fins', 'Calcula meios para atingir um objetivo. Ex.: estudar para passar no ENEM.'],
                ['racional-valores', '💎', 'Ação racional com relação a valores', 'Guiada por convicções, independentemente do resultado. Ex.: não colar na prova por honestidade.'],
                ['afetiva', '❤️', 'Ação afetiva', 'Movida por emoções: abraçar alguém, gritar de raiva.'],
                ['tradicional', '🕯️', 'Ação tradicional', 'Feita por costume, "porque sempre foi assim". Ex.: rituais de família.'],
                ['dominacao', '👑', 'Três tipos de dominação', 'Dominação é a probabilidade de uma ordem ser obedecida. Pode ser <b>tradicional</b> (rei, patriarca), <b>carismática</b> (líder admirado) ou <b>racional-legal</b> (leis e cargos, como na burocracia).'],
                ['etica-protestante', '⛪', 'A ética protestante', 'Em A Ética Protestante e o Espírito do Capitalismo, Weber mostra como valores calvinistas, como trabalho e poupança, favoreceram o capitalismo.'],
                ['desencantamento', '🔬', 'Desencantamento do mundo', 'Na modernidade, as explicações mágicas e religiosas perdem espaço para a ciência e a racionalização.']]},
            'blocos': [
                ['Compreender o sentido', [
                    'Max <b>Weber</b> (1864–1920), alemão, propôs uma <b>sociologia compreensiva</b>: em vez de olhar só para as estruturas, o sociólogo deve entender o <b>sentido</b> que as pessoas dão às suas ações. Para isso, criou os <b>tipos ideais</b>, modelos que ajudam a comparar casos reais.']],
                ['Por que obedecemos', [
                    'Weber analisou a <b>dominação legítima</b>: obedecemos porque achamos aquela autoridade válida. Ela pode vir da <b>tradição</b>, do <b>carisma</b> de um líder ou de <b>regras legais</b> impessoais. O Estado moderno é baseado na dominação racional-legal e na <b>burocracia</b>.']],
                ['Religião e capitalismo', [
                    'Weber mostrou que as ideias também mudam a economia: a <b>ética protestante</b> valorizava o trabalho disciplinado e a poupança, o que ajudou o capitalismo a se desenvolver. Com a modernidade, o mundo passa por uma <b>racionalização</b> crescente e um "desencantamento".']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: os três tipos de dominação', 'passos': [
                [2600, 'Tradicional: obedece-se ao rei porque sempre foi assim.', '👑', 'tradicional'],
                [2600, 'Carismática: segue-se o líder por suas qualidades extraordinárias.', '✨', 'carismática'],
                [2800, 'Racional-legal: obedece-se às leis e aos cargos, não à pessoa.', '📜', 'racional-legal'],
                [2800, 'O Estado moderno se baseia na dominação racional-legal.', '🏛️', 'burocracia']],
                'fecho': 'tipos de dominação legítima'},
            'enem': [
                'Weber = <b>sociologia compreensiva</b> e <b>ação social</b> com sentido.',
                'Quatro tipos de ação: <b>racional (fins)</b>, <b>racional (valores)</b>, <b>afetiva</b> e <b>tradicional</b>.',
                'Dominação <b>tradicional</b>, <b>carismática</b> e <b>racional-legal</b>.',
                '<b>Ética protestante</b> e espírito do capitalismo.'],
            'perguntas': [
                ['Para Weber, a dominação racional-legal se baseia:', ['em leis e regras impessoais, como na burocracia do Estado moderno', 'nas qualidades extraordinárias de um líder', 'nos costumes passados de geração em geração'], 0, 'Obedece-se ao cargo e à lei, não à pessoa.'],
                ['Um estudante que estuda todos os dias para passar no vestibular pratica, segundo Weber, uma ação:', ['racional com relação a fins', 'tradicional', 'afetiva'], 0, 'Ele escolhe meios (estudar) para atingir um objetivo (passar).']],
        },
        {
            'id': 'marx-sociologia', 'icone': '⚒️',
            'titulo': 'Marx e as classes sociais',
            'abre': 'Para Karl Marx, a sociedade capitalista se divide entre quem é dono dos meios de produção e quem só tem a força de trabalho para vender. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Para Marx, a burguesia é a classe dona dos meios de produção, como fábricas, máquinas e terras.', True, 'Verdade. O proletariado, sem esses meios, vende sua força de trabalho em troca de salário.'],
                ['Marx dizia que as classes sociais vivem em total harmonia no capitalismo.', False, 'Mito. Para ele, os interesses são opostos, e há luta de classes.'],
                ['Na visão de Marx, a economia (infraestrutura) influencia a política, o direito e as ideias (superestrutura).', True, 'Verdade. É o materialismo histórico.'],
                ['O conceito de "exército industrial de reserva" se refere aos desempregados, que pressionam os salários para baixo.', True, 'Verdade. Com muita gente procurando emprego, os patrões podem pagar menos.'],
                ['Marx via a sociedade como um organismo em equilíbrio, como Durkheim.', False, 'Mito. Durkheim enfatizava a coesão; Marx, o conflito e a transformação.'],
                ['Para Marx, a consciência de classe é quando os trabalhadores percebem seus interesses comuns e se organizam.', True, 'Verdade. A passagem de "classe em si" para "classe para si".']]},
            'blocos': [
                ['A sociedade dividida em classes', [
                    'Para <b>Marx</b>, o que define as classes é a posição na <b>produção</b>: a <b>burguesia</b> é dona dos meios de produção; o <b>proletariado</b> vende a força de trabalho. Essa relação é de <b>exploração</b>, pois o trabalhador produz mais valor do que recebe (mais-valia).']],
                ['Infraestrutura e superestrutura', [
                    'A base econômica (<b>infraestrutura</b>) influencia o Estado, as leis, a religião, a escola e a mídia (<b>superestrutura</b>). Por isso, as ideias dominantes de uma época tendem a ser as da classe dominante: é a <b>ideologia</b>.']],
                ['Três clássicos, três olhares', [
                    'Durkheim olha para a <b>coesão</b> e os fatos sociais; Weber, para o <b>sentido</b> das ações; Marx, para o <b>conflito</b> entre classes. O ENEM costuma pedir para identificar qual autor está por trás de um texto.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: três olhares sobre uma greve', 'passos': [
                [2600, 'Operários entram em greve numa fábrica.', '✊', 'greve'],
                [2600, 'Durkheim: a coesão social está ameaçada (anomia).', '🏛️', 'Durkheim'],
                [2800, 'Weber: qual o sentido que cada um dá à sua ação?', '🧭', 'Weber'],
                [2800, 'Marx: é a luta de classes entre patrões e trabalhadores.', '⚒️', 'Marx']],
                'fecho': 'coesão, sentido e conflito'},
            'enem': [
                'Marx: <b>burguesia × proletariado</b>, luta de classes.',
                '<b>Infraestrutura</b> (economia) × <b>superestrutura</b> (Estado, leis, ideias).',
                '<b>Exército industrial de reserva</b>: desempregados que barateiam os salários.',
                'Compare os três clássicos: <b>coesão</b> (Durkheim), <b>sentido</b> (Weber), <b>conflito</b> (Marx).'],
            'perguntas': [
                ['Para Marx, a principal divisão da sociedade capitalista é entre:', ['burguesia, dona dos meios de produção, e proletariado, que vende sua força de trabalho', 'jovens e idosos', 'moradores do campo e da cidade'], 0, 'A posição em relação aos meios de produção define as classes.'],
                ['O "exército industrial de reserva", em Marx, é formado:', ['pelos desempregados, que pressionam os salários para baixo', 'pelos soldados das fábricas', 'pelos donos das indústrias'], 0, 'A existência de muita gente sem emprego enfraquece o poder de negociação dos trabalhadores.']],
        },
    ],
    'teste': [
        ['Segundo Durkheim, os fatos sociais devem ser estudados:', ['como coisas, com objetividade', 'apenas pela intuição pessoal', 'como fenômenos sobrenaturais'], 0, 'Para Durkheim, a Sociologia deve ser uma ciência objetiva.'],
        ['A anomia, para Durkheim, é:', ['a situação de enfraquecimento das normas sociais', 'o excesso de leis', 'um tipo de solidariedade'], 0, 'Sem referências claras, os indivíduos ficam desorientados.'],
        ['Em O Suicídio, Durkheim mostrou que:', ['mesmo atos que parecem individuais têm causas sociais', 'o suicídio é sempre uma doença genética', 'a sociedade não influencia o indivíduo'], 0, 'As taxas variam conforme a integração social dos grupos.'],
        ['A sociologia de Weber é chamada de compreensiva porque busca:', ['compreender o sentido que os indivíduos dão às suas ações', 'medir apenas números', 'prever o fim do capitalismo'], 0, 'A ação social tem significado para quem age.'],
        ['A obediência a um líder pela admiração por suas qualidades extraordinárias é, para Weber, um exemplo de dominação:', ['carismática', 'tradicional', 'racional-legal'], 0, 'O carisma é a base desse tipo de autoridade.'],
        ['Na obra A Ética Protestante e o Espírito do Capitalismo, Weber argumenta que:', ['valores religiosos calvinistas favoreceram o desenvolvimento do capitalismo', 'a religião impede qualquer economia', 'o capitalismo surgiu na Idade Média'], 0, 'Trabalho disciplinado e poupança eram valorizados pela ética protestante.'],
        ['O "desencantamento do mundo", segundo Weber, é:', ['a perda de espaço das explicações mágicas e religiosas para a racionalização', 'o aumento da magia nas cidades', 'o fim da ciência'], 0, 'A modernidade é marcada pela racionalização.'],
        ['Para Marx, a superestrutura de uma sociedade inclui:', ['o Estado, as leis, a religião e as ideias', 'apenas as fábricas', 'apenas os salários'], 0, 'A superestrutura é influenciada pela base econômica.'],
        ['A consciência de classe, em Marx, ocorre quando:', ['os trabalhadores percebem seus interesses comuns e se organizam', 'a burguesia perde suas fábricas', 'não existem mais classes'], 0, 'É a passagem da "classe em si" para a "classe para si".'],
        ['Entre os clássicos, o autor que enfatiza o conflito como motor da história é:', ['Marx', 'Durkheim', 'nenhum deles'], 0, 'Para Marx, a luta de classes move a história.'],
    ],
}, {
    'id': 'soc2', 'numero': 2, 'nome': 'Cultura e identidade', 'sobre': 'Cultura, etnocentrismo, identidade, diversidade e as instituições que nos formam.',
    'aulas': [
        {
            'id': 'cultura-etnocentrismo', 'icone': '🎭',
            'titulo': 'Cultura, etnocentrismo e relativismo',
            'abre': 'Comer com as mãos é falta de educação? Depende de onde você está. Diga se cada frase é mito ou verdade e descubra como as Ciências Sociais olham para as diferenças culturais.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Para a Antropologia, cultura é tudo o que o ser humano aprende e cria em sociedade: língua, crenças, costumes, técnicas.', True, 'Verdade. Não é só arte "erudita": todo grupo humano tem cultura.'],
                ['Existem povos sem cultura.', False, 'Mito. Todo grupo humano produz cultura. A ideia de "povos sem cultura" é etnocêntrica.'],
                ['Etnocentrismo é julgar outras culturas a partir dos valores da própria, como se ela fosse superior.', True, 'Verdade. Chamar outros povos de "atrasados" ou "selvagens" é um exemplo.'],
                ['O relativismo cultural propõe entender cada cultura a partir de sua própria lógica.', True, 'Verdade. É uma atitude de respeito e compreensão, que ajuda a evitar preconceitos.'],
                ['Relativismo cultural significa aceitar qualquer violação de direitos humanos em nome da cultura.', False, 'Mito. O debate existe, mas compreender uma cultura não é o mesmo que aceitar violências; os direitos humanos são uma referência importante.'],
                ['A cultura é transmitida pela biologia, nos genes.', False, 'Mito. A cultura é aprendida e transmitida socialmente, não herdada geneticamente.']]},
            'blocos': [
                ['O que é cultura', [
                    'Para a <b>Antropologia</b>, cultura é o conjunto de saberes, crenças, valores, costumes, técnicas e símbolos que um grupo cria e transmite. Ela é <b>aprendida</b>, não biológica, e é <b>dinâmica</b>: muda com o tempo e com o contato entre povos.']],
                ['Etnocentrismo', [
                    'O <b>etnocentrismo</b> é ver o mundo a partir da própria cultura, tomando-a como padrão e julgando as outras como inferiores. Na história, ele justificou a colonização, a escravidão e o extermínio de povos indígenas, chamados de "selvagens".']],
                ['Relativismo e diversidade', [
                    'O <b>relativismo cultural</b> propõe compreender cada cultura em seu próprio contexto. Antropólogos como Franz Boas e Claude Lévi-Strauss criticaram a ideia de que as culturas evoluem numa escala, com a europeia no topo. Valorizar a <b>diversidade</b> é parte da cidadania, inclusive na escola, com o ensino de história e cultura afro-brasileira e indígena.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: etnocentrismo e relativismo', 'passos': [
                [2600, 'Um viajante vê um povo comendo com as mãos.', '🍽️', 'diferença'],
                [2600, 'Etnocentrismo: "que falta de educação, que atraso!"', '👎', 'julgamento'],
                [2800, 'Relativismo: por que esse costume faz sentido para eles?', '🤔', 'compreensão'],
                [2800, 'A diferença deixa de ser vista como inferioridade.', '🤝', 'respeito']],
                'fecho': 'compreender antes de julgar'},
            'enem': [
                '<b>Etnocentrismo</b>: julgar o outro pela própria cultura.',
                '<b>Relativismo cultural</b>: entender cada cultura em seu contexto.',
                'Cultura é <b>aprendida</b> e <b>dinâmica</b>, não genética.',
                'O ENEM traz relatos de viajantes e pede para identificar o etnocentrismo.'],
            'perguntas': [
                ['Chamar os povos indígenas de "selvagens" e "atrasados" é um exemplo de:', ['etnocentrismo', 'relativismo cultural', 'diversidade cultural'], 0, 'É julgar outra cultura usando a própria como padrão de superioridade.'],
                ['Para a Antropologia, a cultura é:', ['aprendida e transmitida socialmente', 'herdada pelos genes', 'exclusiva dos povos europeus'], 0, 'Todo grupo humano cria e transmite cultura.']],
        },
        {
            'id': 'identidade-diversidade', 'icone': '🌈',
            'titulo': 'Identidade e diversidade',
            'abre': 'Quem é você? Brasileiro, jovem, nordestino, evangélico, gamer... A identidade é construída e combina várias pertenças. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Identidades', 'itens': [
                ['identidade', '🪪', 'Identidade', 'O modo como nos reconhecemos e somos reconhecidos pelos outros. Não é fixa: é <b>construída</b> nas relações sociais.'],
                ['multiplas', '🧩', 'Identidades múltiplas', 'Cada pessoa tem várias identidades ao mesmo tempo: de gênero, de raça, de religião, de região, de geração.'],
                ['nacional', '🇧🇷', 'Identidade nacional', 'A ideia de "ser brasileiro" foi construída com símbolos (hino, bandeira, futebol, samba), muitas vezes escondendo conflitos e desigualdades.'],
                ['diversidade', '🌈', 'Diversidade', 'A presença de diferentes grupos, culturas e modos de vida. O Brasil tem grande diversidade étnica, religiosa e regional.'],
                ['minorias', '🙋', 'Minorias', 'Não é questão de número, mas de <b>poder</b>: grupos com menos acesso a direitos e representação, como negros, indígenas, mulheres e pessoas LGBTQIA+.'],
                ['estigma', '🏷️', 'Estigma', 'Para o sociólogo Erving Goffman, é uma marca que desqualifica a pessoa aos olhos dos outros e gera discriminação.'],
                ['intolerancia', '🚫', 'Intolerância religiosa', 'Ataques a religiões, principalmente às de matriz africana, como o candomblé e a umbanda, são um problema frequente no Brasil.']]},
            'blocos': [
                ['Identidade é construção', [
                    'Ninguém nasce com uma identidade pronta. Ela se forma na <b>família</b>, na escola, na religião, na mídia e nos grupos de amigos, e muda ao longo da vida. Na modernidade, as identidades ficaram mais <b>fluidas</b> e múltiplas.']],
                ['Diferença e desigualdade', [
                    'A diversidade é uma riqueza, mas nem toda diferença é tratada igual. Algumas identidades são <b>estigmatizadas</b> e sofrem preconceito e discriminação. Por isso se fala em <b>minorias</b> no sentido político: grupos com menos poder, mesmo quando são numerosos, como os negros no Brasil.']],
                ['Direito à diferença', [
                    'A Constituição de 1988 garante a <b>liberdade religiosa</b> e criminaliza o racismo. Leis como a que torna obrigatório o ensino de história e cultura <b>afro-brasileira e indígena</b> nas escolas buscam valorizar a diversidade e combater preconceitos.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: uma pessoa, várias identidades', 'passos': [
                [2600, 'Ana é brasileira.', '🇧🇷', 'nacional'],
                [2600, 'É também nordestina, negra e mulher.', '🧩', 'várias'],
                [2800, 'É jovem, estudante e gosta de rap.', '🎤', 'escolhas'],
                [2800, 'Sua identidade combina tudo isso e muda com o tempo.', '🌈', 'construção']],
                'fecho': 'identidades múltiplas'},
            'enem': [
                'Identidade é <b>construída</b> socialmente, não natural.',
                '<b>Minoria</b> é questão de <b>poder</b>, não de número.',
                '<b>Estigma</b> (Goffman) gera discriminação.',
                '<b>Intolerância religiosa</b> contra religiões de matriz africana é tema recorrente.'],
            'perguntas': [
                ['Nas Ciências Sociais, o termo "minoria" se refere principalmente:', ['a grupos com menos poder e acesso a direitos, independentemente do número', 'apenas aos grupos com poucas pessoas', 'aos grupos mais ricos'], 0, 'Negros, por exemplo, são maioria numérica no Brasil, mas sofrem discriminação.'],
                ['A identidade, para a Sociologia, é:', ['construída nas relações sociais e pode mudar', 'definida apenas pela biologia', 'igual para todas as pessoas'], 0, 'Ela se forma na família, na escola, na mídia e nos grupos.']],
        },
        {
            'id': 'socializacao-instituicoes', 'icone': '🏫',
            'titulo': 'Socialização e instituições',
            'abre': 'Ninguém nasce sabendo as regras da vida em sociedade: aprendemos com a família, a escola, a religião e a mídia. Toque em cada instituição.',
            'cena': {'tipo': 'partes', 'titulo': 'Onde aprendemos a viver em sociedade', 'itens': [
                ['socializacao', '👶', 'Socialização', 'O processo pelo qual aprendemos normas, valores e comportamentos do grupo. Dura a vida toda.'],
                ['primaria', '🏠', 'Socialização primária', 'A primeira, na infância, principalmente na <b>família</b>: língua, hábitos, afetos, primeiras regras.'],
                ['secundaria', '🏫', 'Socialização secundária', 'Acontece depois, na <b>escola</b>, no trabalho, na religião, nos grupos de amigos e na mídia.'],
                ['familia', '👨‍👩‍👧', 'Família', 'A instituição social mais básica. Existem muitos arranjos familiares, que mudaram muito nas últimas décadas.'],
                ['escola', '📚', 'Escola', 'Transmite conhecimentos e também regras, valores e disciplina. Pierre Bourdieu mostrou que ela pode <b>reproduzir desigualdades</b>, valorizando o "capital cultural" das classes altas.'],
                ['religiao', '⛪', 'Religião', 'Oferece valores, rituais e comunidade. No Brasil, cresce a diversidade religiosa, com aumento dos evangélicos.'],
                ['midia', '📱', 'Mídia e redes', 'Hoje, as redes sociais são uma força enorme de socialização, influenciando gostos, opiniões e comportamentos.'],
                ['controle', '👮', 'Controle social', 'Mecanismos que fazem as pessoas seguirem as normas: <b>formais</b> (leis, polícia) e <b>informais</b> (opinião dos outros, fofoca, elogios).']]},
            'blocos': [
                ['Tornar-se membro da sociedade', [
                    'A <b>socialização</b> transforma o bebê num membro da sociedade. Na <b>primária</b>, a família ensina o básico; na <b>secundária</b>, outras instituições ampliam o aprendizado. Por isso, pessoas criadas em culturas diferentes pensam e agem de formas diferentes.']],
                ['As instituições', [
                    '<b>Instituições sociais</b> são estruturas duradouras que organizam a vida em sociedade: família, escola, Estado, religião, mercado. Elas ensinam regras e exercem <b>controle social</b>, com sanções formais (leis) e informais (reprovação).']],
                ['Escola e desigualdade', [
                    'O sociólogo francês <b>Pierre Bourdieu</b> mostrou que a escola, que parece neutra, valoriza o vocabulário, os gostos e os hábitos das classes altas, o chamado <b>capital cultural</b>. Assim, filhos de famílias ricas e escolarizadas saem na frente, e a escola pode <b>reproduzir</b> as desigualdades.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: socialização ao longo da vida', 'passos': [
                [2600, 'Na família, a criança aprende a falar e as primeiras regras.', '🏠', 'primária'],
                [2600, 'Na escola, aprende conteúdos, horários e convivência.', '🏫', 'escola'],
                [2800, 'Nos grupos e nas redes, aprende gostos e opiniões.', '📱', 'redes'],
                [2800, 'No trabalho, aprende novas normas: a socialização não para.', '💼', 'secundária']],
                'fecho': 'socialização primária e secundária'},
            'enem': [
                'Socialização <b>primária</b> (família) × <b>secundária</b> (escola, trabalho, mídia).',
                'Controle social <b>formal</b> (leis) × <b>informal</b> (opinião dos outros).',
                'Bourdieu: <b>capital cultural</b> e reprodução das desigualdades pela escola.',
                'As <b>redes sociais</b> como agente de socialização atual.'],
            'perguntas': [
                ['A socialização primária acontece principalmente:', ['na família, durante a infância', 'no trabalho, na vida adulta', 'apenas na universidade'], 0, 'É a primeira etapa, em que aprendemos a língua e as regras básicas.'],
                ['Para Bourdieu, a escola pode reproduzir desigualdades porque:', ['valoriza o capital cultural das classes mais favorecidas', 'trata todos os alunos de forma totalmente igual em tudo', 'não ensina nenhum conteúdo'], 0, 'Os hábitos e o vocabulário das classes altas são vistos como "naturais" pela escola.']],
        },
    ],
    'teste': [
        ['Para a Antropologia, todo grupo humano:', ['produz cultura', 'é sem cultura até ter contato com a Europa', 'tem a mesma cultura'], 0, 'A cultura é característica de todos os grupos humanos.'],
        ['O etnocentrismo foi usado historicamente para justificar:', ['a colonização e a dominação de outros povos', 'o respeito à diversidade', 'o fim do preconceito'], 0, 'Considerar outros povos inferiores serviu para justificar sua exploração.'],
        ['O relativismo cultural defende:', ['compreender cada cultura a partir de sua própria lógica', 'que a cultura europeia é superior', 'que as culturas não mudam'], 0, 'É uma atitude de compreensão das diferenças.'],
        ['A ideia de que a identidade é construída significa que:', ['ela se forma nas relações sociais e pode mudar ao longo da vida', 'ela está definida no nascimento para sempre', 'ela não existe'], 0, 'Família, escola, mídia e grupos participam dessa construção.'],
        ['O conceito de estigma, de Erving Goffman, refere-se a:', ['uma marca que desqualifica a pessoa socialmente e gera discriminação', 'um tipo de socialização primária', 'uma lei trabalhista'], 0, 'O estigma reduz a pessoa a uma característica desvalorizada.'],
        ['A obrigatoriedade do ensino de história e cultura afro-brasileira e indígena nas escolas busca:', ['valorizar a diversidade e combater preconceitos', 'substituir o ensino de matemática', 'proibir outras religiões'], 0, 'É uma política de reconhecimento da diversidade cultural.'],
        ['Um exemplo de controle social informal é:', ['a reprovação dos colegas diante de um comportamento', 'uma multa de trânsito', 'uma sentença judicial'], 0, 'O controle informal acontece por olhares, comentários e pressão do grupo.'],
        ['As instituições sociais são:', ['estruturas duradouras que organizam a vida social, como família, escola e Estado', 'apenas prédios públicos', 'grupos de amigos temporários'], 0, 'Elas transmitem normas e exercem controle social.'],
        ['O capital cultural, segundo Bourdieu, inclui:', ['conhecimentos, gostos e hábitos valorizados socialmente, como os das classes altas', 'apenas dinheiro guardado no banco', 'a força física'], 0, 'Esse capital é transmitido pela família e valorizado pela escola.'],
        ['A socialização secundária ocorre:', ['em instituições como escola, trabalho e religião, depois da família', 'apenas antes do nascimento', 'somente na família'], 0, 'Ela amplia o aprendizado iniciado na socialização primária.'],
    ],
}, {
    'id': 'soc3', 'numero': 3, 'nome': 'Trabalho e sociedade', 'sobre': 'Do fordismo à uberização: como o trabalho mudou e o que isso causa.',
    'aulas': [
        {
            'id': 'trabalho-sociedade', 'icone': '🏭',
            'titulo': 'Taylorismo, fordismo e toyotismo',
            'abre': 'Como as fábricas organizaram o trabalho no século XX? Do cronômetro à linha de montagem e à produção "enxuta". Arraste a linha do tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'Como o trabalho foi organizado', 'itens': [
                ['1900s', 'Taylorismo', '⏱️', 'Frederick Taylor estuda cada movimento do operário com <b>cronômetro</b> para eliminar desperdícios. Separa quem <b>planeja</b> (gerência) de quem <b>executa</b> (operário).'],
                ['1913', 'Fordismo', '🚗', 'Henry Ford cria a <b>linha de montagem</b>: o carro passa pela esteira e cada operário faz uma tarefa repetitiva. Produção em <b>massa</b>, padronizada, e salários maiores para consumir.'],
                ['1936', 'Tempos Modernos', '🎬', 'No filme Tempos Modernos, Chaplin satiriza o trabalho repetitivo e alienante da linha de montagem.'],
                ['1950s–1970s', 'Toyotismo', '🔄', 'No Japão, a Toyota cria a produção <b>enxuta</b>: fabricar sob demanda (<b>just in time</b>), estoque mínimo e trabalhador <b>multifuncional</b>, que faz várias tarefas.'],
                ['1980s', 'Acumulação flexível', '🌐', 'Com a crise do fordismo e a globalização, as empresas buscam flexibilidade: terceirização, contratos temporários e produção espalhada pelo mundo.'],
                ['hoje', 'Plataformas digitais', '📱', 'Aplicativos organizam o trabalho por algoritmos: é a chamada <b>uberização</b>, tema da próxima aula.']]},
            'blocos': [
                ['Taylorismo: a ciência do controle', [
                    'O <b>taylorismo</b> buscou a máxima produtividade com estudo de tempos e movimentos. O trabalho foi fragmentado e o operário perdeu o controle sobre como trabalhar: quem pensa é a gerência.']],
                ['Fordismo: produção e consumo em massa', [
                    'Ford juntou o taylorismo à <b>esteira</b>. Os carros ficaram baratos, e os operários, com salários um pouco maiores, viraram consumidores. O preço foi o trabalho <b>repetitivo e alienante</b>. O fordismo marcou o século XX, junto com o Estado de bem-estar social na Europa.']],
                ['Toyotismo e flexibilidade', [
                    'O <b>toyotismo</b> produz só o que foi vendido (<b>just in time</b>), com estoques baixos, controle de qualidade e trabalhadores que fazem várias funções e trabalham em equipe. Junto com a globalização, trouxe mais flexibilidade, mas também <b>terceirização</b> e insegurança no emprego.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: na linha de montagem', 'passos': [
                [2600, 'O carro passa pela esteira.', '🚗', 'esteira'],
                [2600, 'Cada operário faz sempre o mesmo movimento.', '🔧', 'repetição'],
                [2800, 'A produção cresce e o preço cai.', '📈', 'massa'],
                [2800, 'Mas o trabalho fica monótono e alienante.', '😶', 'alienação']],
                'fecho': 'fordismo'},
            'enem': [
                '<b>Taylorismo</b>: cronômetro, separação entre planejar e executar.',
                '<b>Fordismo</b>: linha de montagem, produção e consumo em <b>massa</b>.',
                '<b>Toyotismo</b>: just in time, estoque mínimo, trabalhador <b>multifuncional</b>.',
                'O filme <b>Tempos Modernos</b> aparece muito em questões.'],
            'perguntas': [
                ['O sistema just in time, que produz de acordo com a demanda e mantém estoques mínimos, é característico do:', ['toyotismo', 'fordismo', 'taylorismo'], 0, 'A Toyota desenvolveu a produção enxuta e flexível.'],
                ['A linha de montagem com produção em massa e padronizada é a marca do:', ['fordismo', 'toyotismo', 'artesanato'], 0, 'Henry Ford criou a esteira em 1913.']],
        },
        {
            'id': 'precarizacao', 'icone': '🛵',
            'titulo': 'Uberização e precarização do trabalho',
            'abre': 'Entregadores de aplicativo, motoristas, trabalhadores sem carteira: o mundo do trabalho mudou muito no século XXI. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Uberização é a organização do trabalho por plataformas digitais, com trabalhadores sem vínculo empregatício formal.', True, 'Verdade. O aplicativo define preço, distribui as tarefas e avalia o trabalhador.'],
                ['O trabalhador de aplicativo tem os mesmos direitos de quem tem carteira assinada.', False, 'Mito. Em geral, não tem férias, 13º, FGTS nem limite de jornada, e arca com os custos do veículo.'],
                ['A informalidade atinge uma parcela grande dos trabalhadores brasileiros.', True, 'Verdade. Cerca de 40% dos ocupados trabalham sem carteira ou sem CNPJ, segundo o IBGE.'],
                ['Precarização significa trabalho com mais segurança e mais direitos.', False, 'Mito. É o contrário: trabalho instável, mal pago, sem proteção.'],
                ['O discurso do "empreendedor de si mesmo" pode esconder a falta de direitos.', True, 'Verdade. Muitos sociólogos criticam a ideia de que todos seriam "patrões de si" quando dependem totalmente de uma plataforma.'],
                ['A Reforma Trabalhista de 2017 permitiu, entre outras coisas, o trabalho intermitente.', True, 'Verdade. É um contrato em que o trabalhador é chamado só quando há demanda e recebe pelas horas trabalhadas.']]},
            'blocos': [
                ['O que mudou', [
                    'Desde os anos 1990, cresceram a <b>terceirização</b>, os contratos temporários e a <b>informalidade</b>. Com as plataformas digitais, surgiu a <b>uberização</b>: o trabalhador usa o próprio carro, moto ou bicicleta, não tem vínculo formal e é controlado por um algoritmo, que define preços, metas e até punições.']],
                ['Precarização', [
                    'O sociólogo <b>Ricardo Antunes</b> chama esse processo de <b>precarização</b>: jornadas longas, renda instável, falta de direitos (férias, aposentadoria, seguro em caso de acidente) e pouca organização coletiva. A palavra "<b>precariado</b>" descreve esse novo grupo de trabalhadores inseguros.']],
                ['Flexibilidade ou exploração?', [
                    'Para os defensores, os aplicativos dão <b>flexibilidade</b> e renda rápida. Para os críticos, transferem os riscos para o trabalhador. Em vários países, há debates e leis para garantir direitos mínimos aos trabalhadores de plataformas. As greves de entregadores ("breque dos apps", 2020) mostram que a organização coletiva também se reinventa.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: um dia de entregador', 'passos': [
                [2600, 'O entregador liga o aplicativo e espera um pedido.', '📱', 'conectar'],
                [2600, 'O algoritmo define a rota, o preço e o prazo.', '🤖', 'algoritmo'],
                [2800, 'Ele paga a gasolina e a manutenção da moto.', '⛽', 'custos'],
                [2800, 'Sem férias, 13º ou seguro: tudo depende de rodar mais.', '🛵', 'precarização']],
                'fecho': 'uberização do trabalho'},
            'enem': [
                '<b>Uberização</b>: trabalho por plataformas, sem vínculo formal, controlado por algoritmo.',
                '<b>Precarização</b>: instabilidade, renda baixa e falta de direitos.',
                'Crítica ao discurso do <b>"empreendedor de si mesmo"</b>.',
                '<b>Informalidade</b> alta no Brasil.'],
            'perguntas': [
                ['A uberização do trabalho caracteriza-se por:', ['trabalho mediado por plataformas digitais, sem vínculo empregatício formal', 'emprego com carteira assinada e todos os direitos', 'trabalho apenas em fábricas'], 0, 'O aplicativo organiza o trabalho, mas o trabalhador não é considerado empregado.'],
                ['A precarização do trabalho se refere:', ['a vínculos instáveis, renda incerta e perda de direitos', 'ao aumento dos direitos trabalhistas', 'ao fim do desemprego'], 0, 'É o processo de piora das condições e da proteção do trabalho.']],
            'nota': 'O índice de informalidade (cerca de 40%) é aproximado e varia conforme a pesquisa do IBGE (PNAD Contínua).',
        },
        {
            'id': 'trabalho-brasil', 'icone': '⛓️',
            'titulo': 'Trabalho no Brasil: escravo, infantil e desigual',
            'abre': 'A escravidão acabou em 1888, mas o trabalho análogo à escravidão ainda existe. E as desigualdades no trabalho têm cor e gênero. Toque em cada tema.',
            'cena': {'tipo': 'partes', 'titulo': 'Problemas do trabalho no Brasil', 'itens': [
                ['analogo', '⛓️', 'Trabalho análogo à escravidão', 'Definido pelo Código Penal: trabalho forçado, <b>jornada exaustiva</b>, condições degradantes ou <b>servidão por dívida</b>. Fiscais resgatam milhares de pessoas por ano, no campo e nas cidades.'],
                ['divida', '💸', 'Servidão por dívida', 'O trabalhador chega devendo a viagem e depois compra comida e ferramentas do patrão a preços altos. A dívida nunca acaba, e ele não pode ir embora.'],
                ['lista-suja', '📋', 'Lista suja', 'Cadastro do governo com empregadores flagrados com trabalho escravo. Serve para pressionar empresas e bancos.'],
                ['infantil', '🧒', 'Trabalho infantil', 'Proibido para menores de 16 anos, salvo como aprendiz a partir de 14. Ainda atinge centenas de milhares de crianças, principalmente em atividades domésticas e na agricultura.'],
                ['genero', '♀️', 'Desigualdade de gênero', 'As mulheres ganham, em média, menos que os homens, mesmo com mais escolaridade, e fazem a maior parte do <b>trabalho doméstico não pago</b> (dupla jornada).'],
                ['raca', '✊🏿', 'Desigualdade racial', 'Pessoas negras ganham, em média, bem menos que brancas e estão mais presentes na informalidade e no desemprego.'],
                ['domestico', '🧹', 'Trabalho doméstico', 'Por décadas sem os mesmos direitos. A <b>PEC das Domésticas</b> (2013) garantiu jornada limitada, hora extra e FGTS.']]},
            'blocos': [
                ['A escravidão que não acabou', [
                    'O <b>trabalho análogo à escravidão</b> hoje não exige correntes: basta jornada exaustiva, condições degradantes ou servidão por dívida. Ele aparece em fazendas, carvoarias, oficinas de costura e na construção civil, atingindo principalmente pessoas pobres e migrantes. O Brasil é reconhecido pela ONU pela fiscalização, mas o problema persiste.']],
                ['Infância e trabalho', [
                    'O <b>Estatuto da Criança e do Adolescente</b> (ECA, 1990) protege crianças e adolescentes. O trabalho infantil tira tempo de estudo e de brincar e perpetua a pobreza. Ele é mais comum entre famílias pobres e se concentra no trabalho doméstico e no campo.']],
                ['Desigualdades no mercado de trabalho', [
                    'As desigualdades de <b>gênero</b> e de <b>raça</b> aparecem nos salários, nos cargos de chefia e na informalidade. As mulheres ainda acumulam a <b>dupla jornada</b>: trabalho fora e trabalho doméstico e de cuidado, que não é pago. Esse foi o tema da redação do ENEM de 2023.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: a servidão por dívida', 'passos': [
                [2600, 'Um aliciador promete bom salário longe de casa.', '🗣️', 'promessa'],
                [2600, 'O trabalhador chega já devendo a viagem.', '🚌', 'dívida'],
                [2800, 'Compra comida e ferramentas do patrão, a preços altos.', '🛒', 'dívida cresce'],
                [2800, 'A dívida nunca acaba, e ele não pode sair.', '⛓️', 'servidão']],
                'fecho': 'trabalho análogo à escravidão'},
            'enem': [
                'Trabalho escravo hoje: <b>jornada exaustiva</b>, condições degradantes, <b>servidão por dívida</b>.',
                'Trabalho infantil: proibido antes dos 16 (aprendiz a partir dos 14).',
                '<b>Dupla jornada</b> e trabalho de cuidado não pago das mulheres (redação ENEM 2023).',
                'Desigualdades salariais por <b>gênero</b> e <b>raça</b>.'],
            'perguntas': [
                ['Segundo a lei brasileira, caracteriza trabalho análogo à escravidão:', ['jornada exaustiva, condições degradantes ou servidão por dívida', 'apenas o uso de correntes', 'qualquer trabalho com carteira assinada'], 0, 'O Código Penal define várias situações, não só a privação física da liberdade.'],
                ['A "dupla jornada" das mulheres se refere:', ['ao trabalho remunerado somado ao trabalho doméstico e de cuidado não pago', 'a ter dois empregos com carteira', 'a trabalhar de dia e estudar à noite'], 0, 'As mulheres fazem a maior parte das tarefas domésticas e de cuidado.']],
        },
    ],
    'teste': [
        ['O taylorismo tinha como característica:', ['o estudo de tempos e movimentos e a separação entre planejar e executar', 'a produção sob demanda com estoque mínimo', 'o trabalho por aplicativos'], 0, 'Taylor usava o cronômetro para aumentar a produtividade.'],
        ['O fordismo combinou:', ['linha de montagem, produção em massa e consumo em massa', 'produção artesanal e pequenas oficinas', 'trabalho multifuncional e estoques mínimos'], 0, 'Ford barateou os carros e transformou os operários em consumidores.'],
        ['O trabalhador multifuncional, que faz várias tarefas em equipe, é típico do:', ['toyotismo', 'fordismo', 'taylorismo'], 0, 'O toyotismo valoriza a polivalência e o trabalho em grupo.'],
        ['O filme Tempos Modernos, de Chaplin, critica:', ['o trabalho repetitivo e alienante da linha de montagem', 'a uberização', 'a escravidão colonial'], 0, 'O personagem fica tão condicionado que repete os movimentos fora da fábrica.'],
        ['A acumulação flexível, a partir dos anos 1980, trouxe:', ['terceirização, contratos temporários e produção espalhada pelo mundo', 'fim da globalização', 'estabilidade garantida no emprego'], 0, 'As empresas buscaram flexibilidade para reduzir custos.'],
        ['O termo "precariado" se refere:', ['a um grupo crescente de trabalhadores com vínculos instáveis e sem direitos', 'aos donos das plataformas digitais', 'aos funcionários públicos'], 0, 'O precariado vive na insegurança do trabalho.'],
        ['Uma crítica ao discurso do "empreendedor de si mesmo" nos aplicativos é que ele:', ['pode esconder a falta de direitos e a dependência da plataforma', 'aumenta os direitos trabalhistas', 'garante carteira assinada'], 0, 'O trabalhador assume riscos e custos sem a proteção do emprego formal.'],
        ['A servidão por dívida é:', ['uma forma de trabalho análogo à escravidão em que a dívida impede o trabalhador de sair', 'um empréstimo bancário comum', 'um direito trabalhista'], 0, 'A dívida fabricada prende o trabalhador.'],
        ['No Brasil, o trabalho é proibido para menores de:', ['16 anos, salvo como aprendiz a partir dos 14', '10 anos', '21 anos'], 0, 'É o que determinam a Constituição e o ECA.'],
        ['A PEC das Domésticas, de 2013, garantiu às trabalhadoras domésticas:', ['direitos como jornada limitada, hora extra e FGTS', 'o fim do salário mínimo', 'a proibição de trabalhar'], 0, 'A emenda equiparou direitos das domésticas aos dos demais trabalhadores.'],
    ],
}]

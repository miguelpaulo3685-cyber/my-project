# Linguagens, Módulos 4 (Literatura: das origens ao Romantismo) e 5 (Do Realismo ao Pré-Modernismo). Ver gerar-aulas.py.
MATERIA = 'Linguagens'
CHAVE = 'linguagens'
ICONE = '📖'
TREINAR = ('linguagens', 'Linguagens')

MODULOS = [{
    'id': 'lin4', 'numero': 4, 'nome': 'Literatura: das origens ao Romantismo', 'sobre': 'Quinhentismo, Barroco, Arcadismo e Romantismo.',
    'aulas': [
        {
            'id': 'quinhentismo-barroco', 'icone': '⛪',
            'titulo': 'Quinhentismo e Barroco',
            'abre': 'A literatura no Brasil começa com uma carta. Depois vem o Barroco, cheio de contradições. Arraste para avançar no tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'Os primeiros séculos', 'itens': [
                ['1500', 'A Carta de Caminha', '📜', 'Pero Vaz de Caminha descreve ao rei a nova terra e os indígenas. É literatura de <b>informação</b>: relato de viagem, com olhar europeu e interesse em riquezas e na conversão.'],
                ['1549', 'Os jesuítas', '✝️', 'Com os jesuítas começa a literatura de <b>catequese</b>. O padre <b>José de Anchieta</b> escreve poemas e peças de teatro para converter os indígenas, misturando português, tupi e latim.'],
                ['1601', 'Começa o Barroco', '🎭', 'Com <b>Prosopopeia</b>, de Bento Teixeira, começa o Barroco no Brasil. O estilo nasce da tensão entre a fé (Contrarreforma) e os prazeres do mundo.'],
                ['1650', 'Padre Antônio Vieira', '🗣️', 'O maior orador da língua portuguesa. Seus <b>sermões</b>, como o Sermão da Sexagésima, usam o <b>conceptismo</b>: jogo de ideias e raciocínios engenhosos. Ele criticou a escravização dos indígenas.'],
                ['1680', 'Gregório de Matos', '😈', 'O "<b>Boca do Inferno</b>". Escreveu poesia religiosa, lírica e principalmente <b>satírica</b>, criticando a sociedade baiana. Usa o <b>cultismo</b>: jogo de palavras, imagens e figuras.'],
                ['1700', 'As marcas do Barroco', '⚖️', '<b>Antíteses</b> e <b>paradoxos</b> (luz e sombra, pecado e perdão), linguagem rebuscada, sentimento de culpa e consciência da passagem do tempo (<b>carpe diem</b> e fugacidade da vida).']]},
            'blocos': [
                ['Quinhentismo', [
                    'O <b>Quinhentismo</b> (século XVI) reúne os textos produzidos sobre o Brasil logo após a chegada dos portugueses. A <b>literatura de informação</b> (cartas e relatos, como a Carta de Caminha) descreve a terra com olhar europeu. A <b>literatura jesuítica</b> (Anchieta) servia à catequese. Os modernistas de 1922 retomaram esses textos com ironia.']],
                ['Barroco: a arte do conflito', [
                    'O <b>Barroco</b> (século XVII) expressa o conflito entre o <b>espiritual</b> e o <b>material</b>, entre a razão e a fé. O <b>cultismo</b> (jogo de palavras, Gregório de Matos) e o <b>conceptismo</b> (jogo de ideias, Padre Vieira) são suas duas vertentes. A figura mais típica é a <b>antítese</b>.']],
                ['Barroco no ENEM', [
                    'O ENEM costuma trazer um poema de Gregório de Matos ou trecho de Vieira e pedir as marcas do estilo: <b>antíteses</b>, <b>paradoxos</b>, a sátira social, a angústia religiosa. Também compara com obras atuais que dialogam com o Barroco.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o conflito barroco', 'passos': [
                [2600, 'De um lado, o desejo e os prazeres do mundo.', '🍷', 'mundo'],
                [2600, 'Do outro, a culpa e o medo do pecado.', '⛪', 'fé'],
                [2800, 'O poeta vive dividido: "pequei, Senhor..."', '⚖️', 'conflito'],
                [2800, 'A linguagem mostra isso com antíteses e paradoxos.', '🎭', 'antítese']],
                'fecho': 'antítese barroca'},
            'enem': [
                'Quinhentismo: <b>literatura de informação</b> (Caminha) e <b>jesuítica</b> (Anchieta).',
                'Barroco: conflito entre fé e mundo; <b>antíteses</b> e paradoxos.',
                '<b>Gregório de Matos</b>: sátira, cultismo. <b>Vieira</b>: sermões, conceptismo.',
                'Carpe diem e fugacidade do tempo.'],
            'perguntas': [
                ['A Carta de Pero Vaz de Caminha faz parte da:', ['literatura de informação', 'literatura romântica', 'poesia modernista'], 0, 'É um relato sobre a nova terra enviado ao rei.'],
                ['Uma característica típica do Barroco é:', ['o uso de antíteses que expressam conflitos', 'a linguagem simples e coloquial', 'a valorização da vida no campo'], 0, 'O conflito entre fé e mundo aparece em figuras de oposição.']],
        },
        {
            'id': 'arcadismo', 'icone': '🐑',
            'titulo': 'Arcadismo',
            'abre': 'Depois do exagero barroco, os poetas do século XVIII queriam simplicidade, razão e vida no campo. E alguns deles se envolveram na Inconfidência Mineira. Toque em cada característica.',
            'cena': {'tipo': 'partes', 'titulo': 'O ideal árcade', 'itens': [
                ['bucolismo', '🌾', 'Bucolismo', 'Valorização da vida simples no <b>campo</b>, com pastores e ovelhas, longe da cidade.'],
                ['pseudonimo', '🎭', 'Pastores fictícios', 'Os poetas assumiam nomes de pastores: Tomás Antônio Gonzaga virou <b>Dirceu</b>, e sua amada, <b>Marília</b>.'],
                ['latim', '📜', 'Lemas latinos', '<b>Fugere urbem</b> (fugir da cidade), <b>locus amoenus</b> (lugar ameno), <b>aurea mediocritas</b> (o equilíbrio, a vida simples), <b>carpe diem</b> (aproveite o dia).'],
                ['razao', '💡', 'Razão e equilíbrio', 'Influenciado pelo <b>Iluminismo</b>, o Arcadismo busca clareza, simplicidade e equilíbrio, contra os exageros do Barroco.'],
                ['gonzaga', '💌', 'Marília de Dirceu', 'Obra lírica de <b>Tomás Antônio Gonzaga</b>, com poemas de amor a Marília. Escrita em parte na prisão, após a Inconfidência.'],
                ['epico', '🏹', 'Poesia épica', '<b>O Uraguai</b> (Basílio da Gama) e <b>Caramuru</b> (Santa Rita Durão) narram episódios da colonização e trazem o indígena como personagem.'],
                ['inconfidencia', '⛓️', 'Inconfidência Mineira', 'Poetas árcades como Gonzaga e Cláudio Manuel da Costa participaram da conspiração de 1789 em Vila Rica (MG).']]},
            'blocos': [
                ['Contra o exagero', [
                    'O <b>Arcadismo</b> (ou Neoclassicismo), no século XVIII, reage ao Barroco. Inspirado na Antiguidade clássica e no <b>Iluminismo</b>, busca uma linguagem simples, clara e equilibrada. No Brasil, se desenvolveu em <b>Minas Gerais</b>, na época do ouro.']],
                ['A fuga para o campo', [
                    'O poeta árcade idealiza o <b>campo</b> como lugar de paz e harmonia (<b>locus amoenus</b>) e quer fugir da cidade (<b>fugere urbem</b>). Mas é um campo idealizado, convencional: os poetas viviam na cidade e eram, em geral, funcionários e advogados.']],
                ['Poesia e política', [
                    'Vários árcades participaram da <b>Inconfidência Mineira</b>. Tomás Antônio Gonzaga escreveu <b>Marília de Dirceu</b> e também as <b>Cartas Chilenas</b>, poema satírico contra o governador de Minas. O ENEM relaciona a obra ao contexto histórico.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o refúgio árcade', 'passos': [
                [2600, 'O poeta vive na cidade agitada de Vila Rica.', '🏙️', 'cidade'],
                [2600, 'Nos versos, ele se torna o pastor Dirceu.', '🐑', 'pastor'],
                [2800, 'Imagina um campo calmo, com a amada Marília.', '🌾', 'locus amoenus'],
                [2800, 'Um ideal de vida simples e equilibrada.', '⚖️', 'aurea mediocritas']],
                'fecho': 'fugere urbem'},
            'enem': [
                'Arcadismo: <b>bucolismo</b>, simplicidade, razão (Iluminismo).',
                'Lemas: <b>fugere urbem</b>, <b>locus amoenus</b>, aurea mediocritas, carpe diem.',
                '<b>Marília de Dirceu</b> (Gonzaga); épicos <b>O Uraguai</b> e Caramuru.',
                'Ligação com a <b>Inconfidência Mineira</b>.'],
            'perguntas': [
                ['O lema árcade "fugere urbem" significa:', ['fugir da cidade', 'aproveitar o dia', 'amar a pátria'], 0, 'Expressa o desejo de viver no campo.'],
                ['A obra Marília de Dirceu, de Tomás Antônio Gonzaga, pertence ao:', ['Arcadismo', 'Barroco', 'Modernismo'], 0, 'É lírica pastoral do século XVIII.']],
        },
        {
            'id': 'romantismo', 'icone': '🌹',
            'titulo': 'Romantismo',
            'abre': 'Com a Independência, o Brasil quis ter uma literatura própria. O Romantismo trouxe o índio herói, o amor idealizado e a crítica à escravidão. Arraste pelas fases.',
            'cena': {'tipo': 'tempo', 'titulo': 'O Romantismo no Brasil', 'itens': [
                ['1836', 'O começo', '📘', '<b>Suspiros Poéticos e Saudades</b>, de Gonçalves de Magalhães, marca o início do Romantismo no Brasil, pouco depois da Independência.'],
                ['1846', '1ª geração: indianismo', '🪶', 'Poesia nacionalista e <b>indianista</b>. <b>Gonçalves Dias</b> escreve a "Canção do Exílio" ("Minha terra tem palmeiras...") e "I-Juca-Pirama". O índio vira herói nacional.'],
                ['1853', '2ª geração: mal do século', '🖤', '<b>Ultrarromantismo</b>: pessimismo, tédio, amor e morte, egocentrismo. <b>Álvares de Azevedo</b> (Lira dos Vinte Anos) e Casimiro de Abreu.'],
                ['1857', 'O romance', '📗', '<b>José de Alencar</b> escreve romances indianistas (<b>O Guarani</b>, <b>Iracema</b>), urbanos (<b>Senhora</b>, Lucíola) e regionalistas. Macedo já tinha publicado A Moreninha (1844).'],
                ['1868', '3ª geração: condoreira', '🦅', 'Poesia social e abolicionista. <b>Castro Alves</b>, o "poeta dos escravos", escreve <b>O Navio Negreiro</b> e Vozes d\'África.'],
                ['1870', 'O teatro e o fim', '🎭', 'Martins Pena havia criado a <b>comédia de costumes</b>. Nos anos 1870 o Romantismo perde força e o Realismo começa a surgir.']]},
            'blocos': [
                ['Uma literatura nacional', [
                    'O <b>Romantismo</b> chegou ao Brasil logo depois da Independência (1822). Havia o desejo de criar uma <b>identidade nacional</b>. Por isso a natureza tropical e o <b>indígena</b> foram exaltados como símbolos do país, de forma idealizada: o índio de Alencar se parece com um cavaleiro medieval.']],
                ['As três gerações da poesia', [
                    '<b>1ª geração</b> (nacionalista e indianista): Gonçalves Dias. <b>2ª geração</b> (ultrarromântica, "mal do século"): Álvares de Azevedo, com pessimismo e obsessão pela morte. <b>3ª geração</b> (condoreira): Castro Alves, com poesia social e abolicionista.']],
                ['Características', [
                    '<b>Subjetivismo</b> (o eu em primeiro plano), <b>sentimentalismo</b>, amor idealizado, mulher angelical, <b>nacionalismo</b>, valorização da natureza e fuga da realidade. O ENEM costuma comparar a "Canção do Exílio" com paródias modernistas, como as de Oswald de Andrade e Murilo Mendes.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: as três gerações', 'passos': [
                [2600, '1ª geração: o índio herói e a pátria.', '🪶', 'indianismo'],
                [2600, '2ª geração: tédio, amor e morte.', '🖤', 'mal do século'],
                [2800, '3ª geração: a voz contra a escravidão.', '🦅', 'condoreira'],
                [2800, 'Do eu interior para a crítica social.', '📈', 'evolução']],
                'fecho': 'Romantismo brasileiro'},
            'enem': [
                'Romantismo: <b>nacionalismo</b>, subjetivismo, idealização.',
                '1ª geração: <b>Gonçalves Dias</b> (Canção do Exílio). 2ª: <b>Álvares de Azevedo</b>. 3ª: <b>Castro Alves</b>.',
                '<b>José de Alencar</b>: Iracema, O Guarani, Senhora.',
                'Paródias modernistas da "Canção do Exílio".'],
            'perguntas': [
                ['O poeta Castro Alves, autor de O Navio Negreiro, pertence à geração romântica:', ['condoreira, de poesia social e abolicionista', 'ultrarromântica', 'indianista'], 0, 'É o "poeta dos escravos".'],
                ['Na 1ª geração romântica, o indígena foi representado como:', ['herói nacional idealizado', 'personagem sem importância', 'vilão da história'], 0, 'Era um símbolo da identidade brasileira.']],
        },
    ],
    'teste': [
        ['A literatura jesuítica, representada por José de Anchieta, tinha como objetivo principal:', ['a catequese dos indígenas', 'a crítica à Igreja', 'o entretenimento da corte'], 0, 'Poemas e peças serviam à conversão.'],
        ['Gregório de Matos ficou conhecido como "Boca do Inferno" por causa de:', ['sua poesia satírica, que criticava a sociedade baiana', 'seus sermões religiosos', 'seus romances indianistas'], 0, 'Ele zombava de autoridades e costumes.'],
        ['O conceptismo, presente nos sermões do Padre Vieira, caracteriza-se:', ['pelo jogo de ideias e raciocínios engenhosos', 'pela linguagem coloquial', 'pela descrição objetiva da natureza'], 0, 'O cultismo é o jogo de palavras; o conceptismo, o de ideias.'],
        ['A expressão "locus amoenus", típica do Arcadismo, refere-se:', ['ao lugar ameno, tranquilo, no campo', 'à cidade moderna', 'ao campo de batalha'], 0, 'É o cenário bucólico idealizado.'],
        ['O Arcadismo brasileiro está associado, historicamente:', ['ao ciclo do ouro e à Inconfidência Mineira', 'à Semana de Arte Moderna', 'à abolição da escravidão'], 0, 'Desenvolveu-se em Minas Gerais no século XVIII.'],
        ['O épico O Uraguai, de Basílio da Gama, pertence ao:', ['Arcadismo', 'Romantismo', 'Barroco'], 0, 'Narra o conflito com os indígenas das missões.'],
        ['Os versos "Minha terra tem palmeiras, / Onde canta o Sabiá" pertencem a:', ['Gonçalves Dias', 'Castro Alves', 'Gregório de Matos'], 0, 'É a "Canção do Exílio", símbolo da 1ª geração romântica.'],
        ['A segunda geração romântica (ultrarromantismo) é marcada por:', ['pessimismo, tédio e obsessão pela morte', 'poesia abolicionista', 'valorização do campo e da razão'], 0, 'É o chamado "mal do século".'],
        ['Iracema e O Guarani, de José de Alencar, são romances:', ['indianistas', 'urbanos', 'realistas'], 0, 'Idealizam o indígena como herói nacional.'],
        ['O Romantismo brasileiro teve forte caráter nacionalista porque:', ['surgiu logo após a Independência, quando se buscava uma identidade nacional', 'foi criado por portugueses', 'combatia a Independência'], 0, 'A literatura ajudou a construir a ideia de nação.'],
    ],
}, {
    'id': 'lin5', 'numero': 5, 'nome': 'Do Realismo ao Pré-Modernismo', 'sobre': 'Realismo e Naturalismo, Parnasianismo e Simbolismo e o Pré-Modernismo.',
    'aulas': [
        {
            'id': 'realismo-naturalismo', 'icone': '🔎',
            'titulo': 'Realismo e Naturalismo',
            'abre': 'Chega de idealização: no fim do século XIX, os escritores quiseram mostrar a sociedade como ela é, com seus interesses, hipocrisias e misérias. Toque em cada característica.',
            'cena': {'tipo': 'partes', 'titulo': 'Mostrar a realidade', 'itens': [
                ['objetividade', '🔎', 'Objetividade', 'O narrador observa e analisa a sociedade de forma crítica, sem a idealização romântica.'],
                ['machado', '🎩', 'Machado de Assis', 'O maior nome do Realismo brasileiro. <b>Memórias Póstumas de Brás Cubas</b> (1881), <b>Dom Casmurro</b>, <b>Quincas Borba</b>. Ironia fina e análise psicológica.'],
                ['bras-cubas', '⚰️', 'Um defunto autor', 'Em Memórias Póstumas, Brás Cubas narra a própria vida depois de morto, conversa com o leitor e critica, com ironia, a elite do Rio.'],
                ['capitu', '👀', 'Capitu traiu?', 'Em Dom Casmurro, Bentinho conta a história e acusa Capitu de traição. Como é ele quem narra, o leitor não tem certeza: é um <b>narrador não confiável</b>.'],
                ['naturalismo', '🧬', 'Naturalismo', 'Radicaliza o Realismo com base na ciência (<b>determinismo</b>): o ser humano é produto do <b>meio</b>, da <b>raça</b> e do <b>momento</b>. Personagens movidos por instintos.'],
                ['cortico', '🏚️', 'O Cortiço', 'Romance naturalista de <b>Aluísio Azevedo</b> (1890). O cortiço é quase um personagem vivo que molda os moradores. Mostra a exploração e a desigualdade.'],
                ['zoomorfizacao', '🐾', 'Zoomorfização', 'No Naturalismo, os personagens são descritos com traços de animais, para mostrar que seguem instintos.']]},
            'blocos': [
                ['Contra a idealização', [
                    'O <b>Realismo</b> (a partir de 1881) reage ao Romantismo. Influenciado pela ciência e pelas mudanças sociais (fim da escravidão, República), quer mostrar a sociedade de forma <b>crítica</b> e <b>objetiva</b>: casamentos por interesse, hipocrisia da elite, adultério, ambição.']],
                ['Machado de Assis', [
                    '<b>Machado de Assis</b>, fundador da Academia Brasileira de Letras, é o grande realista. Seus romances usam <b>ironia</b>, análise psicológica, narradores que conversam com o leitor e uma crítica sutil à elite brasileira. Dom Casmurro é famoso pela dúvida sobre a traição de Capitu.']],
                ['Naturalismo', [
                    'O <b>Naturalismo</b> leva o Realismo ao extremo, apoiado em teorias científicas da época (<b>determinismo</b>, darwinismo). O comportamento seria determinado pelo meio, pela herança e pelo momento. Em <b>O Cortiço</b>, de Aluísio Azevedo, o ambiente coletivo molda os personagens. Hoje se critica o caráter racista de muitas dessas teorias.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: o meio molda o personagem', 'passos': [
                [2600, 'Jerônimo, imigrante português, chega trabalhador e disciplinado.', '👷', 'chegada'],
                [2600, 'No cortiço, o calor, a música e Rita Baiana o envolvem.', '🏚️', 'meio'],
                [2800, 'Ele muda de hábitos e de comportamento.', '🔄', 'transformação'],
                [2800, 'Para o Naturalismo, o meio determina o indivíduo.', '🧬', 'determinismo']],
                'fecho': 'determinismo naturalista'},
            'enem': [
                'Realismo: <b>objetividade</b>, crítica social, análise psicológica.',
                '<b>Machado de Assis</b>: Brás Cubas, Dom Casmurro; ironia; narrador não confiável.',
                'Naturalismo: <b>determinismo</b> (meio, raça, momento), zoomorfização.',
                '<b>O Cortiço</b> (Aluísio Azevedo).'],
            'perguntas': [
                ['O narrador de Memórias Póstumas de Brás Cubas é original porque:', ['narra a própria vida depois de morto', 'é um animal', 'nunca fala com o leitor'], 0, 'É o "defunto autor", que comenta a vida com ironia.'],
                ['O Naturalismo se baseia na ideia de que:', ['o comportamento humano é determinado pelo meio, pela herança e pelo momento', 'o ser humano é totalmente livre', 'a natureza deve ser idealizada'], 0, 'É o determinismo científico do século XIX.']],
        },
        {
            'id': 'parnasianismo-simbolismo', 'icone': '🏺',
            'titulo': 'Parnasianismo e Simbolismo',
            'abre': 'No fim do século XIX, dois estilos de poesia conviveram: um buscava a forma perfeita, o outro o mistério e a musicalidade. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['O lema parnasiano era "a arte pela arte".', True, 'Verdade. A poesia não precisava ter função social: o importante era a beleza e a perfeição da forma.'],
                ['Os parnasianos preferiam versos livres, sem rima.', False, 'Mito. Eles preferiam formas fixas, como o <b>soneto</b>, com métrica rigorosa e <b>rimas ricas</b>.'],
                ['Olavo Bilac foi o principal poeta parnasiano.', True, 'Verdade. Junto com Alberto de Oliveira e Raimundo Correia, formou a "tríade parnasiana".'],
                ['O Simbolismo valoriza a musicalidade, o mistério e o espiritual.', True, 'Verdade. Usa <b>aliterações</b>, <b>sinestesias</b> e palavras com inicial maiúscula para sugerir, não descrever.'],
                ['Cruz e Sousa, o maior simbolista brasileiro, era filho de pessoas escravizadas.', True, 'Verdade. O "Cisne Negro" enfrentou o racismo, e sua obsessão pelo branco e pela transcendência é muito estudada.'],
                ['O Simbolismo descreve a realidade de forma objetiva e precisa.', False, 'Mito. O Simbolismo prefere <b>sugerir</b>, com imagens vagas, sonoras e espirituais.']]},
            'blocos': [
                ['Parnasianismo: o culto da forma', [
                    'O <b>Parnasianismo</b> reage ao sentimentalismo romântico. Os poetas queriam objetividade e <b>perfeição formal</b>: sonetos, métrica rigorosa, <b>rimas ricas</b>, vocabulário raro e temas da Antiguidade. O lema era "<b>a arte pela arte</b>". O poema "Profissão de Fé", de Bilac, compara o poeta a um ourives.']],
                ['Simbolismo: sugerir, não dizer', [
                    'O <b>Simbolismo</b> (1893) busca o mistério, o inconsciente e o espiritual. Valoriza a <b>musicalidade</b> (aliterações, assonâncias), a <b>sinestesia</b> (mistura de sentidos) e as imagens vagas. Principais nomes: <b>Cruz e Sousa</b> (Broquéis) e <b>Alphonsus de Guimaraens</b>.']],
                ['No ENEM', [
                    'O ENEM pede para reconhecer marcas formais: num soneto parnasiano, a métrica e a descrição objetiva; num poema simbolista, a sonoridade e a sinestesia. Os modernistas de 1922 atacaram duramente o Parnasianismo, como no poema "Os Sapos", de Manuel Bandeira.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: o poeta ourives', 'passos': [
                [2600, 'O poeta parnasiano trabalha como um ourives.', '💍', 'ourives'],
                [2600, 'Conta as sílabas de cada verso.', '🔢', 'métrica'],
                [2800, 'Busca a rima rara e a palavra exata.', '💎', 'rima rica'],
                [2800, 'O objetivo é a beleza perfeita da forma.', '🏺', 'arte pela arte']],
                'fecho': 'culto da forma'},
            'enem': [
                'Parnasianismo: <b>"arte pela arte"</b>, soneto, métrica, rimas ricas.',
                '<b>Olavo Bilac</b> e a tríade parnasiana.',
                'Simbolismo: musicalidade, <b>sinestesia</b>, mistério, espiritualidade.',
                '<b>Cruz e Sousa</b> e Alphonsus de Guimaraens.'],
            'perguntas': [
                ['O lema "a arte pela arte" está ligado ao:', ['Parnasianismo', 'Romantismo', 'Modernismo'], 0, 'A beleza formal é o objetivo da poesia.'],
                ['A sinestesia, muito usada pelos simbolistas, é:', ['a mistura de sensações de sentidos diferentes', 'a repetição de uma palavra no início dos versos', 'um exagero intencional'], 0, 'Ex.: "um perfume doce e luminoso".']],
        },
        {
            'id': 'pre-modernismo', 'icone': '🌵',
            'titulo': 'Pré-Modernismo',
            'abre': 'No começo do século XX, alguns autores olharam para o Brasil que ninguém queria ver: o sertão, o subúrbio, o caipira. Toque em cada autor.',
            'cena': {'tipo': 'partes', 'titulo': 'O Brasil não oficial', 'itens': [
                ['euclides', '🌵', 'Euclides da Cunha', '<b>Os Sertões</b> (1902) relata a <b>Guerra de Canudos</b>. Dividido em "A Terra", "O Homem" e "A Luta". A frase "o sertanejo é, antes de tudo, um forte" ficou famosa.'],
                ['lima', '🚋', 'Lima Barreto', '<b>Triste Fim de Policarpo Quaresma</b> (1915) critica o nacionalismo ingênuo e a República. Lima Barreto, escritor negro, denunciou o racismo e retratou o subúrbio carioca, com linguagem simples.'],
                ['policarpo', '🎻', 'Policarpo Quaresma', 'Patriota fanático que quer que o tupi seja a língua oficial. Acaba traído pela própria República que defendia.'],
                ['lobato', '🧑‍🌾', 'Monteiro Lobato', 'Criou o <b>Jeca Tatu</b>, o caipira pobre e doente, em Urupês. Depois, escreveu o <b>Sítio do Picapau Amarelo</b>. Hoje sua obra também é criticada por trechos racistas.'],
                ['augusto', '🦠', 'Augusto dos Anjos', 'Poeta de <b>Eu</b> (1912). Usava vocabulário científico e temas como a morte e a decomposição. Mistura Parnasianismo, Simbolismo e Naturalismo.'],
                ['transicao', '🌉', 'Transição', 'O Pré-Modernismo não é uma escola: é um período (1902–1922) de autores que já mostravam temas novos, mas ainda com formas antigas.'],
                ['brasil-real', '🗺️', 'O Brasil real', 'Ponto em comum: denunciar problemas sociais esquecidos, como a miséria do sertão, o racismo, o abandono do caipira.']]},
            'blocos': [
                ['Um período de transição', [
                    'O <b>Pré-Modernismo</b> (1902–1922) não é um movimento organizado, mas um conjunto de autores que, ainda com linguagem tradicional, trouxeram temas novos: a <b>realidade social brasileira</b> fora dos salões. Ele prepara o terreno para o Modernismo.']],
                ['Os grandes nomes', [
                    '<b>Euclides da Cunha</b> denunciou o massacre de Canudos em Os Sertões. <b>Lima Barreto</b> criticou a República, o racismo e o nacionalismo ufanista. <b>Monteiro Lobato</b> retratou o caipira paulista. <b>Augusto dos Anjos</b> criou uma poesia única, com vocabulário científico.']],
                ['No ENEM', [
                    'Os Sertões e Policarpo Quaresma aparecem com frequência, ligados ao contexto da <b>Primeira República</b> (Canudos, Revolta da Vacina, urbanização do Rio). Lima Barreto é cada vez mais valorizado pela denúncia do racismo.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: Os Sertões', 'passos': [
                [2600, 'A Terra: o sertão seco da Bahia.', '🌵', 'a terra'],
                [2600, 'O Homem: o sertanejo, "antes de tudo, um forte".', '🧑‍🌾', 'o homem'],
                [2800, 'A Luta: o Exército massacra Canudos (1897).', '⚔️', 'a luta'],
                [2800, 'Euclides denuncia o crime contra o povo sertanejo.', '📖', 'denúncia']],
                'fecho': 'Os Sertões'},
            'enem': [
                'Pré-Modernismo (1902–1922): <b>temas novos</b>, forma ainda tradicional.',
                '<b>Os Sertões</b> (Euclides da Cunha): Guerra de Canudos.',
                '<b>Lima Barreto</b>: Policarpo Quaresma, crítica à República e ao racismo.',
                'Monteiro Lobato (<b>Jeca Tatu</b>) e Augusto dos Anjos (<b>Eu</b>).'],
            'perguntas': [
                ['A obra Os Sertões, de Euclides da Cunha, trata:', ['da Guerra de Canudos', 'da Inconfidência Mineira', 'da Semana de Arte Moderna'], 0, 'Relata o conflito no sertão baiano (1896–1897).'],
                ['Lima Barreto, em Triste Fim de Policarpo Quaresma, critica:', ['o nacionalismo ingênuo e a Primeira República', 'a vida no campo idealizada', 'a poesia simbolista'], 0, 'Policarpo é um patriota fanático traído pelo regime.']],
        },
    ],
    'teste': [
        ['O Realismo se opõe ao Romantismo principalmente porque:', ['substitui a idealização pela análise crítica e objetiva da sociedade', 'valoriza o indígena como herói', 'defende a arte pela arte'], 0, 'Os realistas mostram a sociedade como ela é.'],
        ['Em Dom Casmurro, a dúvida sobre a traição de Capitu existe porque:', ['a história é contada por Bentinho, um narrador parcial', 'Capitu confessa o crime', 'o narrador é onisciente e neutro'], 0, 'O narrador não confiável deixa a dúvida ao leitor.'],
        ['A zoomorfização, comum no Naturalismo, consiste em:', ['descrever pessoas com características de animais', 'dar características humanas a objetos', 'exagerar sentimentos'], 0, 'Mostra que os personagens são movidos por instintos.'],
        ['Em O Cortiço, de Aluísio Azevedo, a habitação coletiva:', ['funciona quase como um personagem que molda os moradores', 'é um lugar idealizado', 'não tem importância'], 0, 'É a força do meio no Naturalismo.'],
        ['Uma característica do Parnasianismo é:', ['o rigor formal, com sonetos, métrica e rimas ricas', 'o verso livre e a linguagem coloquial', 'a poesia abolicionista'], 0, 'A beleza da forma é o objetivo.'],
        ['O poeta simbolista Cruz e Sousa é conhecido como:', ['"Cisne Negro"', '"Boca do Inferno"', '"poeta dos escravos"'], 0, 'Foi o maior simbolista brasileiro.'],
        ['O Simbolismo valoriza:', ['a musicalidade, o mistério e a espiritualidade', 'a descrição objetiva e científica', 'o humor e a sátira política'], 0, 'Prefere sugerir a descrever.'],
        ['O Pré-Modernismo é considerado um período de transição porque:', ['trouxe temas novos da realidade brasileira, ainda com formas tradicionais', 'rompeu totalmente com a forma antiga', 'foi uma escola literária organizada com manifesto'], 0, 'Prepara o caminho para o Modernismo.'],
        ['O personagem Jeca Tatu, criado por Monteiro Lobato, representa:', ['o caipira pobre e abandonado do interior', 'o herói indígena', 'o burguês da cidade'], 0, 'Aparece em Urupês.'],
        ['A poesia de Augusto dos Anjos se destaca pelo:', ['uso de vocabulário científico e temas como morte e decomposição', 'amor idealizado e natureza bela', 'nacionalismo ufanista'], 0, 'O livro Eu é único na literatura brasileira.'],
    ],
}]

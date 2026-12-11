# Linguagens, Módulos 6 (Modernismo e literatura contemporânea) e 7 (Artes, corpo e línguas estrangeiras). Ver gerar-aulas.py.
MATERIA = 'Linguagens'
CHAVE = 'linguagens'
ICONE = '📖'
TREINAR = ('linguagens', 'Linguagens')

MODULOS = [{
    'id': 'lin6', 'numero': 6, 'nome': 'Modernismo e literatura contemporânea', 'sobre': 'A Semana de 22, o romance de 30 e a poesia e a prosa depois de 1945.',
    'aulas': [
        {
            'id': 'semana-22', 'icone': '🎨',
            'titulo': 'Semana de 22 e 1ª fase modernista',
            'abre': 'Em fevereiro de 1922, um grupo de artistas ocupou o Theatro Municipal de São Paulo e foi vaiado. Era o começo do Modernismo. Arraste para avançar no tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'A fase heroica', 'itens': [
                ['1917', 'A exposição de Anita', '🖼️', 'A pintora <b>Anita Malfatti</b> expõe quadros expressionistas e é duramente criticada por Monteiro Lobato. O episódio une os jovens modernistas.'],
                ['1922', 'A Semana de Arte Moderna', '🎭', 'De 13 a 17 de fevereiro, no <b>Theatro Municipal de São Paulo</b>, no centenário da Independência. Poesia, música (Villa-Lobos) e artes plásticas. Muitas vaias.'],
                ['1922', 'Paulicéia Desvairada', '🏙️', '<b>Mário de Andrade</b> publica o livro com o "Prefácio Interessantíssimo", defendendo o verso livre e a liberdade de criação.'],
                ['1924', 'Pau-Brasil', '🌳', '<b>Oswald de Andrade</b> lança o Manifesto da Poesia Pau-Brasil: uma poesia de exportação, que valoriza o primitivo e o cotidiano brasileiro.'],
                ['1928', 'Antropofagia', '🍽️', 'No <b>Manifesto Antropófago</b>, Oswald propõe "devorar" a cultura estrangeira e transformá-la em algo brasileiro. "Tupi or not tupi, that is the question." Tarsila pinta o <b>Abaporu</b>.'],
                ['1928', 'Macunaíma', '🦸', 'Mário de Andrade publica <b>Macunaíma</b>, "o herói sem nenhum caráter", que mistura lendas, falas regionais e humor para pensar a identidade brasileira.']]},
            'blocos': [
                ['Romper com o passado', [
                    'A <b>Semana de Arte Moderna</b> (1922) marcou a ruptura com a arte acadêmica, especialmente o Parnasianismo. Os modernistas defendiam o <b>verso livre</b>, a <b>linguagem coloquial</b>, o humor, o <b>poema-piada</b> e a valorização da cultura brasileira, sob influência das vanguardas europeias.']],
                ['Características da 1ª fase', [
                    'A primeira fase (1922–1930), chamada "heroica", foi <b>destruidora</b> e experimental: ironia, paródia (como as da "Canção do Exílio"), nacionalismo crítico e linguagem do cotidiano. Manuel Bandeira, com o poema "Os Sapos", ridicularizou os parnasianos.']],
                ['Antropofagia', [
                    'O <b>Manifesto Antropófago</b> (1928), de Oswald de Andrade, propõe que o Brasil "devore" as influências estrangeiras, como os indígenas antropófagos, e crie algo novo e próprio. A ideia influencia até hoje a cultura brasileira, como a Tropicália nos anos 1960.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: a antropofagia cultural', 'passos': [
                [2600, 'Chega ao Brasil uma influência estrangeira.', '🌍', 'influência'],
                [2600, 'Em vez de copiar, o artista a "devora".', '🍽️', 'devorar'],
                [2800, 'Mistura com elementos brasileiros.', '🇧🇷', 'mistura'],
                [2800, 'Nasce uma arte nova e original.', '✨', 'criação']],
                'fecho': 'Manifesto Antropófago'},
            'enem': [
                'Semana de 1922: ruptura com a arte acadêmica e o <b>Parnasianismo</b>.',
                '<b>Verso livre</b>, linguagem coloquial, poema-piada, paródia.',
                '<b>Oswald</b>: Pau-Brasil e Antropofagia. <b>Mário</b>: Macunaíma.',
                'Anita Malfatti, Tarsila (Abaporu), Villa-Lobos.'],
            'perguntas': [
                ['O Manifesto Antropófago, de Oswald de Andrade, propunha:', ['assimilar criticamente a cultura estrangeira, transformando-a em algo brasileiro', 'rejeitar qualquer influência estrangeira', 'copiar fielmente a arte europeia'], 0, 'É "devorar" o outro para criar algo novo.'],
                ['Uma característica da 1ª fase modernista é:', ['o verso livre e a linguagem coloquial', 'o soneto com rimas ricas', 'o ultrarromantismo'], 0, 'Os modernistas romperam com as formas fixas.']],
        },
        {
            'id': 'modernismo-30', 'icone': '🌾',
            'titulo': 'Romance de 30 e 2ª fase modernista',
            'abre': 'Depois da fase de ruptura, a literatura dos anos 1930 olhou para os problemas sociais: a seca, a fome, a exploração. Toque em cada autor.',
            'cena': {'tipo': 'partes', 'titulo': 'A geração de 30', 'itens': [
                ['graciliano', '🌵', 'Graciliano Ramos', '<b>Vidas Secas</b> (1938): a família de Fabiano foge da seca. Linguagem seca e enxuta como o sertão. Também escreveu <b>São Bernardo</b> e Memórias do Cárcere.'],
                ['rachel', '☀️', 'Rachel de Queiroz', '<b>O Quinze</b> (1930), sobre a grande seca de 1915 no Ceará. Primeira mulher na Academia Brasileira de Letras.'],
                ['jorge', '🍫', 'Jorge Amado', 'Romances sobre a Bahia: o cacau, os trabalhadores, os meninos de rua (<b>Capitães da Areia</b>), a cultura afro-baiana.'],
                ['lins', '🏭', 'José Lins do Rego', 'Ciclo da cana-de-açúcar: <b>Menino de Engenho</b> e Fogo Morto mostram a decadência dos engenhos.'],
                ['drummond', '🪨', 'Carlos Drummond de Andrade', 'O grande poeta da fase. Poemas sobre o indivíduo, a cidade, o mundo em guerra e a própria poesia. "No meio do caminho tinha uma pedra".'],
                ['cecilia', '🌊', 'Cecília Meireles', 'Poesia lírica, musical e espiritual, que trata do tempo e da efemeridade. Escreveu o <b>Romanceiro da Inconfidência</b>.'],
                ['vinicius', '🎶', 'Vinicius de Moraes', 'Poesia do amor e do cotidiano, com sonetos modernos ("Soneto de Fidelidade"). Também foi um dos criadores da bossa nova.']]},
            'blocos': [
                ['O romance regionalista', [
                    'A segunda fase (1930–1945) é mais madura e engajada. Destaca-se o <b>romance de 30</b>, regionalista e de <b>denúncia social</b>: a seca, a miséria, o coronelismo e a exploração no Nordeste. O contexto é a crise de 1929, a Era Vargas e a ascensão do fascismo.']],
                ['Vidas Secas', [
                    'Em <b>Vidas Secas</b>, Graciliano Ramos narra a vida de Fabiano, Sinhá Vitória, os dois meninos e a cachorra <b>Baleia</b>. A família quase não fala: a falta de palavras mostra a opressão. Os capítulos podem ser lidos separadamente, e a história é circular: começa e termina com uma fuga.']],
                ['A poesia de 30', [
                    'Na poesia, <b>Drummond</b>, <b>Cecília Meireles</b>, <b>Vinicius de Moraes</b> e Murilo Mendes mantêm o verso livre, mas com reflexão sobre o ser humano, a existência e o mundo. Drummond escreveu: "Tenho apenas duas mãos / e o sentimento do mundo".']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o ciclo de Vidas Secas', 'passos': [
                [2600, 'A família foge da seca pelo sertão.', '🌵', 'fuga'],
                [2600, 'A chuva chega e eles trabalham numa fazenda.', '🌧️', 'trégua'],
                [2800, 'Fabiano é explorado pelo patrão e pelo soldado amarelo.', '⚖️', 'exploração'],
                [2800, 'A seca volta e a família foge de novo.', '🔁', 'ciclo']],
                'fecho': 'Vidas Secas'},
            'enem': [
                'Romance de 30: <b>regionalismo</b> e <b>denúncia social</b>.',
                '<b>Graciliano</b> (Vidas Secas), <b>Rachel de Queiroz</b> (O Quinze), Jorge Amado, José Lins do Rego.',
                'Poesia: <b>Drummond</b>, Cecília Meireles, Vinicius.',
                'Contexto: crise de 1929 e <b>Era Vargas</b>.'],
            'perguntas': [
                ['O romance Vidas Secas, de Graciliano Ramos, retrata:', ['a vida de uma família de retirantes no sertão', 'a vida da elite carioca', 'a chegada dos portugueses ao Brasil'], 0, 'Mostra a seca e a exploração dos sertanejos.'],
                ['O romance de 30 caracteriza-se pelo:', ['regionalismo e pela denúncia de problemas sociais', 'culto à forma perfeita', 'idealização do indígena'], 0, 'A seca, a miséria e o coronelismo são temas centrais.']],
        },
        {
            'id': 'poesia-contemporanea', 'icone': '✒️',
            'titulo': 'Depois de 45: Clarice, Rosa e a literatura contemporânea',
            'abre': 'Depois de 1945, a literatura brasileira foi para dentro da mente (Clarice), reinventou a língua do sertão (Guimarães Rosa) e chegou às periferias. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Clarice Lispector explorava o fluxo de consciência e as epifanias dos personagens.', True, 'Verdade. Em obras como <b>A Hora da Estrela</b> e Laços de Família, um momento banal provoca uma revelação interior (<b>epifania</b>).'],
                ['Guimarães Rosa escrevia com linguagem simples e sem inovações.', False, 'Mito. Em <b>Grande Sertão: Veredas</b>, ele recriou a fala sertaneja e inventou palavras (<b>neologismos</b>).'],
                ['João Cabral de Melo Neto fazia uma poesia racional e "seca", contra o sentimentalismo.', True, 'Verdade. Ele é o "poeta engenheiro". <b>Morte e Vida Severina</b> acompanha um retirante até o Recife.'],
                ['A poesia concreta usa o espaço da página e a forma visual das palavras.', True, 'Verdade. Os irmãos Campos e Décio Pignatari (anos 1950) fizeram poemas para ser vistos, não só lidos.'],
                ['A literatura marginal e periférica dá voz a autores das periferias.', True, 'Verdade. <b>Carolina Maria de Jesus</b> (Quarto de Despejo), Ferréz e o slam são exemplos que aparecem no ENEM.'],
                ['A literatura contemporânea só trata de temas do passado.', False, 'Mito. Autores como <b>Conceição Evaristo</b> (escrevivência), Itamar Vieira Junior (Torto Arado) e Ailton Krenak discutem racismo, terra e identidade hoje.']]},
            'blocos': [
                ['A geração de 45 e a prosa intimista', [
                    'A partir de 1945, a literatura busca novas formas. <b>Clarice Lispector</b> faz uma prosa <b>intimista</b>, com fluxo de consciência e epifanias. <b>Guimarães Rosa</b> une o regional e o universal, com uma linguagem inventiva. <b>João Cabral</b> faz uma poesia objetiva e construída.']],
                ['Concretismo e anos 60–70', [
                    'A <b>poesia concreta</b> (anos 1950) explora a forma visual e sonora das palavras. Nos anos 60 e 70, durante a ditadura, surgem a canção de protesto, a <b>Tropicália</b> e a poesia marginal (geração mimeógrafo), com linguagem coloquial e humor.']],
                ['Vozes contemporâneas', [
                    'O ENEM valoriza autores que representam grupos historicamente silenciados: <b>Carolina Maria de Jesus</b>, <b>Conceição Evaristo</b>, autores indígenas como <b>Daniel Munduruku</b> e Ailton Krenak, e a poesia do <b>slam</b> e do rap. Temas: racismo, desigualdade, memória e identidade.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: a epifania em Clarice', 'passos': [
                [2600, 'Uma mulher volta para casa de bonde, numa rotina comum.', '🚋', 'rotina'],
                [2600, 'Ela vê um cego mascando chiclete.', '👀', 'fato banal'],
                [2800, 'Aquilo a desestabiliza: ela enxerga a vida de outro jeito.', '💥', 'epifania'],
                [2800, 'O conto "Amor" mostra a revelação interior.', '📖', 'introspecção']],
                'fecho': 'epifania'},
            'enem': [
                '<b>Clarice Lispector</b>: intimismo, fluxo de consciência, <b>epifania</b>.',
                '<b>Guimarães Rosa</b>: neologismos, Grande Sertão: Veredas.',
                '<b>João Cabral</b>: Morte e Vida Severina. <b>Concretismo</b>: poema visual.',
                'Contemporâneos: <b>Carolina Maria de Jesus</b>, Conceição Evaristo, slam, autores indígenas.'],
            'perguntas': [
                ['A epifania, recurso típico de Clarice Lispector, é:', ['uma revelação interior provocada por um fato banal', 'uma descrição objetiva da natureza', 'um poema com forma visual'], 0, 'O personagem tem uma súbita tomada de consciência.'],
                ['Quarto de Despejo, de Carolina Maria de Jesus, é importante porque:', ['dá voz à experiência de uma mulher negra moradora de favela', 'é um romance parnasiano', 'descreve a vida na corte'], 0, 'É o diário de uma catadora de papel em São Paulo.']],
        },
    ],
    'teste': [
        ['A Semana de Arte Moderna de 1922 aconteceu:', ['no Theatro Municipal de São Paulo, no centenário da Independência', 'no Rio de Janeiro, em 1889', 'em Ouro Preto, durante a Inconfidência'], 0, 'Foi de 13 a 17 de fevereiro de 1922.'],
        ['O poema-piada, comum na 1ª fase modernista, caracteriza-se:', ['pelo humor, pela brevidade e pela linguagem coloquial', 'pela métrica rigorosa', 'pelo tom religioso'], 0, 'É uma forma de romper com a poesia séria e acadêmica.'],
        ['Macunaíma, de Mário de Andrade, é chamado de:', ['"o herói sem nenhum caráter"', '"o poeta dos escravos"', '"o defunto autor"'], 0, 'O personagem resume contradições do povo brasileiro.'],
        ['O quadro Abaporu, de Tarsila do Amaral, inspirou o:', ['Movimento Antropófago', 'Parnasianismo', 'Arcadismo'], 0, 'Abaporu significa "homem que come gente" em tupi.'],
        ['O Quinze, de Rachel de Queiroz, trata:', ['da grande seca de 1915 no Ceará', 'da Guerra de Canudos', 'da vida urbana em São Paulo'], 0, 'É um romance da geração de 30.'],
        ['Em Vidas Secas, a falta de diálogo entre os personagens sugere:', ['a opressão e a dificuldade de expressão dos sertanejos', 'que eles são felizes', 'um erro do autor'], 0, 'A linguagem seca reflete a vida seca.'],
        ['"No meio do caminho tinha uma pedra" é um verso de:', ['Carlos Drummond de Andrade', 'Olavo Bilac', 'Castro Alves'], 0, 'O poema causou polêmica pela repetição.'],
        ['Guimarães Rosa é conhecido pelo uso de:', ['neologismos e recriação da fala sertaneja', 'versos parnasianos', 'linguagem científica'], 0, 'Grande Sertão: Veredas é sua obra-prima.'],
        ['A poesia concreta explora:', ['a forma visual e o espaço da página', 'a rima rica e o soneto', 'o sentimentalismo romântico'], 0, 'O poema é para ser visto e lido.'],
        ['O termo "escrevivência", criado por Conceição Evaristo, refere-se a:', ['uma escrita que nasce da experiência de vida, especialmente de mulheres negras', 'um tipo de soneto', 'uma regra gramatical'], 0, 'Une escrita, vivência e memória coletiva.'],
    ],
}, {
    'id': 'lin7', 'numero': 7, 'nome': 'Artes, corpo e línguas estrangeiras', 'sobre': 'Vanguardas europeias, arte brasileira, cultura corporal, inglês e espanhol no ENEM.',
    'aulas': [
        {
            'id': 'vanguardas', 'icone': '🖌️',
            'titulo': 'Vanguardas europeias',
            'abre': 'No começo do século XX, artistas europeus quebraram todas as regras: rostos em cubos, relógios derretendo, poemas sem sentido. Toque em cada vanguarda.',
            'cena': {'tipo': 'partes', 'titulo': 'As vanguardas', 'itens': [
                ['expressionismo', '😱', 'Expressionismo', 'Expressa emoções intensas, como angústia e medo, com cores fortes e formas distorcidas. Ex.: <b>O Grito</b>, de Edvard Munch.'],
                ['cubismo', '🧊', 'Cubismo', 'Representa os objetos decompostos em formas geométricas, vistos de vários ângulos ao mesmo tempo. Ex.: <b>Picasso</b> (Les Demoiselles d\'Avignon, Guernica).'],
                ['futurismo', '🏎️', 'Futurismo', 'Exalta a velocidade, as máquinas, a tecnologia e a vida urbana moderna. Manifesto de Marinetti (1909). Depois se aproximou do fascismo.'],
                ['dadaismo', '🚽', 'Dadaísmo', 'Movimento de protesto contra a guerra e a lógica: o absurdo, o acaso e a provocação. Ex.: <b>A Fonte</b> (um mictório), de Marcel Duchamp.'],
                ['surrealismo', '🫠', 'Surrealismo', 'Explora o sonho e o inconsciente, inspirado em Freud. Ex.: <b>A Persistência da Memória</b>, de Salvador Dalí, com relógios derretendo.'],
                ['abstracionismo', '🟥', 'Abstracionismo', 'Abandona a representação de objetos reais: só formas, cores e linhas. Ex.: Kandinsky, Mondrian.'],
                ['brasil', '🇧🇷', 'No Brasil', 'As vanguardas influenciaram os modernistas de 1922: Anita Malfatti (expressionismo), Tarsila do Amaral (cubismo), Di Cavalcanti.']]},
            'blocos': [
                ['A arte em crise', [
                    'As <b>vanguardas europeias</b> surgiram entre 1905 e 1925, num mundo de rápidas mudanças: tecnologia, cidades, Primeira Guerra Mundial, psicanálise. Os artistas romperam com a arte acadêmica e a representação fiel da realidade.']],
                ['Cada uma com sua proposta', [
                    'O <b>Expressionismo</b> mostra a emoção; o <b>Cubismo</b>, a geometria e os múltiplos ângulos; o <b>Futurismo</b>, a velocidade e a máquina; o <b>Dadaísmo</b>, o absurdo e o protesto; o <b>Surrealismo</b>, o sonho e o inconsciente. O ENEM costuma mostrar uma obra e pedir para identificar a vanguarda.']],
                ['Influência no Brasil', [
                    'Os modernistas brasileiros conheceram as vanguardas e as adaptaram à realidade nacional. Tarsila do Amaral estudou com cubistas em Paris e pintou temas brasileiros, como em <b>Operários</b> e <b>A Negra</b>. É a antropofagia na prática.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: um rosto, várias vanguardas', 'passos': [
                [2600, 'Expressionismo: o rosto distorcido pela angústia.', '😱', 'emoção'],
                [2600, 'Cubismo: o rosto de frente e de perfil ao mesmo tempo.', '🧊', 'geometria'],
                [2800, 'Surrealismo: o rosto vira um sonho estranho.', '🫠', 'sonho'],
                [2800, 'Cada vanguarda rompe a representação de um jeito.', '🎨', 'ruptura']],
                'fecho': 'vanguardas europeias'},
            'enem': [
                '<b>Expressionismo</b> (emoção, Munch); <b>Cubismo</b> (geometria, Picasso).',
                '<b>Futurismo</b> (velocidade, máquina); <b>Dadaísmo</b> (absurdo, Duchamp).',
                '<b>Surrealismo</b> (sonho, inconsciente, Dalí).',
                'Influência nos modernistas: Anita, Tarsila, Di Cavalcanti.'],
            'perguntas': [
                ['A obra A Persistência da Memória, de Salvador Dalí, com relógios derretendo, pertence ao:', ['Surrealismo', 'Cubismo', 'Futurismo'], 0, 'Representa um universo de sonho.'],
                ['A vanguarda que exaltava a velocidade e as máquinas foi o:', ['Futurismo', 'Dadaísmo', 'Expressionismo'], 0, 'Lançado por Marinetti em 1909.']],
        },
        {
            'id': 'arte-brasileira', 'icone': '🎶',
            'titulo': 'Arte e cultura brasileira',
            'abre': 'Do barroco de Aleijadinho ao funk, a arte brasileira é diversa e mistura influências. Arraste para avançar no tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'Arte no Brasil', 'itens': [
                ['1790', 'Barroco mineiro', '⛪', '<b>Aleijadinho</b> esculpe os profetas de Congonhas em pedra-sabão. Mestre Ataíde pinta tetos de igrejas em Ouro Preto.'],
                ['1922', 'Arte moderna', '🎨', 'Tarsila, Anita, Di Cavalcanti e Portinari (com <b>Retirantes</b>, sobre a seca) retratam o Brasil e seu povo.'],
                ['1958', 'Bossa nova', '🎸', '"Chega de Saudade", com <b>João Gilberto</b>, Tom Jobim e Vinicius de Moraes, cria um jeito novo e intimista de cantar o samba.'],
                ['1968', 'Tropicália', '🌴', '<b>Caetano Veloso</b>, <b>Gilberto Gil</b> e Os Mutantes misturam rock, guitarra elétrica e ritmos brasileiros. Retomam a antropofagia. Hélio Oiticica cria a obra "Tropicália".'],
                ['1970', 'Música de protesto', '✊', 'Durante a ditadura, canções como "Cálice" e "Apesar de Você" (Chico Buarque) usam metáforas para driblar a <b>censura</b>.'],
                ['1990', 'Rap, funk e periferia', '🎤', 'Os <b>Racionais MC\'s</b> e o funk carioca dão voz às periferias, denunciando racismo e violência. Hoje são reconhecidos como expressões culturais legítimas.']]},
            'blocos': [
                ['Cultura erudita e popular', [
                    'A arte brasileira inclui a cultura <b>erudita</b> (museus, academias) e a <b>popular</b> (festas, artesanato, cordel, samba). O ENEM valoriza as duas e critica a ideia de que só a erudita teria valor. O <b>patrimônio imaterial</b> (frevo, samba de roda, capoeira, ofício das baianas de acarajé) é protegido pelo IPHAN.']],
                ['Música e política', [
                    'A música brasileira sempre dialogou com a política. A <b>bossa nova</b> trouxe modernidade; a <b>Tropicália</b>, a mistura antropofágica; a <b>canção de protesto</b> enfrentou a censura da ditadura com <b>metáforas</b> e duplos sentidos. O ENEM adora pedir a interpretação dessas letras.']],
                ['Arte das periferias', [
                    '<b>Rap</b>, <b>funk</b>, grafite e <b>slam</b> nasceram nas periferias e trazem a voz de jovens negros e pobres. São formas de denúncia e de afirmação da identidade. Muitas vezes foram criminalizadas, o que também é tema de debate.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: driblando a censura', 'passos': [
                [2600, 'Anos 1970: a ditadura censura as músicas.', '🚫', 'censura'],
                [2600, 'Chico Buarque escreve "Cálice" com Gilberto Gil.', '🎵', 'canção'],
                [2800, '"Cálice" soa como "cale-se": um duplo sentido.', '🤫', 'duplo sentido'],
                [2800, 'A metáfora critica o silêncio imposto.', '✊', 'resistência']],
                'fecho': 'canção de protesto'},
            'enem': [
                '<b>Aleijadinho</b> (barroco mineiro); Portinari (Retirantes).',
                '<b>Bossa nova</b>, <b>Tropicália</b> (antropofagia) e canção de protesto.',
                'Metáforas contra a censura: "Cálice" / "cale-se".',
                'Patrimônio imaterial e arte das periferias (rap, funk, slam).'],
            'perguntas': [
                ['A Tropicália, movimento dos anos 1960, caracterizou-se por:', ['misturar ritmos brasileiros com rock e guitarra elétrica, retomando a antropofagia', 'rejeitar qualquer influência estrangeira', 'imitar a música europeia clássica'], 0, 'Caetano e Gil "devoraram" influências estrangeiras.'],
                ['Durante a ditadura militar, compositores usavam metáforas nas canções para:', ['driblar a censura', 'facilitar a rima', 'agradar o governo'], 0, 'O duplo sentido permitia criticar o regime.']],
        },
        {
            'id': 'corpo-movimento', 'icone': '🤸',
            'titulo': 'Cultura corporal: esporte, dança e saúde',
            'abre': 'A Educação Física também cai no ENEM, e não é sobre regras de futebol: é sobre corpo, saúde, cultura e preconceito. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Esporte, jogo, dança, luta e ginástica fazem parte da cultura corporal de movimento.', True, 'Verdade. São práticas culturais, com história e significado, não só exercício físico.'],
                ['A capoeira é só uma luta, sem relação com a história do Brasil.', False, 'Mito. A capoeira foi criada por africanos escravizados e é <b>patrimônio cultural imaterial da humanidade</b> (UNESCO, 2014). Mistura luta, dança e música.'],
                ['Padrões de beleza da mídia podem levar a transtornos alimentares e uso de anabolizantes.', True, 'Verdade. O ENEM discute a pressão por um <b>corpo ideal</b> e seus riscos.'],
                ['O esporte de alto rendimento e o esporte de lazer têm os mesmos objetivos.', False, 'Mito. O alto rendimento busca vitória e recordes; o lazer e o esporte escolar buscam participação, saúde e convivência.'],
                ['A atividade física regular ajuda a prevenir doenças como diabetes e hipertensão.', True, 'Verdade. O <b>sedentarismo</b> é um dos grandes problemas de saúde atuais.'],
                ['As mulheres sempre tiveram as mesmas oportunidades no esporte que os homens.', False, 'Mito. O futebol feminino chegou a ser proibido no Brasil por lei, de 1941 a 1979.']]},
            'blocos': [
                ['Corpo e cultura', [
                    'A <b>cultura corporal de movimento</b> inclui jogos, brincadeiras, esportes, danças, lutas e ginásticas. Cada prática tem uma história e expressa valores de uma sociedade. A capoeira, o frevo e as danças indígenas são exemplos da diversidade brasileira.']],
                ['Saúde e padrões de beleza', [
                    'A atividade física traz benefícios à saúde, mas o ENEM também critica a <b>ditadura da beleza</b>: a mídia vende um corpo ideal inalcançável, o que pode levar a distúrbios como anorexia, bulimia e vigorexia, e ao uso de anabolizantes. Saúde não é o mesmo que estética.']],
                ['Esporte e sociedade', [
                    'O esporte envolve <b>espetáculo</b>, mercado e mídia (megaeventos, patrocínio), mas também inclusão: os <b>esportes paralímpicos</b>, o combate ao racismo nos estádios e a luta das mulheres por espaço. O ENEM pede leitura crítica dessas relações.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o corpo ideal da mídia', 'passos': [
                [2600, 'Propagandas mostram corpos "perfeitos", às vezes editados.', '📸', 'imagem'],
                [2600, 'A pessoa compara o próprio corpo e se sente mal.', '😞', 'comparação'],
                [2800, 'Pode surgir dieta extrema ou uso de anabolizantes.', '⚠️', 'risco'],
                [2800, 'Saúde é bem-estar, não um padrão estético.', '💚', 'saúde']],
                'fecho': 'ditadura da beleza'},
            'enem': [
                '<b>Cultura corporal</b>: jogo, esporte, dança, luta, ginástica.',
                '<b>Capoeira</b>: herança afro-brasileira e patrimônio imaterial.',
                'Crítica aos <b>padrões de beleza</b> e ao sedentarismo.',
                'Esporte: espetáculo, inclusão (paralímpicos) e questões de gênero.'],
            'perguntas': [
                ['A capoeira é reconhecida como:', ['patrimônio cultural imaterial, com raízes afro-brasileiras', 'um esporte trazido pelos europeus', 'uma prática sem relação com a música'], 0, 'Une luta, dança, música e história.'],
                ['O ENEM costuma criticar os padrões de beleza da mídia porque:', ['podem levar a transtornos alimentares e ao uso de anabolizantes', 'incentivam a diversidade de corpos', 'não têm influência sobre as pessoas'], 0, 'O corpo ideal da mídia é muitas vezes inalcançável.']],
        },
        {
            'id': 'ingles', 'icone': '🇬🇧',
            'titulo': 'Inglês no ENEM',
            'abre': 'São 5 questões, com enunciado e alternativas em português. Você não precisa ser fluente: precisa ler com estratégia e não cair nos falsos cognatos. Responda: mito ou verdade?',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade: armadilhas do inglês', 'itens': [
                ['"Pretend" significa pretender.', False, 'Mito. <i>Pretend</i> é <b>fingir</b>. "Pretender" em inglês é <i>intend</i>.'],
                ['"Actually" significa na verdade.', True, 'Verdade. É um falso cognato famoso: "atualmente" é <i>nowadays</i> ou <i>currently</i>.'],
                ['"Library" é livraria.', False, 'Mito. <i>Library</i> é <b>biblioteca</b>. Livraria é <i>bookstore</i>.'],
                ['O sufixo "-less", como em "homeless", indica falta de algo.', True, 'Verdade. <i>Homeless</i> = sem casa; <i>careless</i> = descuidado. Já "-ful" indica cheio de: <i>careful</i> = cuidadoso.'],
                ['"However" indica uma ideia de oposição, como "porém".', True, 'Verdade. Conectivos mudam o sentido do texto: <i>however</i> e <i>although</i> (oposição), <i>therefore</i> (conclusão), <i>because</i> (causa).'],
                ['Precisa traduzir o texto palavra por palavra para acertar.', False, 'Mito. O ENEM avalia a <b>compreensão</b>: ideia geral, intenção do autor e informações específicas.']]},
            'blocos': [
                ['Como ler', [
                    'Leia primeiro o <b>enunciado</b> (em português): ele diz o que procurar. Depois faça o <b>skimming</b> (passar os olhos no título, na imagem, na fonte e nas primeiras linhas para pegar a ideia geral) e o <b>scanning</b> (procurar a parte do texto que responde à pergunta).',
                    'Aproveite os <b>cognatos</b> (<i>important</i>, <i>information</i>, <i>community</i>), que são a maior parte das palavras difíceis, e as pistas da imagem e da fonte.']],
                ['Palavras que mudam o sentido', [
                    'Fique de olho nos <b>conectivos</b> (<i>but</i>, <i>however</i>, <i>although</i>, <i>so</i>, <i>therefore</i>) e nos verbos que mostram certeza ou possibilidade: <i>must</i> (obrigação ou certeza), <i>should</i> (conselho), <i>may</i> e <i>might</i> (possibilidade), <i>can</i> (capacidade). Eles mostram a <b>intenção</b> de quem escreve.']],
                ['O que costuma cair', [
                    'Tirinhas, letras de música, poemas, anúncios, notícias e posts, quase sempre com <b>tema social</b>: tecnologia, meio ambiente, diversidade, racismo, desigualdade. Muitas questões perguntam a <b>finalidade</b> do texto ou o efeito de humor de uma tirinha.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: lendo uma questão de inglês', 'passos': [
                [2600, 'Leia o enunciado em português.', '🇧🇷', 'enunciado'],
                [2600, 'Passe os olhos no título, na imagem e na fonte.', '👀', 'skimming'],
                [2800, 'Ache o trecho que responde à pergunta.', '🔍', 'scanning'],
                [2800, 'Elimine a alternativa com falso cognato.', '⚠️', 'armadilha']],
                'fecho': 'leitura estratégica'},
            'enem': [
                'Falsos cognatos campeões: <i>pretend</i> (fingir), <i>actually</i> (na verdade), <i>library</i> (biblioteca), <i>push</i> (empurrar), <i>college</i> (faculdade), <i>parents</i> (pais).',
                'Desconfie da alternativa que repete uma palavra do texto, mas com outro sentido.',
                'Nas tirinhas, o humor costuma estar no <b>último quadrinho</b>.',
                'Perguntas sobre a <b>finalidade</b> do texto: informar, criticar, convencer, divertir?'],
            'perguntas': [
                ['Em inglês, a palavra "pretend" significa:', ['pretender', 'fingir', 'prender'], 1, 'Pretender, em inglês, é "intend".'],
                ['Em "The plan is good. However, it is expensive.", a palavra "however" indica:', ['oposição', 'causa', 'adição'], 0, 'Equivale a "porém, no entanto".']],
        },
        {
            'id': 'espanhol', 'icone': '🇪🇸',
            'titulo': 'Espanhol no ENEM',
            'abre': 'O espanhol parece fácil para quem fala português, e é aí que mora o perigo: muitas palavras parecem iguais, mas querem dizer outra coisa. Responda: mito ou verdade?',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade: os falsos amigos', 'itens': [
                ['"Exquisito" quer dizer esquisito.', False, 'Mito. <i>Exquisito</i> é <b>delicioso, refinado</b>. Esquisito, em espanhol, é <i>raro</i>.'],
                ['"Embarazada" quer dizer grávida.', True, 'Verdade. Envergonhada, em espanhol, é <i>avergonzada</i>.'],
                ['"Oficina" é o lugar onde se conserta carro.', False, 'Mito. <i>Oficina</i> é <b>escritório</b>. A oficina mecânica é <i>taller</i>.'],
                ['"Todavía" quer dizer ainda.', True, 'Verdade. "Todavía no llegó" = ainda não chegou. Para "todavia" (porém), o espanhol usa <i>sin embargo</i>.'],
                ['"Apellido" é apelido.', False, 'Mito. <i>Apellido</i> é <b>sobrenome</b>. Apelido é <i>apodo</i>.'],
                ['"Largo" quer dizer comprido.', True, 'Verdade. Largo, em português, é <i>ancho</i> em espanhol.']]},
            'blocos': [
                ['Os falsos amigos', [
                    'Os <b>heterossemânticos</b> (ou falsos amigos) são palavras parecidas com o português, mas de sentido diferente: <i>polvo</i> (poeira), <i>rato</i> (momento), <i>borrar</i> (apagar), <i>cena</i> (jantar), <i>salsa</i> (molho), <i>propina</i> (gorjeta), <i>vaso</i> (copo), <i>zurdo</i> (canhoto), <i>presunto</i> (suposto), <i>luego</i> (depois).',
                    'O ENEM costuma montar uma alternativa errada justamente com o sentido do português.']],
                ['Gênero e acento que mudam', [
                    'Algumas palavras trocam de gênero: <i>el puente</i> (a ponte), <i>la leche</i> (o leite), <i>la sal</i> (o sal), <i>el viaje</i> (a viagem), <i>la nariz</i> (o nariz). Outras mudam a sílaba forte: <i>teléfono</i>, <i>democracia</i> (de-mo-CRA-cia), <i>nivel</i> (ni-VEL).']],
                ['Como ler', [
                    'A estratégia é a mesma do inglês: enunciado primeiro, ideia geral do texto, depois o trecho que responde. Os textos tratam de temas sociais da América Latina e da Espanha: identidade, migração, desigualdade, meio ambiente, cultura popular.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: caindo na armadilha', 'passos': [
                [2600, 'O texto diz: "La comida estaba exquisita".', '🍲', 'texto'],
                [2600, 'Uma alternativa diz que a comida era esquisita.', '🤢', 'armadilha'],
                [2800, 'Mas "exquisita" quer dizer deliciosa.', '😋', 'sentido'],
                [2800, 'A alternativa certa fala de uma comida saborosa.', '✅', 'resposta']],
                'fecho': 'cuidado com os falsos amigos'},
            'enem': [
                'Os <b>falsos amigos</b> são a armadilha principal.',
                '<i>Exquisito</i> = delicioso; <i>embarazada</i> = grávida; <i>oficina</i> = escritório; <i>apellido</i> = sobrenome; <i>todavía</i> = ainda.',
                'Textos com tema social e cultura latino-americana.',
                'Escolher espanhol não garante facilidade: a semelhança engana.'],
            'perguntas': [
                ['Em espanhol, "oficina" significa:', ['oficina mecânica', 'escritório', 'cozinha'], 1, 'Oficina mecânica é "taller".'],
                ['Na frase "Todavía no terminé el trabajo", "todavía" significa:', ['porém', 'ainda', 'sempre'], 1, '"Ainda não terminei o trabalho."']],
        },
    ],
    'teste': [
        ['O Expressionismo caracteriza-se por:', ['expressar emoções intensas com cores fortes e formas distorcidas', 'decompor objetos em formas geométricas', 'exaltar as máquinas'], 0, 'O Grito, de Munch, é o exemplo clássico.'],
        ['A obra A Fonte, de Marcel Duchamp (um mictório exposto como arte), é um exemplo do:', ['Dadaísmo', 'Cubismo', 'Expressionismo'], 0, 'O Dadaísmo provocava e questionava o que é arte.'],
        ['O Cubismo, de Picasso, representava os objetos:', ['decompostos em formas geométricas e de vários ângulos ao mesmo tempo', 'de forma realista e detalhada', 'como sonhos'], 0, 'Rompe com a perspectiva tradicional.'],
        ['O artista do barroco mineiro que esculpiu os profetas de Congonhas foi:', ['Aleijadinho', 'Portinari', 'Tarsila do Amaral'], 0, 'Usou pedra-sabão no século XVIII.'],
        ['A bossa nova surgiu no final dos anos 1950 com:', ['João Gilberto, Tom Jobim e Vinicius de Moraes', 'Caetano Veloso e Gilberto Gil', 'Racionais MC\'s'], 0, '"Chega de Saudade" é o marco inicial.'],
        ['O rap e o funk, surgidos nas periferias, são importantes porque:', ['expressam a voz e as denúncias de jovens das periferias', 'não têm valor cultural', 'foram criados pela elite'], 0, 'São formas de identidade e crítica social.'],
        ['O futebol feminino no Brasil:', ['foi proibido por lei entre 1941 e 1979', 'sempre teve o mesmo apoio que o masculino', 'nunca existiu'], 0, 'Mostra a desigualdade de gênero no esporte.'],
        ['Em espanhol, "embarazada" significa:', ['grávida', 'envergonhada', 'embaraçada'], 0, 'Envergonhada é "avergonzada". É um falso amigo clássico.'],
        ['Em inglês, "actually" significa:', ['na verdade', 'atualmente', 'atividade'], 0, 'É um falso cognato; "atualmente" é "nowadays" ou "currently".'],
        ['Nas questões de língua estrangeira do ENEM, a principal habilidade avaliada é:', ['a leitura e a compreensão de textos', 'a gramática decorada', 'a tradução palavra por palavra'], 0, 'O foco é entender o texto e sua intenção.'],
    ],
}]

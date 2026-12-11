# História, Módulo 8: América e África (pedido de 11/12: os assuntos que faltavam). Ver gerar-aulas.py.
MATERIA = 'História'

MODULOS = [{
    'id': 'his8', 'numero': 8, 'nome': 'América e África',
    'sobre': 'Povos pré-colombianos, colonização e independências na América, os reinos africanos e a descolonização: temas que o ENEM cobra muito.',
    'aulas': [
        {
            'id': 'america-pre-colombiana', 'icone': '🛕',
            'titulo': 'Maias, astecas e incas',
            'abre': 'Quando os espanhóis chegaram, a América já tinha cidades enormes, impérios, calendários precisos e estradas de milhares de quilômetros. Responda: mito ou verdade?',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade sobre a América antes de 1492', 'itens': [
                ['Os maias usavam o zero e tinham um calendário muito preciso.', True, 'Verdade. Os maias desenvolveram um sistema de numeração com o <b>zero</b>, escrita própria e calendários que acompanhavam os astros.'],
                ['Tenochtitlán, a capital asteca, era uma vila pequena e pobre.', False, 'Mito. Construída sobre um lago, com canais e <b>chinampas</b> (ilhas de cultivo), era uma das maiores cidades do mundo na época.'],
                ['Os incas registravam números e informações com cordas cheias de nós, os quipos.', True, 'Verdade. Os <b>quipos</b> serviam para controlar tributos, colheitas e a população do império.'],
                ['Os espanhóis venceram só porque tinham armas de fogo.', False, 'Mito. Pesaram muito as <b>doenças</b> trazidas da Europa (como a varíola), as <b>alianças</b> com povos dominados pelos astecas e as divisões internas dos incas.'],
                ['O Império Inca tinha uma rede de estradas que ligava os Andes de norte a sul.', True, 'Verdade. Eram milhares de quilômetros de caminhos, com pontes e postos de descanso, por onde corriam mensageiros.']]},
            'blocos': [
                ['Três grandes civilizações', [
                    'Os <b>maias</b> viveram na península de Iucatã e na América Central, em cidades-Estado independentes, com pirâmides, escrita e matemática avançada. Os <b>astecas</b> dominaram o centro do México a partir de Tenochtitlán e cobravam tributos dos povos vencidos. Os <b>incas</b> formaram nos Andes um império centralizado, com capital em Cuzco.',
                    'Nas três, a agricultura era a base: <b>milho</b> para maias e astecas, <b>batata</b> e milho para os incas, que plantavam em terraços nas encostas das montanhas.']],
                ['Trabalho e comunidade nos Andes', [
                    'Entre os incas, a terra pertencia à comunidade, o <b>ayllu</b>. Em troca de proteção e de alimento em tempos de crise, as comunidades deviam trabalho ao Estado, a <b>mita</b>. Os espanhóis mais tarde transformaram a mita em trabalho forçado nas minas de prata.']],
                ['A conquista', [
                    'Hernán <b>Cortés</b> derrotou os astecas entre 1519 e 1521, com a ajuda de milhares de indígenas inimigos dos astecas. Francisco <b>Pizarro</b> capturou o imperador inca Atahualpa em 1532, quando o império saía de uma guerra civil. A <b>varíola</b> e outras doenças mataram a maior parte da população nativa nas décadas seguintes.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: como poucos espanhóis venceram impérios', 'passos': [
                [2600, 'Os espanhóis chegam com cavalos, aço e armas de fogo.', '⚔️', 'armas'],
                [2600, 'Povos dominados pelos astecas se aliam aos espanhóis.', '🤝', 'alianças'],
                [2800, 'A varíola se espalha e mata milhões de indígenas.', '🦠', 'doenças'],
                [2800, 'Os impérios caem e começa a colonização espanhola.', '🏳️', 'conquista']],
                'fecho': 'conquista, não descoberta'},
            'enem': [
                'O ENEM valoriza o olhar dos povos indígenas: fale em <b>conquista</b> e <b>encontro de culturas</b>, não em "descoberta".',
                '<b>Doenças</b> e <b>alianças indígenas</b> explicam a conquista tanto quanto as armas.',
                'Maias = zero e calendário; astecas = Tenochtitlán e chinampas; incas = estradas, quipos, ayllu e mita.',
                'A <b>mita</b> inca foi reaproveitada pelos espanhóis nas minas de Potosí.'],
            'perguntas': [
                ['Os quipos dos incas eram:', ['templos em forma de pirâmide', 'cordas com nós usadas para registrar informações', 'ilhas artificiais de cultivo'], 1, 'Serviam para contar tributos, colheitas e pessoas.'],
                ['Um fator decisivo para a vitória espanhola sobre os astecas foi:', ['a ausência de exércitos astecas', 'a ajuda de povos indígenas que eram dominados pelos astecas', 'a chegada de tropas portuguesas'], 1, 'Cortés contou com milhares de aliados indígenas, como os tlaxcaltecas.']],
        },
        {
            'id': 'colonizacao-america', 'icone': '⛏️',
            'titulo': 'Colonização espanhola e inglesa',
            'abre': 'Prata nos Andes, plantations no sul dos Estados Unidos, pequenas fazendas na Nova Inglaterra: a América foi colonizada de jeitos diferentes. Toque em cada peça.',
            'cena': {'tipo': 'partes', 'titulo': 'Como cada colônia funcionava', 'itens': [
                ['prata', '🪙', 'Prata de Potosí', 'A montanha de <b>Potosí</b> (atual Bolívia) e as minas do México enviaram toneladas de prata para a Espanha, base da riqueza espanhola nos séculos XVI e XVII.'],
                ['encomienda', '📜', 'Encomienda', 'O colono recebia um grupo de indígenas para "proteger e cristianizar" e, em troca, explorava o trabalho deles. Na prática, era trabalho forçado.'],
                ['mita', '⛏️', 'Mita colonial', 'Os espanhóis adaptaram a mita inca: as comunidades indígenas eram obrigadas a mandar trabalhadores para as minas, onde muitos morriam.'],
                ['sociedade', '🪜', 'Sociedade em camadas', 'No topo, os <b>chapetones</b> (nascidos na Espanha, com os altos cargos). Depois, os <b>criollos</b> (descendentes de espanhóis nascidos na América, ricos, mas fora do poder). Abaixo, mestiços, indígenas e africanos escravizados.'],
                ['lascasas', '✝️', 'Bartolomé de las Casas', 'Frade dominicano que denunciou a violência contra os indígenas. Mas chegou a sugerir trazer africanos escravizados no lugar deles, o que depois lamentou.'],
                ['norte', '🏡', 'Treze Colônias: Norte', 'Na Nova Inglaterra, pequenas propriedades, trabalho livre e familiar, manufaturas e comércio. Muitos colonos eram puritanos fugindo de perseguição religiosa.'],
                ['sul', '🌿', 'Treze Colônias: Sul', 'No Sul, <b>plantations</b>: grandes fazendas de tabaco, arroz e depois algodão, com mão de obra de africanos escravizados, voltadas para a exportação.'],
                ['autonomia', '🗳️', 'Autonomia inglesa', 'A Inglaterra controlou pouco as Treze Colônias por muito tempo. Os colonos tinham assembleias próprias, o que pesou na independência.']]},
            'blocos': [
                ['A América espanhola', [
                    'A Espanha dividiu a América em <b>vice-reinos</b> e controlava o comércio pela Casa de Contratação, em Sevilha. O objetivo era extrair metais preciosos e garantir o monopólio comercial, dentro da lógica do <b>mercantilismo</b>.',
                    'O trabalho indígena compulsório, pela <b>encomienda</b> e pela <b>mita</b>, sustentou a mineração. A população nativa despencou com a violência, o trabalho forçado e as epidemias.']],
                ['As Treze Colônias inglesas', [
                    'A colonização inglesa da América do Norte começou no século XVII. No <b>Norte</b>, com pequenas propriedades e trabalho livre, a economia se diversificou. No <b>Sul</b>, as plantations escravistas se parecem com o Nordeste açucareiro do Brasil.',
                    'Livros antigos chamam o Norte de colônia de "povoamento" e o Sul de colônia de "exploração". Hoje os historiadores veem essa divisão como uma simplificação: todas as colônias ocuparam terras indígenas e serviram aos interesses europeus.']],
                ['Quem estava na base', [
                    'Em toda a América, a riqueza colonial dependeu do trabalho de <b>indígenas</b> e de <b>africanos escravizados</b>. Os criollos, ricos mas excluídos dos altos cargos, vão liderar as independências da América espanhola no século XIX.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: o caminho da prata', 'passos': [
                [2600, 'Indígenas são forçados a trabalhar nas minas pela mita.', '⛏️', 'mita'],
                [2600, 'A prata de Potosí atravessa o Atlântico.', '🚢', 'prata'],
                [2800, 'A Espanha enriquece e paga produtos de outros países europeus.', '🪙', 'Espanha'],
                [2800, 'O metal ajuda a financiar o crescimento do comércio europeu.', '🏦', 'Europa']],
                'fecho': 'riqueza que saiu da América'},
            'enem': [
                '<b>Criollos</b>: ricos, nascidos na América, sem acesso aos altos cargos. Foram os líderes das independências.',
                '<b>Encomienda</b> e <b>mita</b> = trabalho indígena forçado.',
                'Norte das Treze Colônias: pequena propriedade e trabalho livre. Sul: plantation escravista.',
                'Desconfie de alternativas que dizem que alguma colonização foi "pacífica" ou "boa para os indígenas".'],
            'perguntas': [
                ['Na América espanhola, os criollos eram:', ['espanhóis nascidos na Espanha que ocupavam os altos cargos', 'descendentes de espanhóis nascidos na América, sem acesso aos principais cargos', 'indígenas convertidos ao cristianismo'], 1, 'Essa exclusão alimentou a vontade de independência.'],
                ['As plantations do sul das Treze Colônias tinham como características:', ['grandes propriedades, exportação e trabalho escravo', 'pequenas propriedades e trabalho familiar', 'mineração de prata com trabalho indígena'], 0, 'Tabaco, arroz e algodão eram produzidos por africanos escravizados.']],
        },
        {
            'id': 'independencias-america', 'icone': '🗽',
            'titulo': 'Independências na América',
            'abre': 'Entre 1776 e 1825, quase toda a América se separou da Europa. Cada independência teve um caminho, e o Haiti fez a mais radical de todas. Arraste para avançar no tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'As independências', 'itens': [
                ['1765', 'Lei do Selo', '📄', 'Depois da Guerra dos Sete Anos, a Inglaterra cria impostos para os colonos. O lema deles: "nenhuma taxação sem representação".'],
                ['1773', 'Festa do Chá de Boston', '🫖', 'Colonos jogam no mar a carga de chá de uma companhia inglesa, em protesto contra a Lei do Chá. A Inglaterra responde com as "Leis Intoleráveis".'],
                ['1776', 'Independência dos EUA', '🗽', 'A Declaração de Independência, escrita por Thomas Jefferson, fala em direitos à vida, à liberdade e à busca da felicidade, ideias de <b>Locke</b>. Mas a escravidão continuou.'],
                ['1787', 'Constituição dos EUA', '📜', 'Cria uma república <b>federalista</b> e presidencialista, com três poderes, inspirada em Montesquieu.'],
                ['1804', 'Independência do Haiti', '✊🏿', 'Na colônia francesa de São Domingos, escravizados liderados por <b>Toussaint Louverture</b> e depois por Dessalines vencem a França e criam a primeira república negra. A escravidão é abolida.'],
                ['1808', 'Napoleão invade a Espanha', '🇫🇷', 'Com o rei espanhol preso por Napoleão, os <b>criollos</b> passam a governar as colônias e começam os movimentos de independência.'],
                ['1810', 'Grito de Dolores (México)', '🔔', 'O padre Miguel Hidalgo convoca indígenas e mestiços à revolta. O movimento popular é derrotado, e a independência mexicana só se completa em 1821, conduzida pelas elites.'],
                ['1824', 'Batalha de Ayacucho', '⚔️', 'Vitória decisiva contra a Espanha. <b>Simón Bolívar</b> (no norte da América do Sul) e <b>José de San Martín</b> (no sul) foram os grandes líderes.'],
                ['1826', 'Congresso do Panamá', '🤝', 'Bolívar tenta unir as novas nações, mas fracassa. A América espanhola se divide em vários países, governados por elites locais e caudilhos.']]},
            'blocos': [
                ['Os Estados Unidos', [
                    'Depois da Guerra dos Sete Anos (1756–1763), a Inglaterra, endividada, aumentou os impostos e o controle sobre as Treze Colônias, que antes tinham muita autonomia. Os colonos reagiram, e a guerra de independência terminou com o reconhecimento inglês em 1783.',
                    'A nova república foi um exemplo para o mundo, mas manteve a <b>escravidão</b> e avançou sobre as terras indígenas.']],
                ['O Haiti', [
                    'A revolução no <b>Haiti</b> foi a única em que pessoas escravizadas tomaram o poder e aboliram a escravidão. Ela assustou as elites escravistas de toda a América, inclusive do Brasil, onde se temia um "haitianismo".']],
                ['A América espanhola', [
                    'Os <b>criollos</b> lideraram as independências, aproveitando a crise espanhola causada por Napoleão. A participação popular foi controlada, e as estruturas sociais mudaram pouco: indígenas e mestiços continuaram excluídos.',
                    'Ao contrário do Brasil, que se manteve unido e virou monarquia, a América espanhola se <b>fragmentou</b> em muitas repúblicas. Em 1823, a <b>Doutrina Monroe</b> ("a América para os americanos") anunciou que os EUA não aceitariam intervenções europeias no continente.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: de Napoleão às independências hispânicas', 'passos': [
                [2600, 'Napoleão invade a Espanha e prende o rei.', '🇫🇷', '1808'],
                [2600, 'Na América, os criollos assumem o governo local.', '🏛️', 'criollos'],
                [2800, 'Bolívar e San Martín lideram as guerras de independência.', '⚔️', 'guerras'],
                [2800, 'Surgem várias repúblicas, sem unidade.', '🗺️', 'fragmentação']],
                'fecho': 'independência com elites no poder'},
            'enem': [
                'Independência dos EUA: inspirada no <b>Iluminismo</b> (Locke), mas manteve a escravidão.',
                '<b>Haiti</b>: a única revolução de escravizados vitoriosa; primeira república negra.',
                'América espanhola: <b>criollos</b> no comando, crise causada por Napoleão, fragmentação.',
                'Compare com o Brasil: unidade territorial e monarquia, também sem abolir a escravidão.'],
            'perguntas': [
                ['A independência do Haiti se diferencia das demais da América porque:', ['foi liderada pela elite branca', 'foi feita por escravizados, que aboliram a escravidão', 'manteve o país ligado à França'], 1, 'Toussaint Louverture e Dessalines lideraram a primeira república negra.'],
                ['Um fator externo que favoreceu as independências da América espanhola foi:', ['a invasão da Espanha por Napoleão', 'a Revolução Russa', 'a Primeira Guerra Mundial'], 0, 'Sem rei, os criollos assumiram os governos locais.']],
        },
        {
            'id': 'africa-reinos', 'icone': '🌍',
            'titulo': 'Reinos e impérios africanos',
            'abre': 'Muito antes do tráfico de escravizados, a África tinha impérios ricos em ouro, cidades com universidades e artistas que trabalhavam o bronze. Toque em cada reino.',
            'cena': {'tipo': 'partes', 'titulo': 'Uma viagem pela África', 'itens': [
                ['kush', '🏺', 'Kush (Núbia)', 'Ao sul do Egito, no atual Sudão. Os reis de Kush chegaram a governar o próprio Egito e construíram centenas de pirâmides em Méroe.'],
                ['axum', '⛪', 'Axum', 'Na atual Etiópia. Grande centro comercial entre o mar Vermelho e o interior, adotou o <b>cristianismo</b> no século IV.'],
                ['gana', '🪙', 'Gana', 'Na África Ocidental (não é o país atual de mesmo nome). Controlava o comércio de <b>ouro</b> com os mercadores que atravessavam o Saara.'],
                ['mali', '👑', 'Mali e Mansa Musa', 'O Império do Mali era tão rico que, quando o rei <b>Mansa Musa</b> passou pelo Cairo em 1324, a caminho de Meca, distribuiu tanto ouro que o preço do metal caiu na cidade.'],
                ['tombuctu', '📚', 'Tombuctu', 'Cidade do Mali que virou um centro de estudos islâmicos, com bibliotecas e manuscritos de astronomia, direito e matemática.'],
                ['zimbabue', '🧱', 'Grande Zimbábue', 'No sul do continente, muralhas de pedra encaixada sem argamassa, construídas entre os séculos XI e XV, mostram um Estado rico e organizado.'],
                ['benin', '🗿', 'Ifé e Benin', 'Os iorubás de Ifé e o Reino do Benin, na atual Nigéria, produziram cabeças e placas de <b>bronze</b> famosas no mundo inteiro.'],
                ['congo', '🏰', 'Reino do Congo', 'Na África Central. Seu rei se converteu ao cristianismo e trocou cartas com o rei de Portugal, mas o reino acabou devastado pelo tráfico de escravizados.'],
                ['nzinga', '⚔️', 'Rainha Nzinga', 'No século XVII, em Ndongo e Matamba (atual Angola), Njinga Mbandi resistiu por décadas aos portugueses, com diplomacia e guerra.']]},
            'blocos': [
                ['A África não começa com o tráfico', [
                    'Por muito tempo, os livros mostraram a África só como origem de escravizados. Mas o continente teve <b>Estados poderosos</b>, cidades comerciais, produção de ferro e ouro, arte e escrita. O comércio através do Saara, feito em caravanas de camelos, levava ouro para o norte e trazia sal, tecidos e livros.']],
                ['Escravidão na África e tráfico atlântico', [
                    'Havia escravidão na África antes dos europeus, ligada principalmente a guerras e dívidas. O <b>tráfico atlântico</b> mudou essa realidade: transformou pessoas em mercadoria em escala gigantesca, associou a escravidão à cor da pele e desestruturou sociedades inteiras. Mais de 4 milhões de africanos foram trazidos para o Brasil.']],
                ['A África no Brasil', [
                    'Os africanos trouxeram técnicas de mineração, metalurgia e agricultura, além de religiões, músicas, comidas e palavras, como <b>caçula</b>, <b>cafuné</b> e <b>moleque</b>. Desde 2003, uma lei (a <b>Lei 10.639</b>) obriga as escolas a ensinar história e cultura africana e afro-brasileira.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: o comércio através do Saara', 'passos': [
                [2600, 'No sul, as minas da África Ocidental produzem ouro.', '🪙', 'ouro'],
                [2600, 'Caravanas de camelos atravessam o deserto do Saara.', '🐪', 'caravanas'],
                [2800, 'No norte, o ouro é trocado por sal, tecidos e livros.', '🧂', 'sal'],
                [2800, 'Cidades como Tombuctu enriquecem e viram centros de saber.', '📚', 'Tombuctu']],
                'fecho': 'impérios do ouro'},
            'enem': [
                'O ENEM cobra a África como <b>sujeito da história</b>, não só como origem de escravizados.',
                '<b>Mansa Musa</b>, Tombuctu e o ouro do Mali aparecem em textos e imagens.',
                'Saiba diferenciar a escravidão que existia na África do <b>tráfico atlântico</b>, que a transformou em negócio em massa.',
                '<b>Lei 10.639/2003</b>: ensino obrigatório de história e cultura afro-brasileira.'],
            'perguntas': [
                ['A peregrinação de Mansa Musa a Meca, em 1324, ficou famosa por mostrar:', ['a pobreza dos reinos africanos', 'a enorme riqueza em ouro do Império do Mali', 'a chegada dos portugueses à África'], 1, 'O ouro distribuído no Cairo derrubou o preço do metal na cidade.'],
                ['A Lei 10.639, de 2003, tornou obrigatório nas escolas:', ['o ensino de história e cultura africana e afro-brasileira', 'o ensino de espanhol', 'a disciplina de Sociologia'], 0, 'É uma conquista do movimento negro.']],
        },
        {
            'id': 'descolonizacao', 'icone': '🕊️',
            'titulo': 'Descolonização da África e da Ásia',
            'abre': 'Depois da Segunda Guerra, dezenas de países da Ásia e da África conquistaram a independência, alguns com resistência pacífica, outros com guerras longas. Arraste para avançar no tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'O fim dos impérios coloniais', 'itens': [
                ['1945', 'Fim da Segunda Guerra', '🌍', 'As potências europeias saem da guerra enfraquecidas. A Carta da <b>ONU</b> defende a autodeterminação dos povos.'],
                ['1947', 'Independência da Índia', '🧵', '<b>Gandhi</b> liderou a resistência com desobediência civil e não violência. A independência veio com a divisão entre Índia e Paquistão, marcada por violência religiosa.'],
                ['1954', 'Dien Bien Phu', '🎋', 'Os vietnamitas derrotam a França na Indochina. O Vietnã é dividido, e depois vem a guerra contra os EUA.'],
                ['1955', 'Conferência de Bandung', '🤝', 'Países da Ásia e da África se reúnem na Indonésia, criticam o colonialismo e dão origem ao <b>Movimento dos Não Alinhados</b>, fora dos blocos da Guerra Fria.'],
                ['1960', 'Ano da África', '🌍', 'Dezessete países africanos se tornam independentes em um só ano. No Congo, o líder Patrice <b>Lumumba</b> é assassinado no ano seguinte.'],
                ['1962', 'Independência da Argélia', '🇩🇿', 'Depois de uma guerra sangrenta contra a França, iniciada em 1954, a Argélia se torna independente.'],
                ['1975', 'Angola e Moçambique', '🌹', 'Depois da Revolução dos Cravos em Portugal (1974), as colônias portuguesas, que lutavam desde os anos 1960, se tornam independentes.'],
                ['1994', 'Mandela presidente', '✊🏿', 'Na África do Sul, termina o <b>apartheid</b>, a segregação racial oficial, e Nelson Mandela é eleito presidente.']]},
            'blocos': [
                ['Por que os impérios acabaram', [
                    'A Segunda Guerra enfraqueceu França, Inglaterra, Holanda e Bélgica. Ao mesmo tempo, cresciam os <b>movimentos nacionalistas</b> nas colônias, e EUA e URSS, cada um por seus interesses, pressionavam contra o colonialismo tradicional.']],
                ['Caminhos diferentes', [
                    'Na <b>Índia</b>, a resistência de Gandhi, com boicotes e a Marcha do Sal, mostrou a força da não violência. Na <b>Argélia</b>, no Vietnã e nas colônias portuguesas, a independência veio com guerras longas.',
                    'Na Guerra Fria, muitos novos países se tornaram palco da disputa entre EUA e URSS, o que alimentou guerras civis, como em Angola.']],
                ['As marcas que ficaram', [
                    'As fronteiras traçadas pelos europeus na Conferência de Berlim juntaram povos rivais e separaram povos aparentados, o que gerou conflitos. A dependência econômica continuou, no que muitos chamam de <b>neocolonialismo</b>. O genocídio de Ruanda (1994) teve raízes na divisão étnica reforçada pelos colonizadores belgas.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: do fim da guerra às independências', 'passos': [
                [2600, 'A Segunda Guerra enfraquece as metrópoles europeias.', '💥', 'guerra'],
                [2600, 'Nas colônias crescem os movimentos nacionalistas.', '✊🏿', 'nacionalismo'],
                [2800, 'A ONU defende a autodeterminação dos povos.', '🇺🇳', 'ONU'],
                [2800, 'Dezenas de países conquistam a independência.', '🕊️', 'independências']],
                'fecho': 'o fim dos impérios coloniais'},
            'enem': [
                '<b>Gandhi</b>: desobediência civil e não violência.',
                '<b>Bandung</b> (1955): origem do Movimento dos Não Alinhados e da ideia de Terceiro Mundo.',
                'Colônias portuguesas: independência só em 1974–1975, depois da Revolução dos Cravos.',
                '<b>Fronteiras artificiais</b> e dependência econômica explicam conflitos atuais.'],
            'perguntas': [
                ['A estratégia de Gandhi na luta pela independência da Índia foi:', ['a guerra de guerrilha', 'a desobediência civil e a não violência', 'a aliança militar com a URSS'], 1, 'Boicotes e a Marcha do Sal são exemplos.'],
                ['As colônias portuguesas na África se tornaram independentes depois:', ['da Revolução dos Cravos, em 1974', 'da Segunda Guerra Mundial, em 1945', 'da Independência do Brasil, em 1822'], 0, 'A queda da ditadura em Portugal abriu caminho para as independências.']],
        },
    ],
    'teste': [
        ['Um dos fatores que explicam a conquista dos astecas por um pequeno grupo de espanhóis foi:', ['a aliança com povos indígenas dominados pelos astecas e as epidemias', 'a ausência de cidades no México', 'a ajuda militar de Portugal'], 0, 'Doenças como a varíola e milhares de aliados indígenas pesaram tanto quanto as armas.'],
        ['A mita, usada pelos espanhóis nas minas de Potosí, era:', ['um sistema de trabalho obrigatório adaptado de uma prática inca', 'um imposto pago pelos criollos', 'um tipo de moeda de prata'], 0, 'As comunidades indígenas tinham de mandar trabalhadores para as minas.'],
        ['Na sociedade da América espanhola, os criollos:', ['eram ricos, nascidos na América, mas excluídos dos altos cargos', 'eram indígenas escravizados', 'governavam a Espanha'], 0, 'Essa exclusão explica por que eles lideraram as independências.'],
        ['O lema "nenhuma taxação sem representação" está ligado:', ['à reação das Treze Colônias aos impostos ingleses', 'à Revolução Francesa', 'à independência do Haiti'], 0, 'Os colonos não tinham representantes no Parlamento inglês.'],
        ['A independência do Haiti (1804) foi singular porque:', ['foi feita por escravizados, que aboliram a escravidão', 'manteve a monarquia francesa', 'foi pacífica e negociada'], 0, 'Foi a primeira república negra da história.'],
        ['Diferentemente da América portuguesa, a América espanhola, depois da independência:', ['se dividiu em várias repúblicas', 'formou um único império', 'continuou colônia até o século XX'], 0, 'O projeto de unidade de Bolívar fracassou.'],
        ['O Império do Mali, na África Ocidental, ficou conhecido:', ['pela riqueza em ouro e pela cidade de Tombuctu, centro de estudos', 'por não ter contato com outros povos', 'por ter sido colônia inglesa no século XIV'], 0, 'Mansa Musa e Tombuctu são os símbolos desse império.'],
        ['O tráfico atlântico de escravizados se diferenciou da escravidão que já existia na África porque:', ['transformou pessoas em mercadoria em escala gigantesca, associando a escravidão à cor da pele', 'era feito só dentro do continente africano', 'envolvia poucas pessoas'], 0, 'Milhões de pessoas foram levadas à força para a América.'],
        ['A Conferência de Bandung, em 1955, é importante porque:', ['reuniu países da Ásia e da África contra o colonialismo e deu origem aos Não Alinhados', 'dividiu a África entre as potências europeias', 'criou a OTAN'], 0, 'A partilha da África foi na Conferência de Berlim (1884–1885).'],
        ['Uma consequência duradoura da colonização na África é:', ['a existência de fronteiras artificiais que juntaram povos rivais', 'a ausência de conflitos após as independências', 'o fim da dependência econômica'], 0, 'As fronteiras traçadas pelos europeus ajudam a explicar guerras civis e tensões.'],
    ],
}]

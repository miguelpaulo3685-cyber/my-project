# Geografia, Módulos 1 (Cartografia) e 2 (Relevo, solos e recursos). Ver gerar-aulas.py.
MATERIA = 'Geografia'
CHAVE = 'geografia'
ICONE = '🌎'

MODULOS = [{
    'id': 'geo1', 'numero': 1, 'nome': 'Cartografia', 'sobre': 'Escala, coordenadas, fusos e projeções: a base para ler qualquer mapa da prova.',
    'aulas': [
        {
            'id': 'escala-mapas', 'icone': '📏',
            'titulo': 'Escala e leitura de mapas',
            'abre': 'Todo mapa é uma redução da realidade. A escala diz quantas vezes ela foi reduzida, e é uma das contas mais certas do ENEM. Toque em cada conceito para aprender a ler um mapa como quem sabe.',
            'cena': {'tipo': 'partes', 'titulo': 'O que tem num mapa', 'itens': [
                ['escala-numerica', '🔢', 'Escala numérica', 'Escrita como <b>1 : 100.000</b>: 1 cm no mapa vale 100.000 cm (1 km) no real. Quanto <b>maior</b> o número depois dos dois pontos, <b>menor</b> a escala.'],
                ['escala-grafica', '📏', 'Escala gráfica', 'Uma régua desenhada no mapa, por exemplo um segmento que vale 10 km. Tem uma vantagem: continua certa se o mapa for ampliado ou reduzido.'],
                ['grande-pequena', '🔍', 'Escala grande × pequena', '<b>Escala grande</b> (1 : 1.000) mostra área pequena com muitos detalhes, como a planta de um bairro. <b>Escala pequena</b> (1 : 50.000.000) mostra área enorme com poucos detalhes, como um mapa-múndi.'],
                ['conta', '🧮', 'A conta', 'Distância real = distância no mapa × denominador da escala. Ex.: 4 cm num mapa 1 : 250.000 = 1.000.000 cm = <b>10 km</b>. Lembre: 1 km = 100.000 cm.'],
                ['legenda', '🗂️', 'Legenda', 'Explica o que significam cores, símbolos e linhas. Sem ela, o mapa não diz nada.'],
                ['orientacao', '🧭', 'Orientação', 'A rosa dos ventos indica os pontos cardeais (N, S, L, O) e colaterais (NE, SE, SO, NO). Na maioria dos mapas, o norte fica em cima.'],
                ['curvas', '⛰️', 'Curvas de nível', 'Linhas que ligam pontos de mesma altitude. Curvas <b>próximas</b> = terreno íngreme; <b>afastadas</b> = terreno plano.']]},
            'blocos': [
                ['Mapa é escolha', [
                    'Nenhum mapa mostra tudo. Quem faz o mapa escolhe a escala, o que vai aparecer e como. Por isso o ENEM pede para você ler o mapa com atenção à <b>escala</b>, à <b>legenda</b> e ao <b>título</b>.']],
                ['Escala grande ou pequena?', [
                    'É a pegadinha mais comum. A escala é uma fração: <b>1/1.000</b> é maior que <b>1/1.000.000</b>. Então uma escala "grande" tem denominador pequeno e mostra uma área pequena com detalhes. Uma escala "pequena" tem denominador grande e mostra áreas enormes.']],
                ['Fazendo a conta sem medo', [
                    'Multiplique a medida do mapa pelo denominador e converta as unidades. Se o problema der a distância real e pedir a escala, divida: escala = distância no mapa ÷ distância real, com tudo na mesma unidade.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: do mapa à distância real', 'passos': [
                [2600, 'No mapa, a distância entre duas cidades é de 4 cm.', '🗺️', '4 cm'],
                [2600, 'A escala é 1 : 250.000.', '🔢', '× 250.000'],
                [2800, '4 × 250.000 = 1.000.000 cm.', '🧮', '1.000.000 cm'],
                [2800, 'Como 1 km = 100.000 cm, a distância real é de 10 km.', '📍', '10 km']],
                'fecho': 'real = mapa × escala'},
            'enem': [
                '<b>Escala grande = mais detalhe e área menor.</b> O ENEM tenta confundir com o tamanho do número.',
                'Converta as unidades: <b>1 km = 1.000 m = 100.000 cm</b>.',
                'Curvas de nível juntas indicam <b>declive acentuado</b>, com mais risco de deslizamento e erosão.',
                'A escala gráfica não se perde quando o mapa é ampliado ou reduzido; a numérica sim.'],
            'perguntas': [
                ['Num mapa de escala 1 : 500.000, duas cidades estão a 3 cm uma da outra. A distância real é de:', ['1,5 km', '15 km', '150 km'], 1, '3 × 500.000 = 1.500.000 cm = 15 km.'],
                ['Para mostrar com detalhes as ruas de um bairro, o ideal é um mapa de escala:', ['grande, como 1 : 2.000', 'pequena, como 1 : 20.000.000', 'qualquer escala, pois todas mostram os mesmos detalhes'], 0, 'Escala grande (denominador pequeno) mostra área pequena com muitos detalhes.']],
        },
        {
            'id': 'coordenadas-fusos', 'icone': '🕐',
            'titulo': 'Coordenadas e fusos horários',
            'abre': 'Latitude e longitude dão o "endereço" de qualquer ponto da Terra, e a longitude também explica por que é dia aqui e noite no Japão. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Localizar e marcar o tempo', 'itens': [
                ['latitude', '↕️', 'Latitude', 'Distância em graus até a <b>Linha do Equador</b>, de 0° a 90° Norte ou Sul. Medida pelos <b>paralelos</b>, linhas horizontais.'],
                ['longitude', '↔️', 'Longitude', 'Distância em graus até o <b>Meridiano de Greenwich</b>, de 0° a 180° Leste ou Oeste. Medida pelos <b>meridianos</b>, linhas que vão de polo a polo.'],
                ['linhas', '🌐', 'Linhas importantes', 'Equador (0°), trópicos de <b>Câncer</b> (≈23°27\' N) e de <b>Capricórnio</b> (≈23°27\' S, passa por São Paulo) e círculos polares. O Brasil é cortado pelo Equador e pelo Trópico de Capricórnio.'],
                ['fuso', '🕐', 'Fuso horário', 'A Terra gira 360° em 24 horas: <b>15° por hora</b>. Cada faixa de 15° de longitude é um fuso.'],
                ['leste-oeste', '☀️', 'Leste adianta, oeste atrasa', 'O Sol "nasce" a leste. Então, quanto mais a <b>leste</b>, mais <b>adiantado</b> o horário; quanto mais a <b>oeste</b>, mais <b>atrasado</b>.'],
                ['brasil', '🇧🇷', 'Fusos do Brasil', 'O Brasil tem <b>4 fusos</b>: Fernando de Noronha (−2 h em relação a Greenwich), Brasília (−3 h), Amazonas e Mato Grosso (−4 h) e Acre (−5 h).'],
                ['data', '📅', 'Linha Internacional de Data', 'Fica perto do meridiano de 180°. Quem a cruza para oeste ganha um dia no calendário; para leste, perde.']]},
            'blocos': [
                ['O endereço de um lugar', [
                    'Com a <b>latitude</b> (norte ou sul do Equador) e a <b>longitude</b> (leste ou oeste de Greenwich), qualquer ponto da Terra tem um par de coordenadas único. É isso que o GPS do celular usa.']],
                ['A conta dos fusos', [
                    'Divida a diferença de longitude por 15 para achar a diferença de horas. Depois, pense: o lugar fica a leste (horário adiantado) ou a oeste (horário atrasado)? Ex.: Londres está 3 horas à frente de Brasília. Quando é meio-dia em Brasília, são 15 h em Londres.']],
                ['Por que os fusos existem', [
                    'Antes das ferrovias, cada cidade usava a hora do Sol local. Com trens e telégrafos, foi preciso padronizar. Em 1884, Greenwich (Inglaterra) virou o meridiano de referência, e o mundo foi dividido em fusos de 15°. As fronteiras dos fusos, porém, seguem os limites dos países e estados.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: calculando o horário em outro lugar', 'passos': [
                [2600, 'É meio-dia em Brasília (fuso −3).', '🇧🇷', '12 h'],
                [2600, 'Tóquio fica no fuso +9: 12 fusos a leste.', '➡️', '+12 fusos'],
                [2800, 'Leste adianta: 12 h + 12 h = 24 h.', '🧮', '+12 h'],
                [2800, 'Em Tóquio já é meia-noite.', '🇯🇵', '0 h']],
                'fecho': 'leste adianta, oeste atrasa'},
            'enem': [
                '<b>15° = 1 hora.</b> Divida a diferença de longitude por 15.',
                '<b>Leste adianta, oeste atrasa.</b> Desenhe uma seta para não errar o sentido.',
                'O Brasil tem <b>4 fusos</b>; Brasília é −3 h em relação a Greenwich (sem horário de verão).',
                'Questões de voo pedem horário de chegada: some o tempo de viagem e depois ajuste o fuso.'],
            'perguntas': [
                ['Uma cidade A está 45° a leste de uma cidade B. Se em B são 10 h, em A são:', ['7 h', '13 h', '10 h e 45 min'], 1, '45 ÷ 15 = 3 horas. A está a leste, então está adiantada: 10 + 3 = 13 h.'],
                ['A latitude de um lugar indica sua distância, em graus:', ['até a Linha do Equador', 'até o Meridiano de Greenwich', 'até o Polo Norte'], 0, 'Latitude é medida a partir do Equador; longitude, a partir de Greenwich.']],
        },
        {
            'id': 'projecoes-cartograficas', 'icone': '🗺️',
            'titulo': 'Projeções cartográficas',
            'abre': 'Transformar uma esfera em um papel plano sempre causa distorção. Cada projeção escolhe o que vai deformar, e essa escolha também é política. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Existe uma projeção que representa a Terra no plano sem nenhuma distorção.', False, 'Mito. Toda projeção distorce algo: área, forma, distância ou direção. Só o globo não distorce.'],
                ['Na projeção de Mercator, a Groenlândia parece quase do tamanho da América do Sul.', True, 'Verdade. Mercator conserva as formas, mas aumenta muito as áreas perto dos polos. Na realidade, a América do Sul é cerca de 8 vezes maior.'],
                ['A projeção de Mercator foi criada para a navegação.', True, 'Verdade. Ela mantém os ângulos (é conforme), o que ajudava os navegadores a traçar rotas no século XVI.'],
                ['A projeção de Peters mantém as proporções das áreas, mas deforma as formas dos continentes.', True, 'Verdade. É equivalente: os países do Sul aparecem com o tamanho proporcional correto, mas "esticados".'],
                ['Colocar a Europa no centro e o norte em cima é a única forma correta de fazer um mapa.', False, 'Mito. É uma convenção. Mapas com o sul em cima ou centrados no Pacífico também são corretos e mostram outros pontos de vista.'],
                ['Projeção azimutal (plana) é muito usada para representar regiões polares.', True, 'Verdade. O plano toca a Terra em um ponto, geralmente um polo, e é usada também no símbolo da ONU.']]},
            'blocos': [
                ['Três jeitos de projetar', [
                    'Imagine uma luz dentro do globo projetando os continentes numa superfície: num <b>cilindro</b> (projeção cilíndrica, como Mercator e Peters), num <b>cone</b> (cônica, boa para latitudes médias) ou num <b>plano</b> (azimutal ou plana, boa para os polos).']],
                ['O que cada uma preserva', [
                    '<b>Conformes</b> mantêm as formas e os ângulos, mas distorcem as áreas (Mercator). <b>Equivalentes</b> mantêm a proporção das áreas, mas distorcem as formas (Peters). <b>Equidistantes</b> mantêm as distâncias a partir de um ponto. <b>Afiláticas</b>, como a de Robinson, não preservam nada perfeitamente, mas diminuem todas as distorções.']],
                ['Mapa também é poder', [
                    'A projeção de Mercator, com a Europa no centro e no alto e o hemisfério sul encolhido, foi usada por séculos e reforçou uma visão <b>eurocêntrica</b> do mundo. Arno Peters propôs sua projeção em 1973 justamente para valorizar os países do Sul.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: Mercator e Peters', 'passos': [
                [2600, 'A Terra é uma esfera; o papel é plano.', '🌍', 'esfera'],
                [2600, 'Mercator mantém as formas, mas aumenta as áreas perto dos polos.', '🗺️', 'Mercator'],
                [2800, 'A Europa parece maior do que é, e o Sul parece menor.', '📏', 'distorção'],
                [2800, 'Peters mantém as áreas e mostra o Sul no tamanho certo.', '🌎', 'Peters']],
                'fecho': 'toda projeção escolhe o que distorcer'},
            'enem': [
                '<b>Mercator = conforme</b> (formas certas, áreas erradas). <b>Peters = equivalente</b> (áreas certas, formas erradas).',
                'O ENEM cobra a dimensão <b>política</b> dos mapas: eurocentrismo e visões de mundo.',
                'Nenhuma projeção é perfeita: o único modelo sem distorção é o <b>globo</b>.',
                'Cilíndrica, cônica e azimutal: saiba qual superfície cada uma usa.'],
            'perguntas': [
                ['A projeção de Mercator é criticada por:', ['aumentar as áreas das regiões próximas aos polos, favorecendo uma visão eurocêntrica', 'deformar as formas dos continentes', 'ser usada apenas em mapas de cidades'], 0, 'Mercator conserva as formas, mas exagera as áreas nas altas latitudes, onde fica a Europa.'],
                ['Uma projeção equivalente, como a de Peters, preserva:', ['as formas dos continentes', 'a proporção entre as áreas', 'as distâncias entre todos os pontos'], 1, 'As projeções equivalentes mantêm as áreas proporcionais, mas distorcem as formas.']],
        },
        {
            'id': 'sensoriamento', 'icone': '🛰️',
            'titulo': 'Sensoriamento remoto e GPS',
            'abre': 'Satélites fotografam a Terra todos os dias. Com essas imagens, o Brasil vigia o desmatamento, prevê o tempo e orienta o agronegócio. Toque em cada tecnologia para ver para que ela serve.',
            'cena': {'tipo': 'partes', 'titulo': 'Geotecnologias', 'itens': [
                ['sensoriamento', '🛰️', 'Sensoriamento remoto', 'Obter informações sobre a superfície <b>à distância</b>, por satélites, aviões ou drones, sem contato com o lugar.'],
                ['imagem', '🖼️', 'Imagens de satélite', 'Sensores captam a luz visível e outras faixas, como o infravermelho. Vegetação, água e cidades refletem a radiação de jeitos diferentes, e isso permite distingui-las.'],
                ['gps', '📍', 'GPS (GNSS)', 'Sistema de satélites que calcula a <b>posição</b> (latitude, longitude e altitude) de um receptor, como o celular, usando o sinal de pelo menos 4 satélites.'],
                ['sig', '🗂️', 'SIG', 'Sistemas de Informação Geográfica: programas que cruzam mapas e dados (população, relevo, estradas) em camadas para tomar decisões.'],
                ['deter', '🌳', 'DETER e PRODES', 'Programas do <b>INPE</b> que usam satélites para monitorar o <b>desmatamento</b> da Amazônia: o DETER emite alertas quase diários; o PRODES mede a taxa anual.'],
                ['clima', '🌦️', 'Previsão do tempo', 'Satélites meteorológicos acompanham nuvens, frentes frias e furacões.'],
                ['agro', '🚜', 'Agricultura de precisão', 'Imagens e GPS orientam máquinas para aplicar adubo e água só onde é preciso.']]},
            'blocos': [
                ['Ver sem estar lá', [
                    'O <b>sensoriamento remoto</b> mudou a forma de conhecer o território. Um país grande como o Brasil não teria como fiscalizar a Amazônia só por terra. Com os satélites, é possível ver onde a floresta está sendo derrubada quase em tempo real.']],
                ['Como o satélite "enxerga"', [
                    'Cada superfície reflete a radiação do Sol de um jeito: a vegetação saudável reflete muito <b>infravermelho</b>; a água absorve quase tudo. Combinando faixas, os técnicos montam imagens em "falsa cor", em que a mata aparece em vermelho, por exemplo.']],
                ['Tecnologia e poder', [
                    'As geotecnologias servem para planejar cidades, prevenir desastres e proteger florestas, mas também para fins militares e comerciais. O GPS, por exemplo, nasceu como sistema militar dos EUA. Ter satélites próprios é uma questão de <b>soberania</b>.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: do satélite ao alerta de desmatamento', 'passos': [
                [2600, 'O satélite passa sobre a Amazônia e capta imagens.', '🛰️', 'imagem'],
                [2600, 'O INPE compara com as imagens anteriores.', '💻', 'comparação'],
                [2800, 'Uma área nova sem floresta gera um alerta.', '🚨', 'alerta'],
                [2800, 'Os fiscais vão até o local.', '🚁', 'fiscalização']],
                'fecho': 'monitoramento do desmatamento'},
            'enem': [
                '<b>Sensoriamento remoto</b> = obter informação sem contato. O ENEM associa ao monitoramento ambiental.',
                'O <b>INPE</b> e os sistemas DETER e PRODES aparecem em questões sobre a Amazônia.',
                'O <b>GPS</b> calcula a posição usando sinais de vários satélites.',
                'Fique atento a imagens com <b>falsa cor</b>: leia a legenda antes de concluir.'],
            'perguntas': [
                ['O sensoriamento remoto é definido como:', ['a obtenção de informações sobre a superfície terrestre sem contato direto, por satélites ou aviões', 'o trabalho de campo com bússola e régua', 'a contagem da população casa a casa'], 0, 'Sensoriamento remoto é captar dados à distância, por sensores em satélites, aviões ou drones.'],
                ['No Brasil, os satélites são muito usados para:', ['monitorar o desmatamento da Amazônia', 'substituir todos os mapas em papel', 'impedir a chuva em áreas urbanas'], 0, 'O INPE monitora o desmatamento com sistemas como o DETER e o PRODES.']],
        },
    ],
    'teste': [
        ['Um mapa tem escala 1 : 100.000. Uma estrada de 5 cm no mapa tem, na realidade:', ['500 m', '5 km', '50 km'], 1, '5 × 100.000 = 500.000 cm = 5 km.'],
        ['Entre as escalas 1 : 10.000 e 1 : 1.000.000, a maior é:', ['1 : 10.000, pois mostra mais detalhes de uma área menor', '1 : 1.000.000, pois tem o número maior', 'as duas são iguais'], 0, 'A escala é uma fração: 1/10.000 é maior que 1/1.000.000.'],
        ['Em um mapa topográfico, curvas de nível muito próximas indicam:', ['terreno plano', 'terreno íngreme', 'presença de rios'], 1, 'Muitas curvas num espaço curto significam grande variação de altitude: declive acentuado.'],
        ['A longitude de um lugar é medida a partir:', ['da Linha do Equador', 'do Meridiano de Greenwich', 'do Trópico de Capricórnio'], 1, 'A longitude vai de 0° a 180° a leste ou a oeste de Greenwich.'],
        ['Cada fuso horário corresponde a:', ['15° de longitude', '15° de latitude', '1° de longitude'], 0, 'A Terra gira 360° em 24 horas: 360 ÷ 24 = 15° por hora.'],
        ['Se em Brasília (fuso −3) são 9 h, no Acre (fuso −5) são:', ['7 h', '11 h', '9 h'], 0, 'O Acre está 2 fusos a oeste, então está 2 horas atrasado.'],
        ['A projeção de Peters é chamada de equivalente porque:', ['preserva a proporção das áreas', 'preserva as formas dos continentes', 'coloca a Europa no centro'], 0, 'Peters mantém as áreas proporcionais e mostra os países do Sul no tamanho correto.'],
        ['Uma crítica comum à projeção de Mercator é que ela:', ['reforça uma visão eurocêntrica ao ampliar as áreas próximas aos polos', 'foi criada apenas para mapas de cidades', 'não pode ser usada na navegação'], 0, 'A Europa aparece maior e mais central, e o Sul aparece encolhido.'],
        ['O GPS determina a localização de um receptor usando:', ['sinais de satélites', 'a posição das estrelas', 'bússolas instaladas nas estradas'], 0, 'O receptor calcula a posição a partir dos sinais de vários satélites.'],
        ['Programas como o DETER, do INPE, usam imagens de satélite para:', ['monitorar o desmatamento', 'medir a população das cidades', 'controlar o trânsito'], 0, 'O DETER emite alertas de desmatamento na Amazônia a partir de imagens de satélite.'],
    ],
}, {
    'id': 'geo2', 'numero': 2, 'nome': 'Relevo, solos e recursos', 'sobre': 'Placas tectônicas, formas do relevo, erosão e minérios: o "chão" da Geografia.',
    'aulas': [
        {
            'id': 'estrutura-terra', 'icone': '🌋',
            'titulo': 'Estrutura da Terra e placas tectônicas',
            'abre': 'A crosta onde vivemos é uma casca fina, quebrada em placas que se movem alguns centímetros por ano. Esse movimento cria montanhas, vulcões e terremotos. Toque em cada parte.',
            'cena': {'tipo': 'partes', 'titulo': 'Por dentro e por fora da Terra', 'itens': [
                ['crosta', '🥚', 'Crosta', 'A camada mais externa e fina: de 5 a 70 km. A crosta <b>oceânica</b> é mais fina e densa; a <b>continental</b>, mais espessa.'],
                ['manto', '🔥', 'Manto', 'Camada de rochas muito quentes, em parte pastosas (o magma). As <b>correntes de convecção</b> no manto movem as placas.'],
                ['nucleo', '⚙️', 'Núcleo', 'O centro da Terra, de ferro e níquel. O externo é líquido e gera o campo magnético; o interno é sólido.'],
                ['divergente', '↔️', 'Limite divergente', 'Placas se <b>afastam</b> e surge crosta nova. É o caso da dorsal no meio do Atlântico, que afasta a América da África.'],
                ['convergente', '➡️⬅️', 'Limite convergente', 'Placas se <b>chocam</b>. Formam cordilheiras (Andes, Himalaia), vulcões e terremotos fortes. Quando uma placa afunda sob a outra, é a <b>subducção</b>.'],
                ['transformante', '⇅', 'Limite transformante', 'Placas <b>deslizam</b> lado a lado, como na falha de San Andreas, nos EUA. Causa terremotos.'],
                ['brasil', '🇧🇷', 'E o Brasil?', 'O Brasil fica no <b>meio da Placa Sul-Americana</b>, longe das bordas. Por isso não tem vulcões ativos e os terremotos são raros e fracos.']]},
            'blocos': [
                ['Uma Terra em camadas', [
                    'A Terra tem <b>crosta</b>, <b>manto</b> e <b>núcleo</b>. A crosta e a parte de cima do manto formam a <b>litosfera</b>, que é dividida em placas tectônicas. Essas placas "flutuam" sobre a parte mais pastosa do manto.']],
                ['Continentes que se movem', [
                    'Há cerca de 200 milhões de anos, os continentes formavam um só, a <b>Pangeia</b>. A teoria da <b>deriva continental</b>, de Alfred Wegener, notou que o contorno da América do Sul se encaixa no da África. Hoje a tectônica de placas explica esse movimento.']],
                ['Terremotos e tsunamis', [
                    'Nas bordas das placas, a energia acumulada é liberada de repente: são os <b>terremotos</b>. Quando acontecem no fundo do mar, podem formar <b>tsunamis</b>. Países como Japão, Chile e Indonésia ficam no <b>Círculo de Fogo do Pacífico</b>, a área de mais vulcões e terremotos do planeta.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: da Pangeia ao mundo de hoje', 'passos': [
                [2600, 'Há uns 200 milhões de anos, os continentes formavam a Pangeia.', '🌍', 'Pangeia'],
                [2600, 'Correntes no manto empurram as placas.', '🔥', 'convecção'],
                [2800, 'A América do Sul e a África se afastam: nasce o Atlântico.', '↔️', 'Atlântico'],
                [2800, 'O movimento continua hoje, alguns centímetros por ano.', '📏', 'hoje']],
                'fecho': 'deriva continental'},
            'enem': [
                'O Brasil tem poucos terremotos porque está no <b>centro da placa</b>, longe das bordas.',
                'Limites <b>convergentes</b> formam cordilheiras, como os Andes; <b>divergentes</b> criam crosta nova, como no meio do Atlântico.',
                'O <b>Círculo de Fogo do Pacífico</b> concentra vulcões e terremotos.',
                'O encaixe entre América do Sul e África é a prova clássica da <b>deriva continental</b>.'],
            'perguntas': [
                ['O Brasil quase não tem terremotos fortes porque:', ['está localizado no centro da Placa Sul-Americana, longe dos limites entre placas', 'não tem placas tectônicas sob o seu território', 'tem clima tropical'], 0, 'Os terremotos fortes acontecem nas bordas das placas, e o Brasil fica no meio de uma.'],
                ['A Cordilheira dos Andes se formou pelo:', ['afastamento entre placas tectônicas', 'choque entre placas, com subducção da placa oceânica', 'deslizamento lateral de placas'], 1, 'A Placa de Nazca afunda sob a Placa Sul-Americana, dobrando a crosta e formando os Andes.']],
        },
        {
            'id': 'relevo-brasileiro', 'icone': '⛰️',
            'titulo': 'Relevo e agentes do relevo',
            'abre': 'O relevo é moldado por forças de dentro da Terra, que levantam, e de fora, que desgastam. No Brasil, predominam terrenos antigos e desgastados. Toque em cada forma e em cada agente.',
            'cena': {'tipo': 'partes', 'titulo': 'Formas e agentes', 'itens': [
                ['internos', '🌋', 'Agentes internos', 'Vêm de dentro da Terra: <b>tectonismo</b> (movimento das placas, dobras e falhas), <b>vulcanismo</b> e <b>terremotos</b>. Eles constroem o relevo.'],
                ['externos', '💧', 'Agentes externos', 'Atuam na superfície: <b>chuva</b>, rios, vento, mar, gelo, variação de temperatura e seres vivos. Eles desgastam e transportam: é o <b>intemperismo</b> e a <b>erosão</b>.'],
                ['planalto', '🏔️', 'Planalto', 'Superfície elevada onde a <b>erosão</b> predomina sobre a sedimentação. É a forma mais comum no Brasil.'],
                ['planicie', '🌾', 'Planície', 'Superfície plana e baixa onde a <b>sedimentação</b> predomina: os sedimentos se acumulam. Ex.: Planície do Pantanal e trechos da Amazônia.'],
                ['depressao', '⬇️', 'Depressão', 'Área mais baixa que as vizinhas. No Brasil são <b>depressões relativas</b>, acima do nível do mar, como a Depressão Sertaneja.'],
                ['montanhas', '⛰️', 'Montanhas', 'O Brasil <b>não tem cordilheiras jovens</b>: as "serras" brasileiras, como a Serra do Mar, são bordas de planaltos antigos. O ponto mais alto é o <b>Pico da Neblina</b> (AM), com cerca de 2.995 m.'],
                ['ross', '🗺️', 'Classificação de Ross', 'Jurandyr Ross (1989) dividiu o relevo brasileiro em <b>planaltos, planícies e depressões</b>, usando imagens de radar do projeto RADAM.']]},
            'blocos': [
                ['Forças que constroem e forças que desgastam', [
                    'Os <b>agentes internos</b> (endógenos) levantam montanhas e criam falhas. Os <b>agentes externos</b> (exógenos) quebram as rochas (intemperismo), carregam os pedaços (erosão) e os depositam em áreas baixas (sedimentação). O relevo que vemos é o resultado dessa disputa.']],
                ['Um relevo antigo', [
                    'A maior parte do território brasileiro está sobre <b>estruturas geológicas antigas</b>: escudos cristalinos e bacias sedimentares. Sem choques recentes de placas, o relevo foi sendo desgastado por milhões de anos. Por isso as altitudes são modestas: a maior parte do país está abaixo de 900 m.']],
                ['Relevo e ocupação', [
                    'O relevo influencia onde as pessoas moram, por onde passam as estradas e onde há usinas hidrelétricas (rios de planalto têm quedas d\'água). Em encostas íngremes, como as da Serra do Mar, a ocupação aumenta o risco de <b>deslizamentos</b>.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: do planalto à planície', 'passos': [
                [2600, 'A chuva e a variação de temperatura quebram as rochas do planalto.', '🌧️', 'intemperismo'],
                [2600, 'Os rios carregam os fragmentos.', '🏞️', 'erosão'],
                [2800, 'Nas áreas baixas, os sedimentos se acumulam.', '🏖️', 'sedimentação'],
                [2800, 'Assim se formam as planícies.', '🌾', 'planície']],
                'fecho': 'erosão no alto, sedimentação embaixo'},
            'enem': [
                '<b>Planalto</b>: erosão predomina. <b>Planície</b>: sedimentação predomina. A diferença não é só a altitude.',
                'O Brasil não tem dobramentos modernos (cordilheiras jovens): seu relevo é <b>antigo e desgastado</b>.',
                'A ocupação de <b>encostas</b> e de várzeas aumenta o risco de deslizamentos e enchentes.',
                'Saiba diferenciar <b>intemperismo</b> (quebrar a rocha) de <b>erosão</b> (transportar o material).'],
            'perguntas': [
                ['A planície é a forma de relevo em que:', ['a erosão predomina sobre a sedimentação', 'a sedimentação predomina sobre a erosão', 'há vulcões ativos'], 1, 'Nas planícies, os sedimentos trazidos de áreas mais altas se acumulam.'],
                ['As altitudes modestas do relevo brasileiro se explicam:', ['pela grande quantidade de vulcões', 'pela antiguidade das estruturas geológicas, desgastadas por milhões de anos de erosão', 'pela falta de chuvas'], 1, 'Sem dobramentos recentes, o relevo brasileiro foi rebaixado pela erosão ao longo do tempo.']],
            'nota': 'A altitude do Pico da Neblina foi atualizada pelo IBGE em 2016 para cerca de 2.995 m.',
        },
        {
            'id': 'solos-erosao', 'icone': '🟫',
            'titulo': 'Solos e erosão',
            'abre': 'O solo leva milhares de anos para se formar e pode ser perdido em poucas chuvas. Diga se cada frase é mito ou verdade e descubra como evitar que ele vá embora.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['O solo se forma a partir da decomposição das rochas, com ajuda do clima e dos seres vivos.', True, 'Verdade. É o intemperismo: a rocha-mãe é quebrada e alterada, e a matéria orgânica se mistura a ela.'],
                ['Os solos tropicais, por causa das chuvas, são sempre muito férteis.', False, 'Mito. As chuvas fortes "lavam" os nutrientes (lixiviação). Muitos solos tropicais são ácidos e pobres, como os do Cerrado.'],
                ['A retirada da vegetação acelera a erosão.', True, 'Verdade. Sem as raízes e a cobertura das folhas, a chuva bate direto no solo e arrasta a camada fértil.'],
                ['Voçorocas são grandes buracos causados pela erosão da água.', True, 'Verdade. Começam como sulcos e podem virar crateras de dezenas de metros.'],
                ['Plantar seguindo as curvas de nível aumenta a erosão.', False, 'Mito. O plantio em curvas de nível e os terraços diminuem a velocidade da água e reduzem a erosão.'],
                ['O assoreamento é o acúmulo de sedimentos no leito dos rios.', True, 'Verdade. A terra levada pela erosão se deposita nos rios, que ficam rasos e transbordam com mais facilidade.']]},
            'blocos': [
                ['Como o solo se forma', [
                    'O solo nasce da <b>rocha-mãe</b>, quebrada pelo <b>intemperismo</b> físico (calor e frio, raízes) e químico (água, que dissolve e transforma minerais). Com o tempo, ele ganha camadas, os <b>horizontes</b>, e a camada de cima recebe matéria orgânica.']],
                ['Solos tropicais', [
                    'No clima quente e úmido do Brasil, o intemperismo é intenso, e os solos são profundos. Mas a chuva forte leva os nutrientes para baixo (<b>lixiviação</b>), e muitos solos ficam ácidos. No Cerrado, a agricultura só cresceu depois da <b>calagem</b> (adição de calcário) e de pesquisas da Embrapa.',
                    'Há exceções férteis, como a <b>terra roxa</b> (do basalto, no Paraná e em São Paulo, onde o café se expandiu) e o <b>massapê</b> (no litoral do Nordeste, base da cana colonial).']],
                ['Erosão e como evitar', [
                    'A <b>erosão</b> leva embora a camada fértil e forma ravinas e <b>voçorocas</b>. A terra vai parar nos rios e causa <b>assoreamento</b>. Para evitar: manter a vegetação, fazer plantio em <b>curvas de nível</b> e terraços, usar plantio direto (sem revirar o solo) e rotação de culturas.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: do desmatamento ao assoreamento', 'passos': [
                [2600, 'A vegetação é retirada.', '🪓', 'desmatamento'],
                [2600, 'A chuva bate direto no solo e arrasta a terra.', '🌧️', 'erosão'],
                [2800, 'A terra se acumula no fundo do rio.', '🏞️', 'assoreamento'],
                [2800, 'O rio fica raso e transborda nas chuvas.', '🌊', 'enchentes']],
                'fecho': 'proteger o solo protege os rios'},
            'enem': [
                'A cadeia mais cobrada: <b>desmatamento → erosão → assoreamento → enchentes</b>.',
                '<b>Lixiviação</b>: a chuva lava os nutrientes. Por isso muitos solos tropicais são pobres.',
                'Técnicas de conservação: <b>curvas de nível</b>, terraceamento, plantio direto, mata ciliar.',
                '<b>Terra roxa</b> (café) e <b>massapê</b> (cana) ligam o solo à história da ocupação do Brasil.'],
            'perguntas': [
                ['O assoreamento de um rio pode ser causado:', ['pela erosão das margens desmatadas, que leva sedimentos para o leito', 'pelo aumento da vegetação nas margens', 'pela diminuição das chuvas'], 0, 'Sem a mata ciliar, a terra das margens é levada para o rio, que fica mais raso.'],
                ['Uma técnica que reduz a erosão em áreas agrícolas é:', ['o plantio morro abaixo', 'o plantio em curvas de nível', 'a queimada da palha'], 1, 'Plantar acompanhando as curvas de nível diminui a velocidade da água da chuva.']],
        },
        {
            'id': 'recursos-minerais', 'icone': '⛏️',
            'titulo': 'Recursos minerais e mineração',
            'abre': 'O Brasil é um dos maiores produtores de minério de ferro do mundo, e a mineração traz dinheiro, mas também tragédias como Mariana e Brumadinho. Toque em cada recurso e em cada impacto.',
            'cena': {'tipo': 'partes', 'titulo': 'Riqueza do subsolo', 'itens': [
                ['ferro', '🔩', 'Minério de ferro', 'O principal minério exportado pelo Brasil. As maiores reservas ficam no <b>Quadrilátero Ferrífero</b> (MG) e em <b>Carajás</b> (PA).'],
                ['bauxita', '🥫', 'Bauxita (alumínio)', 'Extraída sobretudo no <b>Pará</b>. Transformar bauxita em alumínio gasta muita energia elétrica.'],
                ['petroleo', '🛢️', 'Petróleo e pré-sal', 'O <b>pré-sal</b>, descoberto em 2006, fica em águas profundas do litoral de SP, RJ e ES, sob uma camada de sal. Hoje é responsável pela maior parte da produção brasileira.'],
                ['ouro', '🪙', 'Ouro e garimpo', 'O garimpo ilegal na Amazônia, como na <b>Terra Indígena Yanomami</b>, contamina rios com <b>mercúrio</b> e ameaça os povos indígenas.'],
                ['exportacao', '🚢', 'Exportação', 'O Brasil exporta minério bruto (commodity), com pouco valor agregado, e importa produtos industrializados.'],
                ['barragens', '🧱', 'Barragens de rejeitos', 'A lama que sobra da mineração fica em barragens. O rompimento em <b>Mariana</b> (2015) e em <b>Brumadinho</b> (2019), em Minas, matou centenas de pessoas e destruiu rios.'],
                ['impactos', '🌳', 'Outros impactos', 'Desmatamento, contaminação da água, poeira, conflitos com comunidades e mudança da paisagem.']]},
            'blocos': [
                ['Um país mineral', [
                    'O subsolo brasileiro é rico porque tem terrenos muito antigos (escudos cristalinos), onde se formaram minérios metálicos como <b>ferro</b>, manganês, ouro e bauxita. Nas <b>bacias sedimentares</b>, mais recentes, ficam o petróleo, o gás e o carvão.']],
                ['Commodities e dependência', [
                    'Minério de ferro e petróleo estão entre os produtos que o Brasil mais exporta, principalmente para a <b>China</b>. Por serem <b>commodities</b>, os preços variam muito no mercado internacional, e exportar matéria-prima rende menos do que vender produtos industrializados.']],
                ['O preço das tragédias', [
                    'Em <b>Mariana</b> (2015), a lama de uma barragem de rejeitos destruiu distritos e chegou ao mar pelo rio Doce, no maior desastre ambiental do país. Em <b>Brumadinho</b> (2019), o rompimento de outra barragem matou cerca de 270 pessoas. Os casos levaram a leis mais rígidas sobre barragens.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: da mina ao rio', 'passos': [
                [2600, 'O minério é extraído e lavado.', '⛏️', 'extração'],
                [2600, 'A lama que sobra vai para uma barragem de rejeitos.', '🧱', 'barragem'],
                [2800, 'Se a barragem se rompe, a lama desce pelo vale.', '💥', 'rompimento'],
                [2800, 'Rios, casas e vidas são atingidos.', '🏞️', 'desastre']],
                'fecho': 'Mariana (2015) e Brumadinho (2019)'},
            'enem': [
                '<b>Mariana</b> e <b>Brumadinho</b> são cobradas como desastres socioambientais, com impacto em rios e comunidades.',
                'O Brasil exporta <b>commodities</b> (minério bruto), com pouco valor agregado.',
                'O <b>garimpo ilegal</b> usa mercúrio, que contamina rios, peixes e pessoas.',
                'Minérios metálicos ficam em escudos cristalinos; <b>petróleo</b> fica em bacias sedimentares.'],
            'perguntas': [
                ['O rompimento das barragens de Mariana (2015) e Brumadinho (2019) está ligado:', ['à mineração de ferro em Minas Gerais', 'à produção de petróleo no pré-sal', 'ao garimpo de ouro no Pará'], 0, 'As duas barragens guardavam rejeitos da mineração de ferro.'],
                ['O garimpo ilegal na Amazônia causa contaminação principalmente por:', ['mercúrio, usado para separar o ouro', 'sal, vindo do pré-sal', 'calcário, usado na agricultura'], 0, 'O mercúrio se acumula nos rios e nos peixes e afeta a saúde de indígenas e ribeirinhos.']],
        },
    ],
    'teste': [
        ['A camada da Terra onde ocorrem as correntes de convecção que movem as placas é:', ['a crosta', 'o manto', 'o núcleo interno'], 1, 'As correntes no manto, muito quente e em parte pastoso, deslocam as placas.'],
        ['Um limite divergente entre placas tectônicas é aquele em que as placas:', ['se afastam, formando crosta nova', 'se chocam, formando cordilheiras', 'deslizam lado a lado'], 0, 'No meio do Atlântico, as placas se afastam e o magma forma crosta nova.'],
        ['O Círculo de Fogo do Pacífico é conhecido por:', ['concentrar vulcões e terremotos', 'ter as maiores planícies do mundo', 'não ter placas tectônicas'], 0, 'Ele acompanha as bordas de várias placas ao redor do Pacífico.'],
        ['No planalto, em comparação com a planície:', ['a erosão predomina sobre a sedimentação', 'a sedimentação predomina sobre a erosão', 'não há atuação da água'], 0, 'Nos planaltos, o material é retirado; nas planícies, ele se acumula.'],
        ['O relevo brasileiro tem altitudes modestas porque:', ['é formado por estruturas antigas, muito desgastadas pela erosão', 'fica numa área de choque entre placas', 'não sofre ação das chuvas'], 0, 'Sem dobramentos modernos, o relevo foi rebaixado ao longo de milhões de anos.'],
        ['A lixiviação, comum em solos tropicais, é:', ['a lavagem dos nutrientes do solo pela água da chuva', 'o acúmulo de sal na superfície', 'a formação de rochas vulcânicas'], 0, 'As chuvas intensas carregam os nutrientes para camadas profundas, empobrecendo o solo.'],
        ['A sequência que mostra o impacto do desmatamento das margens de um rio é:', ['desmatamento → erosão → assoreamento → enchentes', 'assoreamento → desmatamento → chuva → seca', 'enchente → erosão → reflorestamento → assoreamento'], 0, 'Sem mata ciliar, a terra das margens vai para o rio, que fica raso e transborda.'],
        ['A terra roxa, muito fértil, foi importante para a expansão:', ['do café no Paraná e em São Paulo', 'da cana no litoral do Nordeste', 'da borracha na Amazônia'], 0, 'A terra roxa, originada do basalto, favoreceu as lavouras de café.'],
        ['O Quadrilátero Ferrífero (MG) e Carajás (PA) são importantes áreas de extração de:', ['minério de ferro', 'petróleo', 'carvão mineral'], 0, 'As duas regiões concentram as maiores reservas de ferro do Brasil.'],
        ['O pré-sal é uma camada de:', ['petróleo e gás em águas profundas, sob uma camada de sal', 'minério de ferro no Pará', 'sal de cozinha no Nordeste'], 0, 'O pré-sal fica no litoral do Sudeste, a mais de 5 mil metros de profundidade em alguns pontos.'],
    ],
}]

# Geografia, Módulos 3 (Clima e água) e 4 (Biomas e meio ambiente). Ver gerar-aulas.py.
MATERIA = 'Geografia'
CHAVE = 'geografia'
ICONE = '🌎'

MODULOS = [{
    'id': 'geo3', 'numero': 3, 'nome': 'Clima e água', 'sobre': 'Tempo, clima, fenômenos como El Niño e ilha de calor, e as bacias hidrográficas.',
    'aulas': [
        {
            'id': 'clima-fatores', 'icone': '🌡️',
            'titulo': 'Fatores e elementos do clima',
            'abre': 'Tempo é o que acontece hoje; clima é o padrão de muitos anos. E o clima de um lugar depende de fatores como latitude, altitude e distância do mar. Toque em cada um.',
            'cena': {'tipo': 'partes', 'titulo': 'O que define o clima', 'itens': [
                ['tempo-clima', '🌤️', 'Tempo × clima', '<b>Tempo</b> é o estado da atmosfera num momento ("hoje está chovendo"). <b>Clima</b> é o comportamento médio ao longo de pelo menos 30 anos.'],
                ['elementos', '🌡️', 'Elementos', 'O que se mede: <b>temperatura</b>, <b>umidade</b>, <b>pressão atmosférica</b>, ventos e chuva.'],
                ['latitude', '🌐', 'Latitude', 'Perto do Equador, os raios do Sol chegam mais diretos: mais calor. Perto dos polos, chegam inclinados: mais frio.'],
                ['altitude', '🏔️', 'Altitude', 'Quanto mais alto, mais frio: a temperatura cai cerca de <b>0,6 °C a cada 100 m</b>. Por isso faz frio em Campos do Jordão.'],
                ['maritimidade', '🌊', 'Maritimidade × continentalidade', 'A água esquenta e esfria devagar. Perto do mar, a <b>amplitude térmica</b> é menor; no interior dos continentes, é maior.'],
                ['massas', '💨', 'Massas de ar', 'Grandes porções de ar com temperatura e umidade parecidas. No Brasil, a massa Equatorial continental traz chuva à Amazônia, e a Polar atlântica traz frio no inverno.'],
                ['relevo-correntes', '🌀', 'Relevo e correntes marítimas', 'Serras barram a umidade (chove de um lado e fica seco do outro). Correntes frias, como a de Humboldt, deixam o litoral do Peru e do Chile muito seco.']]},
            'blocos': [
                ['Tempo não é clima', [
                    'Uma semana fria não muda o clima de uma cidade. Clima é a média de décadas. Essa diferença aparece muito em questões e até nas discussões sobre aquecimento global: um inverno rigoroso não prova que o planeta não está esquentando.']],
                ['Por que a temperatura muda de um lugar para outro', [
                    'A <b>latitude</b> define quanta energia do Sol chega. A <b>altitude</b> faz o ar ficar mais rarefeito e frio. A <b>maritimidade</b> suaviza as temperaturas no litoral. Junte isso às <b>massas de ar</b> e ao <b>relevo</b>, e você explica a maior parte dos climas.']],
                ['Amplitude térmica', [
                    'É a diferença entre a maior e a menor temperatura num período. Desertos e áreas continentais têm amplitude enorme (dias muito quentes, noites frias), porque o ar seco não segura o calor. Cidades litorâneas têm amplitude pequena.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: subindo a serra', 'passos': [
                [2600, 'No litoral, ao nível do mar, faz 28 °C.', '🏖️', '0 m'],
                [2600, 'A cada 100 m de subida, a temperatura cai cerca de 0,6 °C.', '⬆️', '−0,6 °C/100 m'],
                [2800, 'A 1.000 m de altitude, já são uns 22 °C.', '🌲', '1.000 m'],
                [2800, 'A 1.600 m, como em Campos do Jordão, uns 18 °C.', '🏔️', '1.600 m']],
                'fecho': 'mais alto, mais frio'},
            'enem': [
                'Diferencie <b>tempo</b> (momento) de <b>clima</b> (média de décadas).',
                'Altitude: cerca de <b>−0,6 °C a cada 100 m</b>.',
                '<b>Maritimidade</b> diminui a amplitude térmica; <b>continentalidade</b> aumenta.',
                'Corrente fria de <b>Humboldt</b> explica o deserto do Atacama, no Chile.'],
            'perguntas': [
                ['A frase "Hoje está fazendo muito calor em Recife" se refere:', ['ao clima de Recife', 'ao tempo em Recife', 'à latitude de Recife'], 1, 'É o estado da atmosfera num momento: tempo. Clima é a média de muitos anos.'],
                ['Cidades litorâneas costumam ter amplitude térmica menor que as do interior por causa:', ['da maritimidade', 'da altitude', 'da poluição'], 0, 'O mar esquenta e esfria devagar, suavizando a variação de temperatura.']],
        },
        {
            'id': 'climas-brasil', 'icone': '☀️',
            'titulo': 'Climas do Brasil',
            'abre': 'Do calor úmido da Amazônia às geadas do Sul, o Brasil tem vários climas. Toque em cada um para ver onde ele fica e como é.',
            'cena': {'tipo': 'partes', 'titulo': 'Os climas brasileiros', 'itens': [
                ['equatorial', '🌧️', 'Equatorial', 'Na <b>Amazônia</b>: quente o ano todo (média de 25 a 27 °C) e muito chuvoso, com pouca amplitude térmica.'],
                ['tropical', '🌤️', 'Tropical', 'No Brasil Central (Cerrado): duas estações bem marcadas, <b>verão chuvoso</b> e <b>inverno seco</b>.'],
                ['semiarido', '🌵', 'Semiárido', 'No <b>Sertão nordestino</b>: quente, com chuvas poucas e irregulares (menos de 800 mm por ano) e secas prolongadas.'],
                ['litoraneo', '🏖️', 'Tropical litorâneo (atlântico)', 'No litoral do Nordeste ao Sudeste: quente e úmido, com chuvas trazidas pela massa Tropical atlântica.'],
                ['altitude', '🏔️', 'Tropical de altitude', 'Nas áreas altas do Sudeste (serras de SP, MG e RJ): temperaturas mais amenas, com geadas ocasionais no inverno.'],
                ['subtropical', '❄️', 'Subtropical', 'No <b>Sul</b>: as quatro estações são mais definidas, com inverno frio, geadas e até neve em áreas altas. Chuvas bem distribuídas.']]},
            'blocos': [
                ['Por que o Brasil é quente', [
                    'A maior parte do território fica na <b>zona intertropical</b>, entre os trópicos, onde chega muita energia do Sol. Só o Sul fica quase todo abaixo do Trópico de Capricórnio, com clima subtropical.']],
                ['A seca do Sertão', [
                    'O <b>semiárido</b> recebe pouca chuva por vários motivos: as massas úmidas chegam enfraquecidas, o planalto da Borborema barra parte da umidade do litoral e fenômenos como o El Niño podem piorar as secas. Isso, somado à concentração de terras e de água, gerou a chamada "indústria da seca".']],
                ['Clima e vida', [
                    'O clima ajuda a explicar a vegetação, a agricultura e até as festas. O inverno seco do Cerrado favorece queimadas; o verão chuvoso do Sudeste traz enchentes e deslizamentos nas cidades.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: por que chove pouco no Sertão', 'passos': [
                [2600, 'A umidade do Oceano Atlântico chega ao litoral e provoca chuvas.', '🌊', 'litoral'],
                [2600, 'O planalto da Borborema barra parte dessa umidade.', '⛰️', 'relevo'],
                [2800, 'No interior, as chuvas são poucas e irregulares.', '🌵', 'Sertão'],
                [2800, 'Em anos de El Niño, a seca pode ser ainda maior.', '☀️', 'seca']],
                'fecho': 'semiárido'},
            'enem': [
                '<b>Tropical</b> = verão chuvoso e inverno seco. É o clima mais cobrado.',
                '<b>Semiárido</b>: o problema não é só pouca chuva, mas chuva <b>irregular</b> e alta evaporação.',
                'A seca também é questão <b>social</b>: acesso à água e à terra ("indústria da seca").',
                'O <b>subtropical</b> do Sul tem as estações mais definidas e geadas.'],
            'perguntas': [
                ['O clima tropical, típico do Brasil Central, tem como característica:', ['chuvas bem distribuídas o ano todo', 'verão chuvoso e inverno seco', 'neve todos os invernos'], 1, 'É o clima de duas estações bem marcadas, típico do Cerrado.'],
                ['O semiárido nordestino caracteriza-se por:', ['chuvas escassas e irregulares, com secas prolongadas', 'temperaturas baixas o ano todo', 'chuvas intensas e constantes'], 0, 'O Sertão recebe menos de 800 mm de chuva por ano, mal distribuídos.']],
        },
        {
            'id': 'fenomenos-climaticos', 'icone': '🌀',
            'titulo': 'El Niño, ilha de calor e outros fenômenos',
            'abre': 'Algumas mudanças no tempo são naturais, como o El Niño; outras são criadas pelas cidades, como a ilha de calor. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['O El Niño é o aquecimento anormal das águas do Oceano Pacífico perto da América do Sul.', True, 'Verdade. Ele muda a circulação dos ventos e das chuvas em boa parte do mundo.'],
                ['No Brasil, o El Niño costuma trazer mais seca ao Norte e ao Nordeste e mais chuva ao Sul.', True, 'Verdade. É o efeito mais cobrado. A La Niña, que é o resfriamento do Pacífico, tende a fazer o contrário.'],
                ['A ilha de calor faz o centro das cidades ficar mais frio que a zona rural.', False, 'Mito. É o contrário: asfalto, concreto, prédios e pouca vegetação fazem o centro urbano ficar mais quente.'],
                ['A inversão térmica é mais comum no inverno e piora a poluição do ar.', True, 'Verdade. Uma camada de ar quente prende o ar frio e poluído junto ao chão.'],
                ['A chuva ácida é causada por gases poluentes, como o dióxido de enxofre.', True, 'Verdade. Esses gases reagem com a água da atmosfera e formam ácidos que caem com a chuva.'],
                ['O efeito estufa é sempre ruim e deveria ser eliminado.', False, 'Mito. O efeito estufa natural mantém a Terra habitável. O problema é a sua intensificação pelos gases emitidos pelas atividades humanas.']]},
            'blocos': [
                ['El Niño e La Niña', [
                    'O <b>El Niño</b> é o aquecimento das águas do Pacífico equatorial. Ele altera ventos e chuvas: no Brasil, costuma causar <b>secas no Norte e no Nordeste</b> e <b>chuvas fortes no Sul</b>. A <b>La Niña</b> é o resfriamento dessas águas e costuma ter efeitos contrários.']],
                ['Fenômenos urbanos', [
                    'Na <b>ilha de calor</b>, o centro da cidade fica mais quente que a periferia e o campo, por causa do asfalto, do concreto e da falta de árvores. Na <b>inversão térmica</b>, comum em manhãs frias de inverno, uma camada de ar quente impede o ar poluído de subir, e a poluição fica presa perto do chão.']],
                ['Poluição que vira chuva', [
                    'Fábricas e veículos que queimam combustíveis soltam óxidos de enxofre e de nitrogênio. Na atmosfera, eles formam ácidos, e a <b>chuva ácida</b> danifica florestas, lagos e monumentos, às vezes longe de onde a poluição foi produzida.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a inversão térmica', 'passos': [
                [2600, 'Normalmente, o ar quente perto do chão sobe e leva a poluição.', '⬆️', 'normal'],
                [2600, 'Numa manhã fria de inverno, o chão esfria o ar de baixo.', '❄️', 'ar frio'],
                [2800, 'Uma camada de ar quente fica por cima, como uma tampa.', '🟧', 'tampa'],
                [2800, 'A poluição fica presa perto do chão.', '😷', 'poluição']],
                'fecho': 'inversão térmica'},
            'enem': [
                '<b>El Niño</b>: seca no Norte e Nordeste, chuva no Sul. <b>La Niña</b>: em geral o contrário.',
                '<b>Ilha de calor</b> ≠ aquecimento global: é um fenômeno local, das cidades.',
                '<b>Inversão térmica</b> é natural, mas fica perigosa por causa da poluição.',
                'O <b>efeito estufa</b> é natural e necessário; o problema é a intensificação.'],
            'perguntas': [
                ['A ilha de calor urbana é causada principalmente:', ['pela substituição da vegetação por asfalto, concreto e prédios', 'pelo aumento das chuvas no centro das cidades', 'pela proximidade do mar'], 0, 'Materiais urbanos absorvem e guardam calor, e a falta de árvores reduz o resfriamento.'],
                ['No Brasil, o El Niño costuma provocar:', ['secas no Nordeste e chuvas fortes no Sul', 'neve no Nordeste', 'fim das chuvas em todo o país'], 0, 'O aquecimento do Pacífico altera a circulação atmosférica e as chuvas na América do Sul.']],
        },
        {
            'id': 'hidrografia', 'icone': '💧',
            'titulo': 'Bacias hidrográficas e água',
            'abre': 'O Brasil tem cerca de 12% da água doce do planeta, mas ela está mal distribuída: muita na Amazônia, pouca onde vive mais gente. Toque em cada bacia e em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'As águas do Brasil', 'itens': [
                ['bacia', '🗺️', 'Bacia hidrográfica', 'Área drenada por um rio principal e seus afluentes. Os limites entre bacias são os <b>divisores de águas</b>, geralmente partes mais altas do relevo.'],
                ['amazonica', '🌳', 'Bacia Amazônica', 'A maior do mundo em volume de água. Seus rios são de <b>planície</b>, bons para navegação, e enormes.'],
                ['parana', '⚡', 'Bacia do Paraná', 'Rios de <b>planalto</b>, com quedas d\'água: é a bacia com mais hidrelétricas, como <b>Itaipu</b>, e passa pela região mais industrializada.'],
                ['saofrancisco', '🛶', 'Bacia do São Francisco', 'O "Velho Chico" nasce em Minas e atravessa o semiárido. É fundamental para o Nordeste e alvo da <b>transposição</b>.'],
                ['aquifero', '💦', 'Aquífero Guarani', 'Uma das maiores reservas de água <b>subterrânea</b> do mundo, sob Brasil, Argentina, Paraguai e Uruguai.'],
                ['distribuicao', '⚖️', 'Má distribuição', 'Cerca de <b>80%</b> da água doce superficial do Brasil está na região Norte, onde vive pouco menos de 9% da população.'],
                ['saneamento', '🚰', 'Saneamento', 'Milhões de brasileiros ainda não têm coleta de esgoto, que muitas vezes vai direto para os rios.']]},
            'blocos': [
                ['Rios de planalto e de planície', [
                    'Rios de <b>planalto</b> têm desníveis e quedas d\'água, ótimos para gerar energia (Bacia do Paraná). Rios de <b>planície</b> são calmos e navegáveis (Bacia Amazônica). Isso explica por que a maior parte da energia elétrica do Brasil vem de hidrelétricas.']],
                ['Água para quem?', [
                    'O Brasil é rico em água, mas ela está concentrada na Amazônia. No Sudeste, onde mora muita gente, houve crises hídricas, como a de São Paulo em 2014 e 2015. No semiárido, a falta de água é histórica. A <b>transposição do rio São Francisco</b> leva parte das águas a estados do Nordeste setentrional, com apoio de uns e críticas de outros, por causa dos impactos no rio.']],
                ['Poluição e gestão', [
                    'Esgoto sem tratamento, agrotóxicos e lixo poluem rios urbanos, como o Tietê. Desde 1997, a Lei das Águas definiu a <b>bacia hidrográfica</b> como unidade de gestão, com comitês que reúnem governo, usuários e sociedade.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: da queda d\'água à energia', 'passos': [
                [2600, 'Rios de planalto descem com força em desníveis.', '🏞️', 'planalto'],
                [2600, 'Uma barragem represa a água.', '🧱', 'barragem'],
                [2800, 'A água passa pelas turbinas e gera eletricidade.', '⚙️', 'turbina'],
                [2800, 'A energia segue pelas linhas de transmissão até as cidades.', '⚡', 'energia']],
                'fecho': 'hidreletricidade'},
            'enem': [
                'Rios de <b>planalto</b> = hidrelétricas; rios de <b>planície</b> = navegação.',
                'A água está <b>mal distribuída</b>: muita no Norte, pouca onde há mais gente.',
                'A <b>transposição do São Francisco</b> é tema polêmico: abastecimento × impactos ambientais.',
                'Desde a Lei das Águas, a <b>bacia hidrográfica</b> é a unidade de gestão dos recursos hídricos.'],
            'perguntas': [
                ['A Bacia do Paraná é a que tem mais usinas hidrelétricas porque seus rios:', ['são de planalto, com desníveis e quedas d\'água', 'são de planície, calmos e navegáveis', 'secam todos os anos'], 0, 'Os desníveis dos rios de planalto favorecem a geração de energia.'],
                ['A distribuição da água doce no Brasil é desigual porque:', ['a maior parte está na região Norte, onde vive pouca gente', 'não há rios no Sudeste', 'toda a água está em aquíferos'], 0, 'A Amazônia concentra cerca de 80% da água superficial, mas pouca população.']],
            'nota': 'Os percentuais de água e de população por região são aproximados (ANA e IBGE).',
        },
    ],
    'teste': [
        ['O clima de um lugar é definido:', ['pelo comportamento médio da atmosfera ao longo de muitos anos', 'pela temperatura de um único dia', 'apenas pela quantidade de chuva de uma semana'], 0, 'Clima é a média de pelo menos 30 anos; tempo é o estado momentâneo.'],
        ['Duas cidades estão na mesma latitude, mas uma fica a 1.500 m de altitude. Ela tende a ser:', ['mais fria', 'mais quente', 'igual em temperatura'], 0, 'A temperatura cai cerca de 0,6 °C a cada 100 m de altitude.'],
        ['A maritimidade faz com que as cidades litorâneas tenham:', ['menor amplitude térmica', 'maior amplitude térmica', 'neve frequente'], 0, 'O mar suaviza as variações de temperatura.'],
        ['O clima subtropical, no Brasil, ocorre principalmente:', ['na região Sul', 'na Amazônia', 'no Sertão nordestino'], 0, 'O Sul, abaixo do Trópico de Capricórnio, tem estações mais definidas e invernos frios.'],
        ['Um fator que contribui para as poucas chuvas no Sertão nordestino é:', ['o relevo, como o planalto da Borborema, que barra parte da umidade', 'a proximidade da Linha do Equador', 'a presença de grandes florestas'], 0, 'O relevo e o enfraquecimento das massas úmidas reduzem as chuvas no interior.'],
        ['A La Niña é:', ['o resfriamento das águas do Pacífico equatorial', 'o aquecimento das águas do Atlântico Sul', 'um tipo de chuva ácida'], 0, 'É o fenômeno oposto ao El Niño, com efeitos em geral contrários.'],
        ['A inversão térmica nas grandes cidades é mais comum:', ['no inverno, piorando a concentração de poluentes', 'no verão, limpando o ar', 'apenas em cidades litorâneas'], 0, 'Em manhãs frias, uma camada de ar quente prende o ar poluído junto ao solo.'],
        ['A intensificação do efeito estufa está ligada principalmente:', ['à emissão de gases como o CO₂ por queima de combustíveis fósseis e desmatamento', 'ao aumento da camada de ozônio', 'às chuvas de verão'], 0, 'Esses gases retêm mais calor na atmosfera e aquecem o planeta.'],
        ['Os rios da Bacia Amazônica são muito usados para navegação porque:', ['são rios de planície', 'são rios de planalto com muitas quedas', 'congelam no inverno'], 0, 'Rios de planície têm pouca declividade e são navegáveis.'],
        ['O Aquífero Guarani é:', ['uma grande reserva de água subterrânea sob o Brasil e países vizinhos', 'um rio da Bacia do Paraná', 'uma usina hidrelétrica'], 0, 'É uma das maiores reservas subterrâneas de água doce do mundo.'],
    ],
}, {
    'id': 'geo4', 'numero': 4, 'nome': 'Biomas e meio ambiente', 'sobre': 'Biomas brasileiros, desmatamento, mudanças climáticas e sustentabilidade.',
    'aulas': [
        {
            'id': 'biomas-brasil', 'icone': '🌳',
            'titulo': 'Biomas brasileiros',
            'abre': 'O Brasil tem seis biomas, cada um com clima, solo, plantas e bichos próprios, e cada um ameaçado de um jeito. Toque em cada bioma.',
            'cena': {'tipo': 'partes', 'titulo': 'Os seis biomas', 'itens': [
                ['amazonia', '🌳', 'Amazônia', 'O maior bioma, cerca de metade do território. Floresta densa, úmida, com a maior biodiversidade do planeta. Solo, em geral, pobre: a floresta se mantém pela própria matéria orgânica. Ameaças: <b>desmatamento</b>, garimpo e queimadas.'],
                ['cerrado', '🌾', 'Cerrado', 'A "savana" brasileira, no Brasil Central. Árvores retorcidas, de casca grossa e raízes profundas, adaptadas ao fogo e à seca. É o "berço das águas", onde nascem rios de várias bacias. Ameaça: avanço da <b>soja</b> e do gado; já perdeu cerca de metade da vegetação.'],
                ['caatinga', '🌵', 'Caatinga', 'Só existe no Brasil, no semiárido. Plantas que perdem as folhas na seca (caducifólias) e cactos, como o mandacaru. Ameaças: desmatamento para lenha e <b>desertificação</b>.'],
                ['mata-atlantica', '🦜', 'Mata Atlântica', 'Floresta do litoral, onde a colonização começou e onde vive a maior parte da população. Restam pouco mais de <b>12%</b> da vegetação original. Muito rica em espécies.'],
                ['pantanal', '🐊', 'Pantanal', 'A maior planície alagável do mundo (MT e MS). Alterna cheias e secas, e tem fauna muito visível, como jacarés e tuiuiús. Ameaças: <b>incêndios</b> (grandes em 2020) e pecuária.'],
                ['pampa', '🐄', 'Pampa', 'No Rio Grande do Sul: campos com vegetação rasteira (gramíneas). Usado há séculos para a pecuária. Ameaças: substituição por lavouras e silvicultura.']]},
            'blocos': [
                ['O que é um bioma', [
                    'Bioma é um grande conjunto de ecossistemas com clima, vegetação e fauna parecidos. Os seis biomas brasileiros são <b>Amazônia</b>, <b>Cerrado</b>, <b>Caatinga</b>, <b>Mata Atlântica</b>, <b>Pantanal</b> e <b>Pampa</b>. A costa ainda tem ecossistemas como os <b>manguezais</b>, berçários de peixes e caranguejos.']],
                ['Adaptações', [
                    'As plantas se adaptam ao ambiente: no Cerrado, cascas grossas protegem do fogo e raízes profundas buscam água; na Caatinga, as folhas caem na seca para perder menos água; na Amazônia, muitas árvores têm folhas largas e raízes rasas.']],
                ['Biomas ameaçados', [
                    'A <b>Mata Atlântica</b> foi a mais devastada, pela cana, pelo café e pelas cidades. Hoje, o <b>Cerrado</b> e a <b>Amazônia</b> perdem área para o agronegócio, e a <b>Caatinga</b> sofre com a desertificação. Proteger os biomas é proteger água, clima e povos que vivem deles.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: a devastação da Mata Atlântica', 'passos': [
                [2600, '1500: a Mata Atlântica cobria boa parte do litoral.', '🌳', '1500'],
                [2600, 'Pau-brasil, cana e café derrubam a floresta.', '🪓', 'colonização'],
                [2800, 'As maiores cidades do país crescem sobre ela.', '🏙️', 'cidades'],
                [2800, 'Hoje restam pouco mais de 12% da mata original.', '🌱', 'hoje']],
                'fecho': 'o bioma mais devastado'},
            'enem': [
                'A <b>Caatinga</b> é o único bioma exclusivamente brasileiro.',
                'O <b>Cerrado</b> é o "berço das águas" e o bioma que mais perde vegetação para a soja e o gado.',
                'A <b>Mata Atlântica</b> é o bioma mais devastado historicamente.',
                'Saiba relacionar <b>adaptações</b> das plantas ao clima de cada bioma.'],
            'perguntas': [
                ['O bioma que só existe no Brasil e tem plantas que perdem as folhas na seca é:', ['a Caatinga', 'o Pampa', 'o Pantanal'], 0, 'A Caatinga ocupa o semiárido nordestino e é exclusivamente brasileira.'],
                ['O Cerrado é chamado de "berço das águas" porque:', ['nele nascem rios de várias bacias hidrográficas brasileiras', 'é inundado o ano inteiro', 'fica no litoral'], 0, 'No Brasil Central nascem rios que alimentam as bacias do Paraná, do São Francisco e do Tocantins-Araguaia.']],
            'nota': 'O percentual de Mata Atlântica restante (cerca de 12%) é estimativa da Fundação SOS Mata Atlântica e do INPE.',
        },
        {
            'id': 'desmatamento', 'icone': '🔥',
            'titulo': 'Desmatamento e queimadas',
            'abre': 'Por que se derruba a floresta? Quem ganha e quem perde? Arraste a linha do tempo e veja como a ocupação da Amazônia avançou a partir dos anos 1970.',
            'cena': {'tipo': 'tempo', 'titulo': 'A ocupação da Amazônia', 'itens': [
                ['1970', 'Transamazônica', '🛣️', 'A ditadura lança a <b>Transamazônica</b> e o lema "<b>integrar para não entregar</b>". Estradas abrem a floresta à ocupação.'],
                ['1980s', 'Arco do desmatamento', '🪓', 'Colonos, madeireiros e fazendeiros avançam pelo sul e leste da Amazônia (MT, RO, PA), no chamado <b>arco do desmatamento</b>.'],
                ['1988', 'Chico Mendes', '🌱', 'O seringueiro e sindicalista <b>Chico Mendes</b>, que defendia a floresta em pé e as reservas extrativistas, é assassinado no Acre.'],
                ['2004', 'Recorde e reação', '📉', 'Depois de um pico de desmatamento, o governo cria planos de controle e monitoramento por satélite. A taxa cai muito até 2012.'],
                ['2019–2022', 'Nova alta', '🔥', 'O desmatamento e as queimadas voltam a subir, com enfraquecimento da fiscalização.'],
                ['hoje', 'Desafio atual', '🛰️', 'O desafio é conciliar produção e floresta em pé: fiscalização, cadeias produtivas sem desmatamento e valorização dos povos da floresta.']]},
            'blocos': [
                ['As causas', [
                    'A principal causa do desmatamento na Amazônia é a <b>pecuária</b>, seguida pela agricultura (como a soja), pela extração ilegal de madeira e pelo garimpo. A <b>grilagem</b> (ocupar terras públicas com documentos falsos) também empurra o desmatamento.']],
                ['O ciclo do desmatamento', [
                    'Primeiro, madeireiros tiram as árvores valiosas. Depois, a área é derrubada e <b>queimada</b> para virar pasto. Com o tempo, parte vira lavoura. Estradas, legais ou não, abrem caminho para tudo isso.']],
                ['As consequências', [
                    'Perda de biodiversidade, emissão de gases de efeito estufa, erosão e mudanças nas chuvas: a floresta solta umidade que vira chuva em outras regiões, os chamados "<b>rios voadores</b>". Povos indígenas e comunidades tradicionais, que protegem a floresta, sofrem com a violência no campo.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o ciclo do desmatamento', 'passos': [
                [2600, 'Uma estrada abre a floresta.', '🛣️', 'estrada'],
                [2600, 'Madeireiros retiram as árvores valiosas.', '🪵', 'madeira'],
                [2800, 'A área é derrubada e queimada.', '🔥', 'queimada'],
                [2800, 'Vira pasto e, depois, lavoura.', '🐄', 'pasto']],
                'fecho': 'da floresta ao pasto'},
            'enem': [
                'A <b>pecuária</b> é a principal causa do desmatamento da Amazônia.',
                'O <b>arco do desmatamento</b> fica no sul e leste da floresta.',
                '<b>Rios voadores</b>: a umidade da Amazônia ajuda a trazer chuva ao Centro-Sul.',
                'Questões ligam desmatamento a <b>conflitos agrários</b> e à violência contra povos tradicionais.'],
            'perguntas': [
                ['A principal atividade ligada ao desmatamento da Amazônia é:', ['a pecuária', 'o turismo', 'a pesca'], 0, 'A maior parte das áreas desmatadas vira pasto para o gado.'],
                ['Os "rios voadores" são:', ['correntes de umidade da Amazônia que levam chuva a outras regiões', 'rios que correm sobre montanhas', 'canais da transposição do São Francisco'], 0, 'A floresta transpira e lança umidade, que os ventos levam ao Centro-Oeste e ao Sudeste.']],
        },
        {
            'id': 'aquecimento-global', 'icone': '🌡️',
            'titulo': 'Mudanças climáticas e acordos',
            'abre': 'A temperatura média do planeta já subiu cerca de 1,2 °C desde a era pré-industrial. Arraste a linha do tempo e veja como o mundo tenta, aos trancos, combater o aquecimento global.',
            'cena': {'tipo': 'tempo', 'titulo': 'O mundo e o clima', 'itens': [
                ['1972', 'Estocolmo', '🇸🇪', 'A primeira grande conferência da ONU sobre meio ambiente. Os países pobres defendem o direito de se desenvolver.'],
                ['1987', 'Protocolo de Montreal', '🛡️', 'Acordo para eliminar os gases <b>CFC</b>, que destruíam a <b>camada de ozônio</b>. É o acordo ambiental mais bem-sucedido.'],
                ['1992', 'Rio-92', '🇧🇷', 'A conferência no Rio de Janeiro populariza o <b>desenvolvimento sustentável</b> e cria a convenção do clima e a Agenda 21.'],
                ['1997', 'Protocolo de Kyoto', '🏭', 'Os países desenvolvidos se comprometem a reduzir emissões. Os EUA não ratificam. Cria o <b>mercado de créditos de carbono</b>.'],
                ['2015', 'Acordo de Paris', '🗼', 'Quase todos os países se comprometem a limitar o aquecimento a bem menos de 2 °C, buscando <b>1,5 °C</b>, com metas definidas por cada um.'],
                ['hoje', 'Desafio', '🌍', 'As emissões ainda são altas. A transição para energias limpas e o fim do desmatamento são os principais caminhos.']]},
            'blocos': [
                ['Como funciona', [
                    'Gases como o <b>gás carbônico</b> (CO₂) e o <b>metano</b> (CH₄) retêm parte do calor que a Terra devolveria ao espaço. Desde a Revolução Industrial, a queima de carvão, petróleo e gás e o desmatamento aumentaram muito esses gases, e o planeta está esquentando.']],
                ['As consequências', [
                    'Derretimento de geleiras e aumento do <b>nível do mar</b>, eventos extremos mais frequentes (secas, enchentes, ondas de calor), perdas na agricultura e ameaça a espécies. Os mais pobres, que menos poluíram, costumam sofrer mais: é a ideia de <b>justiça climática</b>.']],
                ['Quem deve pagar a conta', [
                    'Nas negociações, os países ricos poluíram mais ao longo da história, e os emergentes, como China e Índia, poluem muito hoje. O princípio das "<b>responsabilidades comuns, porém diferenciadas</b>" diz que todos devem agir, mas não do mesmo jeito. No Brasil, a maior fonte de emissões é o desmatamento e a agropecuária, não a energia.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: o efeito estufa intensificado', 'passos': [
                [2600, 'A luz do Sol aquece a superfície da Terra.', '☀️', 'Sol'],
                [2600, 'A Terra devolve calor ao espaço.', '⬆️', 'calor'],
                [2800, 'Gases como CO₂ e metano seguram parte desse calor.', '🏭', 'gases'],
                [2800, 'Com mais gases, mais calor fica preso: o planeta aquece.', '🌡️', 'aquecimento']],
                'fecho': 'efeito estufa intensificado'},
            'enem': [
                'Não confunda <b>efeito estufa</b> (aquecimento) com <b>buraco na camada de ozônio</b> (CFC e raios ultravioleta).',
                '<b>Kyoto</b> (1997) obrigou só os países ricos; <b>Paris</b> (2015) tem metas de quase todos os países.',
                'No Brasil, as maiores emissões vêm do <b>desmatamento e da agropecuária</b>.',
                '<b>Justiça climática</b>: quem menos emitiu sofre mais.'],
            'perguntas': [
                ['No Brasil, a maior parte das emissões de gases de efeito estufa vem:', ['do desmatamento e da agropecuária', 'das usinas nucleares', 'dos aviões'], 0, 'Diferente dos países industrializados, o Brasil emite mais pela mudança no uso da terra e pela agropecuária.'],
                ['O Acordo de Paris (2015) tem como objetivo:', ['limitar o aquecimento global a bem menos de 2 °C, buscando 1,5 °C', 'eliminar os gases CFC', 'proibir todas as indústrias'], 0, 'Cada país define suas metas de redução para atingir esse limite.']],
        },
        {
            'id': 'sustentabilidade', 'icone': '♻️',
            'titulo': 'Desenvolvimento sustentável e conservação',
            'abre': 'Dá para produzir sem destruir? O conceito de desenvolvimento sustentável tenta responder a essa pergunta. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Desenvolvimento sustentável é atender às necessidades de hoje sem comprometer as das próximas gerações.', True, 'Verdade. É a definição do Relatório Brundtland, de 1987.'],
                ['Unidades de conservação são todas iguais: em nenhuma pode morar ninguém.', False, 'Mito. Há as de proteção integral (como parques nacionais) e as de uso sustentável (como reservas extrativistas), onde comunidades vivem e usam os recursos.'],
                ['Terras indígenas estão entre as áreas mais preservadas da Amazônia.', True, 'Verdade. Imagens de satélite mostram floresta em pé dentro delas e desmatamento ao redor.'],
                ['Reciclar resolve todo o problema do lixo.', False, 'Mito. Reciclar ajuda, mas o mais importante é reduzir o consumo e reutilizar (a ordem dos 3 Rs: reduzir, reutilizar, reciclar).'],
                ['Os catadores de materiais recicláveis têm papel importante na reciclagem no Brasil.', True, 'Verdade. Grande parte do material reciclado passa por catadores, muitas vezes em condições precárias.'],
                ['O Código Florestal exige manter áreas de preservação, como a mata das margens dos rios.', True, 'Verdade. As Áreas de Preservação Permanente (APPs) e a Reserva Legal são exigências da lei.']]},
            'blocos': [
                ['Uma ideia em disputa', [
                    'O termo <b>desenvolvimento sustentável</b> se popularizou com o Relatório Brundtland (1987) e a Rio-92. Ele busca equilibrar três dimensões: <b>econômica</b>, <b>social</b> e <b>ambiental</b>. Críticos dizem que o termo é usado, às vezes, só como propaganda ("greenwashing").']],
                ['Áreas protegidas', [
                    'O Brasil tem um sistema de <b>unidades de conservação</b>: as de <b>proteção integral</b> (parques, estações ecológicas), onde não se pode explorar os recursos, e as de <b>uso sustentável</b> (reservas extrativistas, florestas nacionais), onde comunidades vivem e usam a natureza com regras. As <b>terras indígenas</b> e os territórios quilombolas também ajudam a conservar.']],
                ['No dia a dia', [
                    'Reduzir o desperdício, cuidar do lixo, preferir transporte coletivo e cobrar políticas públicas são formas de participar. A <b>Política Nacional de Resíduos Sólidos</b> (2010) determinou o fim dos lixões, mas muitos municípios ainda não cumpriram.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: os três pilares da sustentabilidade', 'passos': [
                [2600, 'Econômico: gerar renda e emprego.', '💰', 'econômico'],
                [2600, 'Social: reduzir a pobreza e as desigualdades.', '🤝', 'social'],
                [2800, 'Ambiental: preservar água, solo, florestas e clima.', '🌳', 'ambiental'],
                [2800, 'Sustentável é quando os três andam juntos.', '♻️', 'equilíbrio']],
                'fecho': 'desenvolvimento sustentável'},
            'enem': [
                'Definição do <b>Relatório Brundtland</b>: necessidades de hoje sem prejudicar as futuras gerações.',
                'Unidades de <b>proteção integral</b> × de <b>uso sustentável</b>.',
                'Terras indígenas são <b>barreiras</b> ao desmatamento.',
                'Os <b>3 Rs</b> em ordem de importância: reduzir, reutilizar, reciclar.'],
            'perguntas': [
                ['Uma reserva extrativista, onde comunidades vivem e coletam produtos da floresta, é uma unidade de conservação de:', ['proteção integral', 'uso sustentável', 'uso industrial'], 1, 'Nas de uso sustentável, a exploração dos recursos é permitida com regras.'],
                ['Segundo a ideia dos 3 Rs, a atitude mais importante para diminuir o lixo é:', ['reduzir o consumo', 'queimar o lixo', 'enterrar o lixo'], 0, 'Reduzir evita que o lixo seja gerado; reutilizar e reciclar vêm depois.']],
        },
    ],
    'teste': [
        ['O maior bioma brasileiro, com a maior biodiversidade do planeta, é:', ['a Amazônia', 'o Cerrado', 'o Pampa'], 0, 'A Amazônia ocupa cerca de metade do território brasileiro.'],
        ['As árvores do Cerrado têm casca grossa e raízes profundas como adaptação:', ['ao fogo e à estação seca', 'ao frio intenso', 'às inundações permanentes'], 0, 'A casca protege do fogo, e as raízes buscam água no subsolo durante a seca.'],
        ['O Pantanal é caracterizado por:', ['ser a maior planície alagável do mundo, com cheias e secas', 'ter neve no inverno', 'ser um deserto'], 0, 'O ciclo de cheias e secas define a paisagem e a vida no Pantanal.'],
        ['O arco do desmatamento da Amazônia fica:', ['no sul e no leste da floresta', 'no centro da floresta, longe das estradas', 'no litoral do Nordeste'], 0, 'O desmatamento avança a partir das bordas, em MT, RO e PA.'],
        ['Chico Mendes ficou conhecido por:', ['defender a floresta em pé e as reservas extrativistas', 'construir a Transamazônica', 'criar o Protocolo de Kyoto'], 0, 'O seringueiro do Acre foi assassinado em 1988 por defender a floresta e os povos que vivem dela.'],
        ['O Protocolo de Montreal (1987) foi criado para:', ['proteger a camada de ozônio, eliminando os CFCs', 'reduzir o desmatamento da Amazônia', 'criar o mercado de carbono'], 0, 'É considerado o acordo ambiental mais bem-sucedido.'],
        ['O princípio das "responsabilidades comuns, porém diferenciadas" significa que:', ['todos os países devem agir contra o aquecimento, mas os que mais poluíram têm mais responsabilidade', 'só os países pobres devem reduzir emissões', 'nenhum país precisa agir'], 0, 'Os países ricos, que mais emitiram ao longo da história, devem fazer mais.'],
        ['Uma consequência do aquecimento global é:', ['o aumento do nível do mar com o derretimento de geleiras', 'o fim de todas as chuvas', 'o resfriamento dos oceanos'], 0, 'O degelo e a dilatação da água aquecida elevam o nível dos oceanos.'],
        ['A definição de desenvolvimento sustentável do Relatório Brundtland (1987) é:', ['atender às necessidades atuais sem comprometer as das futuras gerações', 'crescer a economia a qualquer custo', 'proibir qualquer uso dos recursos naturais'], 0, 'O conceito busca equilibrar economia, sociedade e meio ambiente.'],
        ['Imagens de satélite mostram floresta preservada dentro das terras indígenas e desmatamento ao redor. Isso indica que:', ['as terras indígenas funcionam como barreiras ao desmatamento', 'os indígenas desmatam mais', 'as imagens estão erradas'], 0, 'O modo de vida indígena e a proteção legal ajudam a manter a floresta em pé.'],
    ],
}]

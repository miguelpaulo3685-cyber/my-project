# Geografia, Módulos 5 (População e cidades) e 6 (Campo, indústria e energia). Ver gerar-aulas.py.
MATERIA = 'Geografia'
CHAVE = 'geografia'
ICONE = '🌎'

MODULOS = [{
    'id': 'geo5', 'numero': 5, 'nome': 'População e cidades', 'sobre': 'Transição demográfica, migrações, urbanização e os problemas das grandes cidades.',
    'aulas': [
        {
            'id': 'populacao-brasil', 'icone': '👨‍👩‍👧',
            'titulo': 'Dinâmica da população brasileira',
            'abre': 'O Brasil já foi um país de muitas crianças; hoje tem cada vez mais idosos. Arraste a linha do tempo e veja a transição demográfica acontecer.',
            'cena': {'tipo': 'tempo', 'titulo': 'A transição demográfica no Brasil', 'itens': [
                ['1940', 'Muitos nascem, muitos morrem', '👶', 'Natalidade e mortalidade altas. As famílias tinham, em média, mais de <b>6 filhos</b>, e a expectativa de vida era de cerca de 45 anos.'],
                ['1950–1960', 'Explosão demográfica', '📈', 'Vacinas, antibióticos e saneamento reduzem a mortalidade, mas a natalidade continua alta: a população cresce muito rápido.'],
                ['1970–1980', 'Menos filhos', '🏙️', 'Com a <b>urbanização</b>, a entrada das mulheres no mercado de trabalho e os anticoncepcionais, a natalidade começa a cair.'],
                ['2000', 'Crescimento menor', '📉', 'A taxa de fecundidade fica perto de <b>2,4 filhos</b> por mulher. A pirâmide etária começa a se estreitar na base.'],
                ['2022', 'Abaixo da reposição', '👵', 'O Censo de 2022 mostra cerca de <b>203 milhões</b> de habitantes e fecundidade abaixo de <b>2,1</b> (a taxa de reposição). A população envelhece.'],
                ['futuro', 'População vai encolher', '🔮', 'As projeções indicam que a população brasileira deve parar de crescer e começar a diminuir nas próximas décadas.']]},
            'blocos': [
                ['As taxas que importam', [
                    '<b>Natalidade</b>: nascimentos por mil habitantes. <b>Mortalidade</b>: mortes por mil. <b>Crescimento vegetativo</b> = natalidade − mortalidade. <b>Fecundidade</b>: número médio de filhos por mulher. Abaixo de 2,1, a população não se repõe a longo prazo.']],
                ['A pirâmide etária', [
                    'Uma pirâmide de base larga mostra muitos jovens (país com alta natalidade). Quando a base estreita e o topo alarga, a população está <b>envelhecendo</b>. O Brasil está nesse caminho: o formato vai deixando de ser pirâmide.']],
                ['Envelhecer traz desafios', [
                    'Com mais idosos e menos jovens, aumentam os gastos com <b>previdência</b> e saúde, e diminui o número de pessoas em idade de trabalhar. Por outro lado, houve um período de "<b>bônus demográfico</b>", com muitos adultos trabalhando e poucos dependentes, que poderia ter sido mais bem aproveitado.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a pirâmide muda de forma', 'passos': [
                [2600, 'Muitos nascimentos: base da pirâmide larga.', '👶', 'base larga'],
                [2600, 'A mortalidade cai e as pessoas vivem mais.', '💉', 'vida longa'],
                [2800, 'Nascem menos crianças: a base estreita.', '📉', 'menos filhos'],
                [2800, 'O topo alarga: mais idosos.', '👵', 'envelhecimento']],
                'fecho': 'transição demográfica'},
            'enem': [
                '<b>Crescimento vegetativo</b> = natalidade − mortalidade (sem contar migrações).',
                'A queda da fecundidade se liga a <b>urbanização</b>, escolaridade e trabalho feminino.',
                'Saiba ler <b>pirâmides etárias</b>: base larga = jovem; topo largo = envelhecida.',
                'Envelhecimento → debate sobre <b>previdência</b>.'],
            'perguntas': [
                ['A queda da taxa de fecundidade no Brasil está relacionada principalmente:', ['à urbanização, à maior escolaridade e à inserção da mulher no mercado de trabalho', 'ao aumento da população rural', 'à proibição de métodos contraceptivos'], 0, 'Na cidade, criar filhos é mais caro, e as mulheres passaram a estudar e trabalhar mais.'],
                ['Uma pirâmide etária com base estreita e topo largo indica:', ['uma população jovem', 'uma população envelhecida', 'um país com muitas crianças'], 1, 'Poucos jovens na base e muitos idosos no topo indicam envelhecimento.']],
            'nota': 'Números do Censo 2022 (IBGE); as projeções podem mudar.',
        },
        {
            'id': 'migracoes', 'icone': '🧳',
            'titulo': 'Migrações',
            'abre': 'Nordestinos que construíram São Paulo, gaúchos que foram para o Centro-Oeste, venezuelanos e haitianos que chegam hoje: as migrações ajudam a explicar o Brasil. Toque em cada fluxo.',
            'cena': {'tipo': 'partes', 'titulo': 'Quem foi para onde', 'itens': [
                ['europeus', '🚢', 'Imigração europeia (1870–1930)', 'Italianos, portugueses, espanhóis e alemães vieram trabalhar nas fazendas de café e nas colônias do Sul, num contexto de fim da escravidão e de política de "branqueamento".'],
                ['japoneses', '🎎', 'Imigração japonesa (desde 1908)', 'Os japoneses chegaram para as lavouras de café em São Paulo. Hoje o Brasil tem a maior comunidade de origem japonesa fora do Japão.'],
                ['nordeste-sudeste', '🏗️', 'Nordeste → Sudeste (1950–1980)', 'Fugindo da seca e da concentração de terras, milhões de nordestinos migraram para São Paulo e o Rio, atraídos pela indústria e pela construção civil.'],
                ['fronteira', '🚜', 'Rumo ao Centro-Oeste e à Amazônia (1970–1990)', 'Sulistas e outros migrantes ocuparam a nova fronteira agrícola, incentivados pelo governo, com a soja e a pecuária.'],
                ['retorno', '🔄', 'Migração de retorno', 'Desde os anos 1990, muitos nordestinos voltam à terra natal, com o crescimento econômico do Nordeste e a crise nas metrópoles.'],
                ['pendular', '🚌', 'Migração pendular', 'Gente que mora numa cidade e trabalha em outra, indo e voltando todo dia. Comum nas regiões metropolitanas.'],
                ['refugiados', '🌍', 'Imigrantes e refugiados hoje', 'Haitianos, venezuelanos, bolivianos, sírios e outros buscam no Brasil trabalho e proteção. Muitos enfrentam <b>xenofobia</b> e trabalho precário.']]},
            'blocos': [
                ['Por que as pessoas migram', [
                    'Há fatores de <b>expulsão</b> (seca, falta de terra, desemprego, guerras, perseguição) e de <b>atração</b> (empregos, salários, segurança). A maioria das migrações tem motivo econômico, mas refugiados fogem de guerras, perseguições e desastres.']],
                ['Migrações internas', [
                    'O êxodo rural e a migração do Nordeste para o Sudeste mudaram o país entre 1950 e 1980. Os migrantes nordestinos foram essenciais para construir as metrópoles e muitas vezes enfrentaram preconceito. Depois, a fronteira agrícola puxou gente para o Centro-Oeste e a Amazônia.']],
                ['Brasil, país de imigrantes e emigrantes', [
                    'O Brasil recebeu milhões de imigrantes, mas desde os anos 1980 também <b>envia</b> brasileiros para EUA, Portugal e Japão. Hoje, recebe refugiados, principalmente <b>venezuelanos</b>, que entram por Roraima.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: do Sertão à metrópole', 'passos': [
                [2600, 'Seca e falta de terra no Sertão: fatores de expulsão.', '🌵', 'expulsão'],
                [2600, 'A indústria do Sudeste oferece empregos: fator de atração.', '🏭', 'atração'],
                [2800, 'Milhões viajam em caminhões e ônibus para São Paulo.', '🚛', 'viagem'],
                [2800, 'Constroem a cidade, muitas vezes morando na periferia.', '🏗️', 'metrópole']],
                'fecho': 'migração Nordeste–Sudeste'},
            'enem': [
                'Saiba os <b>fatores de expulsão e atração</b> de cada fluxo.',
                '<b>Migração pendular</b>: casa numa cidade, trabalho em outra, todo dia.',
                'Questões sobre <b>xenofobia</b> e preconceito contra migrantes nordestinos e estrangeiros.',
                'A imigração europeia se liga ao fim da escravidão e ao <b>branqueamento</b>.'],
            'perguntas': [
                ['A migração pendular é aquela em que a pessoa:', ['mora em uma cidade e trabalha em outra, indo e voltando diariamente', 'muda de país definitivamente', 'muda de cidade a cada estação do ano'], 0, 'É comum nas regiões metropolitanas, onde o emprego se concentra no centro.'],
                ['A grande migração de nordestinos para o Sudeste entre 1950 e 1980 foi motivada:', ['pela seca, pela concentração de terras e pela atração da indústria', 'pela descoberta de ouro em Minas', 'pela construção de Brasília no Sudeste'], 0, 'Fatores de expulsão no Nordeste e de atração no Sudeste explicam o fluxo.']],
        },
        {
            'id': 'urbanizacao', 'icone': '🏙️',
            'titulo': 'Urbanização brasileira',
            'abre': 'Em 1950, a maioria dos brasileiros vivia no campo. Hoje, mais de 85% vivem em cidades. Toque em cada conceito para entender essa mudança rápida e desigual.',
            'cena': {'tipo': 'partes', 'titulo': 'Como as cidades cresceram', 'itens': [
                ['exodo', '🚶', 'Êxodo rural', 'A saída em massa do campo para a cidade, causada pela <b>mecanização</b> da agricultura, pela concentração de terras e pela atração dos empregos urbanos.'],
                ['acelerada', '⏩', 'Urbanização acelerada', 'O Brasil se urbanizou em poucas décadas, por volta de 1950 a 1980, mais rápido que os países europeus, e sem planejamento.'],
                ['metropole', '🌆', 'Metrópole e região metropolitana', 'Metrópole é uma grande cidade que influencia uma vasta área. Região metropolitana é o conjunto de municípios integrados a ela.'],
                ['conurbacao', '🔗', 'Conurbação', 'Quando cidades vizinhas crescem tanto que se "emendam", sem limite visível entre elas, como São Paulo e os municípios do ABC.'],
                ['megalopole', '🛣️', 'Megalópole', 'A junção de duas ou mais metrópoles. O eixo Rio–São Paulo é apontado como uma megalópole em formação.'],
                ['hierarquia', '📶', 'Rede urbana', 'As cidades formam uma hierarquia: metrópoles nacionais (São Paulo, Rio, Brasília), metrópoles regionais, capitais regionais e centros locais.'],
                ['macrocefalia', '🧠', 'Macrocefalia urbana', 'Concentração exagerada de pessoas e serviços em poucas cidades grandes, enquanto as outras ficam sem estrutura.']]},
            'blocos': [
                ['Do campo para a cidade', [
                    'A industrialização, principalmente a partir dos anos 1950, atraiu gente para as cidades. Ao mesmo tempo, a <b>modernização</b> da agricultura, com máquinas, e a concentração de terras expulsaram trabalhadores do campo. Em 1970, a população urbana passou a rural.']],
                ['Crescer sem planejar', [
                    'As cidades cresceram mais rápido do que a oferta de moradia, transporte e saneamento. Quem chegava sem dinheiro ocupou <b>periferias</b>, favelas e áreas de risco, enquanto o centro e os bairros nobres concentravam infraestrutura.']],
                ['Urbanização hoje', [
                    'Hoje, as cidades médias crescem mais que as metrópoles, e o interior ganhou importância com o agronegócio e as universidades. Mas as grandes metrópoles ainda concentram a maior parte da economia e dos problemas urbanos.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: o êxodo rural', 'passos': [
                [2600, 'Máquinas substituem trabalhadores nas lavouras.', '🚜', 'mecanização'],
                [2600, 'Sem terra e sem emprego, as famílias deixam o campo.', '🚶', 'êxodo'],
                [2800, 'As cidades crescem mais rápido do que a infraestrutura.', '🏙️', 'cidade'],
                [2800, 'Surgem periferias e favelas.', '🏚️', 'periferia']],
                'fecho': 'urbanização acelerada'},
            'enem': [
                'A urbanização brasileira foi <b>rápida e desigual</b>, sem planejamento.',
                'Diferencie <b>conurbação</b> (cidades emendadas) de <b>região metropolitana</b> (definição legal).',
                'O êxodo rural tem fatores de <b>expulsão</b> (mecanização, concentração fundiária) e de <b>atração</b> (empregos).',
                'Hoje, as <b>cidades médias</b> crescem mais rápido que as metrópoles.'],
            'perguntas': [
                ['A conurbação ocorre quando:', ['duas ou mais cidades crescem e se unem fisicamente', 'uma cidade perde população', 'o campo se torna mais populoso que a cidade'], 0, 'As cidades se emendam, sem um limite visível entre elas.'],
                ['Um dos fatores do êxodo rural no Brasil foi:', ['a mecanização da agricultura e a concentração de terras', 'a reforma agrária ampla', 'a falta de empregos nas cidades'], 0, 'As máquinas e a concentração fundiária expulsaram trabalhadores do campo.']],
        },
        {
            'id': 'problemas-urbanos', 'icone': '🚦',
            'titulo': 'Problemas urbanos e direito à cidade',
            'abre': 'Trânsito, enchentes, falta de moradia, violência: as grandes cidades concentram oportunidades e problemas. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['A segregação socioespacial é a separação dos grupos sociais em áreas diferentes da cidade.', True, 'Verdade. Ricos e pobres vivem em lugares diferentes, com acesso desigual a serviços. Os condomínios fechados e as favelas são exemplos dos dois extremos.'],
                ['A gentrificação acontece quando um bairro popular é valorizado e os moradores pobres acabam expulsos.', True, 'Verdade. Com reformas e aluguéis mais caros, o perfil do bairro muda.'],
                ['As enchentes nas cidades são causadas só pelo excesso de chuva.', False, 'Mito. A impermeabilização do solo (asfalto e concreto), a canalização dos rios e o lixo nos bueiros aumentam muito as enchentes.'],
                ['O transporte individual (carros) é a principal solução para a mobilidade urbana.', False, 'Mito. Priorizar transporte coletivo, bicicleta e caminhada usa melhor o espaço e polui menos.'],
                ['O déficit habitacional brasileiro é de milhões de moradias.', True, 'Verdade. Ao mesmo tempo, há muitos imóveis vazios nas cidades, à espera de valorização.'],
                ['O Estatuto da Cidade (2001) prevê que a propriedade urbana deve cumprir uma função social.', True, 'Verdade. Ele dá aos municípios instrumentos contra a especulação imobiliária, como o IPTU progressivo.']]},
            'blocos': [
                ['Cidades divididas', [
                    'A <b>segregação socioespacial</b> marca as cidades brasileiras: bairros com toda a infraestrutura de um lado; periferias, favelas e loteamentos irregulares de outro. Quem mora longe gasta horas no transporte e tem menos acesso a emprego, escola e lazer.']],
                ['Riscos ambientais urbanos', [
                    'A ocupação de <b>encostas</b> e <b>várzeas</b>, muitas vezes a única opção dos mais pobres, aumenta o risco de deslizamentos e enchentes. A <b>impermeabilização</b> do solo faz a água da chuva escorrer rápido para os rios, que transbordam.']],
                ['Direito à cidade', [
                    'A Constituição de 1988 e o <b>Estatuto da Cidade</b> (2001) afirmam a <b>função social da propriedade</b>: imóveis vazios para especulação podem ser taxados com IPTU progressivo. Os <b>planos diretores</b> organizam o crescimento. Movimentos de moradia lutam pelo direito de morar com dignidade.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: por que a cidade alaga', 'passos': [
                [2600, 'Asfalto e concreto cobrem o solo.', '🛣️', 'impermeável'],
                [2600, 'A chuva não infiltra e escorre rápido.', '🌧️', 'escoamento'],
                [2800, 'Rios canalizados e bueiros entupidos não dão conta.', '🚧', 'lixo e canais'],
                [2800, 'A água invade ruas e casas.', '🌊', 'enchente']],
                'fecho': 'impermeabilização + ocupação de várzeas'},
            'enem': [
                '<b>Segregação socioespacial</b> e <b>gentrificação</b> são conceitos muito cobrados.',
                'Enchentes urbanas = chuva + <b>impermeabilização</b> + ocupação de várzeas + lixo.',
                '<b>Função social da propriedade</b>: Constituição de 1988 e Estatuto da Cidade.',
                '<b>Mobilidade urbana</b>: priorizar transporte coletivo e não motorizado.'],
            'perguntas': [
                ['A gentrificação é o processo em que:', ['um bairro popular se valoriza e os moradores de baixa renda são expulsos pelo aumento dos custos', 'uma cidade perde indústrias', 'uma área rural vira reserva ambiental'], 0, 'Com a valorização, aluguéis e serviços encarecem, e o perfil do bairro muda.'],
                ['Uma medida que ajuda a reduzir enchentes urbanas é:', ['aumentar as áreas permeáveis, como parques e jardins', 'canalizar e cobrir todos os rios', 'asfaltar as margens dos rios'], 0, 'Áreas verdes deixam a água infiltrar, diminuindo o escoamento rápido.']],
        },
    ],
    'teste': [
        ['O crescimento vegetativo de uma população é calculado:', ['pela diferença entre natalidade e mortalidade', 'pela soma de imigrantes e emigrantes', 'pelo número de idosos'], 0, 'Crescimento vegetativo não inclui as migrações.'],
        ['A transição demográfica brasileira se caracteriza:', ['pela queda da mortalidade e, depois, da natalidade', 'pelo aumento contínuo da natalidade', 'pela queda da expectativa de vida'], 0, 'Primeiro caiu a mortalidade; depois, com a urbanização, a natalidade.'],
        ['Uma consequência do envelhecimento da população é:', ['o aumento dos gastos com previdência e saúde', 'a necessidade de mais escolas infantis', 'o aumento da natalidade'], 0, 'Com mais idosos, crescem os gastos com aposentadorias e saúde.'],
        ['A imigração europeia para o Brasil entre 1870 e 1930 está relacionada:', ['à substituição da mão de obra escravizada e à política de branqueamento', 'à descoberta de ouro em Minas', 'à construção de Brasília'], 0, 'Os imigrantes foram trazidos para as fazendas de café e colônias, num contexto racista.'],
        ['A migração de retorno, observada desde os anos 1990, é:', ['a volta de migrantes, principalmente nordestinos, à região de origem', 'a ida de brasileiros para a Europa', 'a migração diária entre cidades'], 0, 'O crescimento do Nordeste e as dificuldades nas metrópoles estimularam a volta.'],
        ['A urbanização brasileira foi considerada:', ['rápida e sem planejamento adequado', 'lenta e planejada', 'inexistente até 2000'], 0, 'As cidades cresceram mais rápido que a infraestrutura.'],
        ['A região metropolitana de São Paulo, com cidades emendadas como o ABC, é um exemplo de:', ['conurbação', 'êxodo rural', 'gentrificação'], 0, 'As cidades cresceram até se unirem fisicamente.'],
        ['A segregação socioespacial nas cidades brasileiras se manifesta:', ['na separação entre áreas ricas, com infraestrutura, e periferias carentes', 'na igualdade de acesso aos serviços públicos', 'na ausência de favelas'], 0, 'Grupos sociais vivem em áreas diferentes, com acesso desigual à cidade.'],
        ['O Estatuto da Cidade (2001) estabelece que:', ['a propriedade urbana deve cumprir função social', 'os imóveis vazios não pagam impostos', 'as cidades não precisam de plano diretor'], 0, 'O estatuto dá instrumentos como o IPTU progressivo contra a especulação.'],
        ['A impermeabilização do solo urbano contribui para:', ['o aumento das enchentes', 'a diminuição das enchentes', 'o aumento da infiltração da água'], 0, 'Com o solo coberto, a água escorre rapidamente para os rios.'],
    ],
}, {
    'id': 'geo6', 'numero': 6, 'nome': 'Campo, indústria e energia', 'sobre': 'Agronegócio e reforma agrária, industrialização, matriz energética e transportes.',
    'aulas': [
        {
            'id': 'espaco-agrario', 'icone': '🚜',
            'titulo': 'Espaço agrário: agronegócio e conflitos',
            'abre': 'O Brasil é um dos maiores exportadores de alimentos do mundo e, ao mesmo tempo, tem terras muito concentradas e conflitos no campo. Toque em cada peça do espaço agrário.',
            'cena': {'tipo': 'partes', 'titulo': 'O campo brasileiro', 'itens': [
                ['concentracao', '🗺️', 'Concentração fundiária', 'Poucos grandes proprietários têm a maior parte das terras. A origem vem das <b>sesmarias</b> coloniais e da <b>Lei de Terras</b> de 1850.'],
                ['agronegocio', '🌱', 'Agronegócio', 'Produção em larga escala, mecanizada, voltada sobretudo à <b>exportação</b> de commodities como soja, milho, carne, café e açúcar.'],
                ['familiar', '🥬', 'Agricultura familiar', 'Pequenas propriedades trabalhadas pela família. Produz grande parte dos alimentos do dia a dia, como mandioca, feijão e hortaliças.'],
                ['fronteira', '➡️', 'Fronteira agrícola', 'A soja e o gado avançaram do Sul para o Cerrado e a Amazônia. Hoje se destaca o <b>MATOPIBA</b> (Maranhão, Tocantins, Piauí e Bahia).'],
                ['reforma', '✊', 'Reforma agrária', 'Redistribuição de terras improdutivas. Movimentos como o <b>MST</b> fazem ocupações para pressionar por assentamentos.'],
                ['conflitos', '⚠️', 'Conflitos no campo', 'Disputas por terra envolvem fazendeiros, posseiros, indígenas e quilombolas, com casos de violência e de trabalho análogo à escravidão.'],
                ['agrotoxicos', '☠️', 'Agrotóxicos', 'O Brasil está entre os maiores consumidores de agrotóxicos do mundo, o que preocupa pela saúde de trabalhadores e consumidores e pela contaminação da água.']]},
            'blocos': [
                ['A modernização conservadora', [
                    'A partir dos anos 1960 e 1970, o campo brasileiro se modernizou com máquinas, adubos e pesquisa (a <b>Embrapa</b>, de 1973), na chamada <b>Revolução Verde</b>. A produtividade explodiu, mas a estrutura de terras continuou concentrada: por isso se fala em modernização <b>conservadora</b>.']],
                ['Dois modelos lado a lado', [
                    'O <b>agronegócio</b> responde por grande parte das exportações e do PIB agropecuário. A <b>agricultura familiar</b> ocupa a maioria dos estabelecimentos rurais e produz boa parte dos alimentos consumidos internamente. Os dois disputam terra, crédito e políticas públicas.']],
                ['Terra e conflito', [
                    'A concentração de terras está na raiz de muitos <b>conflitos agrários</b>. A Constituição de 1988 prevê a desapropriação de terras que não cumprem sua <b>função social</b> para fins de reforma agrária. O tema é polêmico e aparece muito no ENEM com charges e textos de lados opostos.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: a modernização conservadora', 'passos': [
                [2600, 'Chegam máquinas, adubos e sementes melhoradas.', '🚜', 'modernização'],
                [2600, 'A produção e a exportação crescem muito.', '📈', 'produtividade'],
                [2800, 'Mas a terra continua concentrada nas mãos de poucos.', '🗺️', 'concentração'],
                [2800, 'Trabalhadores são expulsos e surgem conflitos.', '⚠️', 'conflito']],
                'fecho': 'modernização conservadora'},
            'enem': [
                '<b>Modernização conservadora</b>: tecnologia nova com estrutura fundiária velha.',
                'Agronegócio = exportação; <b>agricultura familiar</b> = boa parte do alimento do mercado interno.',
                '<b>MATOPIBA</b> é a nova fronteira agrícola no Cerrado.',
                '<b>Função social da terra</b> e reforma agrária estão na Constituição de 1988.'],
            'perguntas': [
                ['A chamada modernização conservadora da agricultura brasileira significa que:', ['houve modernização tecnológica sem alterar a concentração de terras', 'houve reforma agrária ampla', 'a agricultura deixou de usar máquinas'], 0, 'A produtividade aumentou, mas a estrutura fundiária concentrada se manteve.'],
                ['A agricultura familiar no Brasil é importante porque:', ['produz grande parte dos alimentos consumidos internamente', 'é responsável pela maior parte da soja exportada', 'ocupa as maiores propriedades do país'], 0, 'Pequenos produtores fornecem alimentos como mandioca, feijão e hortaliças para o mercado interno.']],
        },
        {
            'id': 'industria-brasil', 'icone': '🏭',
            'titulo': 'Industrialização brasileira',
            'abre': 'O Brasil se industrializou tarde, com o Estado à frente e o capital estrangeiro junto. Arraste a linha do tempo e veja as etapas.',
            'cena': {'tipo': 'tempo', 'titulo': 'As fases da indústria no Brasil', 'itens': [
                ['até 1930', 'Indústria leve', '🧵', 'Pequenas fábricas de tecidos, alimentos e bebidas, financiadas em parte pelo dinheiro do <b>café</b> e com mão de obra imigrante, principalmente em São Paulo.'],
                ['1930–1955', 'Estado à frente', '🏗️', 'Com Vargas, o Estado cria a indústria de base: <b>CSN</b> (aço), Vale do Rio Doce e <b>Petrobras</b>. É a industrialização por <b>substituição de importações</b>.'],
                ['1956–1961', 'Capital estrangeiro', '🚗', 'JK abre o país às multinacionais: chegam as montadoras de carros ao ABC paulista. É o modelo do <b>tripé</b>: Estado, capital nacional e capital estrangeiro.'],
                ['1968–1980', 'Milagre e grandes obras', '⚡', 'A ditadura investe em hidrelétricas, rodovias e petroquímica, com empréstimos externos.'],
                ['1990s', 'Abertura e privatizações', '🔓', 'A economia se abre às importações, estatais são privatizadas, e muitas fábricas fecham ou se modernizam.'],
                ['hoje', 'Desindustrialização?', '📉', 'A indústria perdeu peso no PIB, e as fábricas se espalharam para o interior e outras regiões (<b>desconcentração industrial</b>), atraídas por incentivos fiscais e mão de obra mais barata.']]},
            'blocos': [
                ['Uma industrialização tardia', [
                    'Enquanto a Inglaterra se industrializou no século XVIII, o Brasil só ganhou força industrial no século XX. Por isso se fala em industrialização <b>tardia</b>. A crise de 1929 e a Segunda Guerra dificultaram as importações e estimularam a produção nacional.']],
                ['Concentração no Sudeste', [
                    'A indústria se concentrou no <b>Sudeste</b>, especialmente em São Paulo, onde havia capital do café, mão de obra, energia, portos e mercado consumidor. Isso aprofundou as desigualdades regionais.']],
                ['A desconcentração', [
                    'Desde os anos 1970 e 1980, fábricas se mudam para o interior paulista e para outras regiões, buscando <b>incentivos fiscais</b> (a chamada "guerra fiscal" entre estados), salários menores e menos sindicatos. Mesmo assim, o Sudeste segue com a maior parte da produção industrial.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: por que a indústria foi para São Paulo', 'passos': [
                [2600, 'O café gerou dinheiro para investir.', '☕', 'capital'],
                [2600, 'Imigrantes trouxeram mão de obra.', '🧳', 'trabalhadores'],
                [2800, 'Ferrovias, portos e energia estavam ali.', '🚂', 'infraestrutura'],
                [2800, 'A indústria se concentrou em São Paulo.', '🏭', 'concentração']],
                'fecho': 'concentração industrial no Sudeste'},
            'enem': [
                '<b>Substituição de importações</b>: produzir aqui o que antes era importado.',
                'O <b>tripé</b> de JK: Estado + capital nacional + capital estrangeiro.',
                '<b>Desconcentração industrial</b> e <b>guerra fiscal</b> são temas atuais.',
                'A industrialização <b>tardia</b> dependeu do Estado e do capital estrangeiro.'],
            'perguntas': [
                ['A industrialização por substituição de importações consistia em:', ['produzir no país bens que antes eram importados', 'importar todas as máquinas e produtos', 'acabar com a indústria nacional'], 0, 'A ideia era reduzir a dependência externa produzindo internamente.'],
                ['A desconcentração industrial recente no Brasil está ligada:', ['a incentivos fiscais e a custos menores em outras regiões e no interior', 'ao fechamento de todas as fábricas do Sudeste', 'à volta da economia cafeeira'], 0, 'Estados oferecem isenções, e as empresas buscam salários e terrenos mais baratos.']],
        },
        {
            'id': 'energia', 'icone': '⚡',
            'titulo': 'Matriz energética',
            'abre': 'O Brasil tem uma das matrizes energéticas mais limpas do mundo, graças às hidrelétricas e à cana. Mas toda fonte tem custos. Toque em cada uma.',
            'cena': {'tipo': 'partes', 'titulo': 'De onde vem a energia', 'itens': [
                ['matriz', '📊', 'Matriz energética × elétrica', 'A <b>matriz energética</b> inclui toda a energia usada (combustíveis dos carros, indústria etc.). A <b>matriz elétrica</b> é só a eletricidade. Na elétrica brasileira, as renováveis passam de 80%.'],
                ['hidreletrica', '💧', 'Hidrelétricas', 'A principal fonte de eletricidade do Brasil. Renovável, mas alaga grandes áreas, desloca populações (indígenas e ribeirinhos) e afeta rios, como em <b>Belo Monte</b> (PA).'],
                ['petroleo', '🛢️', 'Petróleo e gás', 'A maior fonte da matriz energética brasileira, usada nos transportes e na indústria. Não renovável e emite gases de efeito estufa.'],
                ['cana', '🌾', 'Cana (etanol e bagaço)', 'O <b>Proálcool</b> (1975), criado depois da crise do petróleo, tornou o Brasil referência em etanol. Os carros <b>flex</b> rodam com etanol ou gasolina.'],
                ['eolica', '🌬️', 'Eólica', 'Cresceu muito, sobretudo no <b>Nordeste</b>, onde os ventos são fortes e constantes.'],
                ['solar', '☀️', 'Solar', 'Também cresce rápido, com painéis em telhados e grandes usinas. O Brasil recebe muita radiação solar.'],
                ['nuclear', '☢️', 'Nuclear', 'As usinas de <b>Angra dos Reis</b> (RJ) geram uma parte pequena da eletricidade. O lixo radioativo e o risco de acidentes são as críticas.'],
                ['termica', '🔥', 'Termelétricas', 'Queimam carvão, gás ou óleo. São acionadas quando falta água nos reservatórios, e encarecem a conta de luz (bandeiras tarifárias).']]},
            'blocos': [
                ['Uma matriz limpa, com ressalvas', [
                    'Quase metade da matriz energética brasileira vem de fontes renováveis, muito acima da média mundial. Na eletricidade, a participação das renováveis é ainda maior, por causa das <b>hidrelétricas</b>, da eólica e da solar.']],
                ['O custo das hidrelétricas', [
                    'Hidrelétricas não queimam combustível, mas os <b>reservatórios</b> alagam florestas e terras, deslocam comunidades e mudam a vida dos rios. Em secas fortes, os reservatórios baixam, e o país liga as <b>termelétricas</b>, mais caras e poluentes.']],
                ['O futuro', [
                    'A expansão da energia <b>eólica</b> e <b>solar</b> diversifica a matriz e reduz a dependência das chuvas. Ao mesmo tempo, o pré-sal aumentou a produção de petróleo. O desafio é a <b>transição energética</b>: reduzir os combustíveis fósseis sem deixar faltar energia.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: quando falta água nos reservatórios', 'passos': [
                [2600, 'Uma seca forte reduz as chuvas.', '☀️', 'seca'],
                [2600, 'O nível dos reservatórios das hidrelétricas cai.', '💧', 'reservatório'],
                [2800, 'O país liga as termelétricas.', '🔥', 'termelétricas'],
                [2800, 'A conta de luz sobe (bandeira vermelha).', '💸', 'bandeira vermelha']],
                'fecho': 'dependência das chuvas'},
            'enem': [
                'Diferencie <b>matriz energética</b> (toda a energia) de <b>matriz elétrica</b> (só eletricidade).',
                'Hidrelétrica é renovável, mas tem <b>impactos socioambientais</b> (Belo Monte).',
                'O <b>Proálcool</b> nasceu da crise do petróleo de 1973.',
                'A <b>eólica</b> se concentra no Nordeste.'],
            'perguntas': [
                ['A principal fonte de geração de eletricidade no Brasil é:', ['a hidrelétrica', 'a nuclear', 'o carvão mineral'], 0, 'Os rios de planalto favorecem as hidrelétricas, que geram a maior parte da eletricidade.'],
                ['Um impacto socioambiental das grandes hidrelétricas é:', ['o alagamento de grandes áreas e o deslocamento de populações', 'a emissão de lixo radioativo', 'a falta de geração de energia'], 0, 'Os reservatórios inundam florestas, terras e comunidades.']],
        },
        {
            'id': 'transportes', 'icone': '🚛',
            'titulo': 'Transportes e logística',
            'abre': 'Por que a soja do Mato Grosso viaja milhares de quilômetros de caminhão até o porto? Diga se cada frase é mito ou verdade e descubra os nós da logística brasileira.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['O transporte de cargas no Brasil depende principalmente das rodovias.', True, 'Verdade. A maior parte das cargas viaja de caminhão, uma herança das escolhas feitas a partir dos anos 1950.'],
                ['Para longas distâncias e cargas pesadas, o caminhão é o meio mais barato.', False, 'Mito. Ferrovias e hidrovias são mais baratas e poluem menos nessas situações. O caminhão compensa em distâncias curtas.'],
                ['A greve dos caminhoneiros de 2018 mostrou a dependência do país das rodovias.', True, 'Verdade. Faltou combustível e comida em várias cidades em poucos dias.'],
                ['O Brasil aproveita muito bem seus rios para o transporte de cargas.', False, 'Mito. Apesar dos grandes rios, as hidrovias são pouco usadas, com exceções como a Tietê-Paraná e rios da Amazônia.'],
                ['Novos portos no Norte (Arco Norte) ajudam a escoar a soja do Centro-Oeste.', True, 'Verdade. Portos no Pará e no Amazonas encurtam o caminho até a exportação.'],
                ['As ferrovias brasileiras do século XIX foram construídas principalmente para levar café aos portos.', True, 'Verdade. Por isso muitas ligavam o interior ao litoral, sem formar uma rede integrada.']]},
            'blocos': [
                ['A escolha pelas rodovias', [
                    'A partir de JK, com a indústria automobilística, o Brasil apostou nas <b>rodovias</b>. Elas são rápidas de construir e chegam a qualquer lugar, mas, para cargas pesadas e longas distâncias, custam mais e poluem mais que trens e barcos.']],
                ['Gargalos logísticos', [
                    'Estradas ruins, poucas ferrovias e portos congestionados encarecem o transporte: é o chamado "<b>custo Brasil</b>". A soja do Mato Grosso, por exemplo, viajava até os portos de Santos e Paranaguá. Hoje, parte dela sai pelos portos do <b>Arco Norte</b>.']],
                ['Integrar os modais', [
                    'O ideal é combinar os modais: trem ou barco para longas distâncias e caminhão para as pontas. Isso é a <b>intermodalidade</b>. Projetos de ferrovias, como a Norte-Sul, tentam mudar essa matriz.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o caminho da soja', 'passos': [
                [2600, 'A soja é colhida no Mato Grosso.', '🌱', 'colheita'],
                [2600, 'Segue por milhares de quilômetros de rodovia.', '🚛', 'rodovia'],
                [2800, 'Chega a portos congestionados.', '⚓', 'porto'],
                [2800, 'O frete caro diminui o lucro e encarece tudo.', '💸', 'custo Brasil']],
                'fecho': 'dependência rodoviária'},
            'enem': [
                'O Brasil depende das <b>rodovias</b>, mesmo sendo grande e cheio de rios.',
                'Para longas distâncias, <b>ferrovia e hidrovia</b> são mais baratas e menos poluentes.',
                '<b>Intermodalidade</b>: combinar os meios de transporte.',
                'As ferrovias antigas ligavam o interior ao litoral para <b>exportar</b> café.'],
            'perguntas': [
                ['Para transportar grandes volumes de grãos por longas distâncias, os modais mais eficientes são:', ['ferroviário e hidroviário', 'aéreo e rodoviário', 'apenas rodoviário'], 0, 'Trens e barcos carregam mais carga com menor custo por tonelada e menos poluição.'],
                ['A predominância das rodovias no transporte de cargas no Brasil se explica, em parte:', ['pela opção feita a partir dos anos 1950, ligada à indústria automobilística', 'pela ausência de rios no país', 'pelo baixo custo do frete rodoviário em longas distâncias'], 0, 'O governo JK priorizou as rodovias e a indústria de automóveis.']],
        },
    ],
    'teste': [
        ['A concentração fundiária no Brasil tem origem:', ['nas sesmarias coloniais e na Lei de Terras de 1850', 'na reforma agrária dos anos 1990', 'na imigração japonesa'], 0, 'A distribuição de grandes lotes e a terra como mercadoria mantiveram a concentração.'],
        ['O MATOPIBA é:', ['uma nova fronteira agrícola formada por áreas do Maranhão, Tocantins, Piauí e Bahia', 'um tipo de solo do Sul', 'uma usina hidrelétrica'], 0, 'A região concentra a expansão recente da soja no Cerrado.'],
        ['A Revolução Verde no campo brasileiro trouxe:', ['aumento da produtividade com máquinas, adubos e sementes melhoradas', 'o fim do uso de agrotóxicos', 'a distribuição igualitária das terras'], 0, 'A tecnologia aumentou a produção, mas também o uso de agroquímicos e a concentração.'],
        ['A criação da CSN e da Petrobras, no período Vargas, mostra que a industrialização brasileira:', ['teve forte participação do Estado', 'foi feita apenas por empresas estrangeiras', 'começou no século XVIII'], 0, 'O Estado criou a indústria de base: aço, minério e petróleo.'],
        ['O modelo do tripé, adotado no governo JK, reunia:', ['Estado, capital nacional e capital estrangeiro', 'café, cana e borracha', 'Exército, Igreja e sindicatos'], 0, 'As montadoras estrangeiras se instalaram ao lado de estatais e empresas nacionais.'],
        ['A guerra fiscal entre estados está ligada:', ['à oferta de incentivos fiscais para atrair indústrias', 'à disputa por água entre estados', 'à exportação de minério'], 0, 'Estados reduzem impostos para atrair fábricas, o que contribui para a desconcentração industrial.'],
        ['A matriz elétrica brasileira é considerada limpa porque:', ['a maior parte da eletricidade vem de fontes renováveis, como hidrelétricas, eólica e solar', 'o país não usa petróleo', 'toda a energia vem de usinas nucleares'], 0, 'As renováveis passam de 80% da eletricidade brasileira.'],
        ['O Proálcool, de 1975, foi criado como resposta:', ['à crise do petróleo', 'à falta de chuvas', 'ao fim da escravidão'], 0, 'Com o petróleo caro, o governo incentivou o etanol de cana.'],
        ['A energia eólica no Brasil se concentra principalmente:', ['no Nordeste', 'na Amazônia', 'no Pantanal'], 0, 'O litoral e o interior do Nordeste têm ventos fortes e constantes.'],
        ['O chamado "custo Brasil" no transporte está relacionado:', ['à dependência das rodovias e aos gargalos de infraestrutura', 'ao uso excessivo de hidrovias', 'ao baixo preço do frete'], 0, 'Estradas ruins, poucas ferrovias e portos congestionados encarecem a logística.'],
    ],
}]

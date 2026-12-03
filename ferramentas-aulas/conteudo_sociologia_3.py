# Sociologia, Módulos 6 (Pensando o Brasil) e 7 (Mundo contemporâneo). Ver gerar-aulas.py.
MATERIA = 'Sociologia'
CHAVE = 'sociologia'
ICONE = '👥'

MODULOS = [{
    'id': 'soc6', 'numero': 6, 'nome': 'Pensando o Brasil', 'sobre': 'Os intérpretes do Brasil, o mito da democracia racial e a violência urbana.',
    'aulas': [
        {
            'id': 'formacao-brasil', 'icone': '🇧🇷',
            'titulo': 'Os intérpretes do Brasil',
            'abre': 'Nos anos 1930, alguns pensadores tentaram explicar quem é o povo brasileiro. Suas ideias ainda aparecem muito no ENEM. Toque em cada autor.',
            'cena': {'tipo': 'partes', 'titulo': 'Quem tentou explicar o Brasil', 'itens': [
                ['freyre', '🏠', 'Gilberto Freyre', 'Em <b>Casa-Grande & Senzala</b> (1933), valorizou a <b>miscigenação</b> e a contribuição africana e indígena. Mas descreveu as relações entre senhores e escravizados como mais "suaves" do que foram, o que ajudou a criar o <b>mito da democracia racial</b>.'],
                ['sergio', '🤝', 'Sérgio Buarque de Holanda', 'Em <b>Raízes do Brasil</b> (1936), criou o conceito de <b>homem cordial</b>: o brasileiro age pelo coração, pela emoção e pelas relações pessoais, misturando o <b>público e o privado</b>. Cordial não quer dizer "bonzinho".'],
                ['caio', '📦', 'Caio Prado Júnior', 'Em <b>Formação do Brasil Contemporâneo</b> (1942), mostrou que o Brasil foi organizado como uma colônia de <b>exploração</b>, para fornecer produtos à Europa, o que explica muitas desigualdades.'],
                ['darcy', '🌎', 'Darcy Ribeiro', 'Em <b>O Povo Brasileiro</b> (1995), descreveu o Brasil como fruto do encontro, muitas vezes violento, de indígenas, africanos e europeus, formando um povo novo, mas marcado pela desigualdade.'],
                ['florestan', '✊🏿', 'Florestan Fernandes', 'Estudou a integração do negro na sociedade de classes e mostrou que, depois da abolição, os negros foram deixados à margem. Criticou o mito da democracia racial.'],
                ['patrimonialismo', '💼', 'Patrimonialismo', 'Ideia usada por vários autores (como Raymundo Faoro): quando os governantes tratam o Estado como se fosse <b>propriedade privada</b>, usando cargos e dinheiro público para fins pessoais.'],
                ['jeitinho', '😉', '"Jeitinho brasileiro"', 'O sociólogo Roberto DaMatta discutiu o "você sabe com quem está falando?", que mostra a força das relações pessoais e da hierarquia sobre as regras impessoais.']]},
            'blocos': [
                ['Explicar o Brasil', [
                    'Nos anos 1930, com a urbanização e as mudanças da Era Vargas, intelectuais buscaram entender a formação do Brasil. Eles discutiram a mistura de povos, a herança colonial e escravista e o jeito brasileiro de lidar com a política e as regras.']],
                ['O homem cordial', [
                    'Para Sérgio Buarque de Holanda, o brasileiro tende a agir pelo <b>afeto</b> e pela intimidade, tanto para o bem quanto para o mal. Isso dificulta a separação entre o <b>público</b> e o <b>privado</b>: favores, compadrio e "jeitinho" se misturam com a administração pública. Daí vem o <b>patrimonialismo</b>.']],
                ['Leituras críticas', [
                    'A visão de Gilberto Freyre de uma convivência racial harmoniosa foi criticada por <b>Florestan Fernandes</b> e outros, que mostraram a exclusão dos negros depois da abolição. O ENEM costuma contrapor essas visões.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o público e o privado', 'passos': [
                [2600, 'Um cargo público deveria seguir regras iguais para todos.', '🏛️', 'público'],
                [2600, 'Mas o "amigo do amigo" consegue um favor.', '🤝', 'favor'],
                [2800, 'A relação pessoal vale mais que a regra.', '😉', 'cordialidade'],
                [2800, 'O público e o privado se misturam: patrimonialismo.', '💼', 'patrimonialismo']],
                'fecho': 'homem cordial'},
            'enem': [
                '<b>Homem cordial</b> (Sérgio Buarque): afeto e relações pessoais, mistura de <b>público e privado</b>.',
                'Gilberto Freyre: miscigenação e a base do <b>mito da democracia racial</b>.',
                'Florestan Fernandes: <b>crítica</b> ao mito e exclusão dos negros.',
                '<b>Patrimonialismo</b>: tratar o Estado como propriedade privada.'],
            'perguntas': [
                ['O conceito de "homem cordial", de Sérgio Buarque de Holanda, refere-se:', ['à tendência de agir pelas emoções e relações pessoais, misturando público e privado', 'a um povo sempre gentil e educado', 'ao respeito rigoroso às leis impessoais'], 0, 'Cordial vem de coração: emoção, não necessariamente bondade.'],
                ['O patrimonialismo é a prática de:', ['tratar o Estado e os bens públicos como se fossem propriedade privada', 'preservar o patrimônio histórico', 'investir na bolsa de valores'], 0, 'Cargos e dinheiro públicos passam a servir a interesses pessoais.']],
        },
        {
            'id': 'democracia-racial', 'icone': '⚖️',
            'titulo': 'O mito da democracia racial',
            'abre': '"No Brasil não tem racismo, aqui todo mundo é misturado." Essa ideia é chamada pelos sociólogos de mito da democracia racial. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['O mito da democracia racial é a ideia de que no Brasil as raças convivem em harmonia, sem racismo.', True, 'Verdade. Os dados de renda, educação e violência mostram que essa harmonia não existe.'],
                ['A miscigenação acabou com o racismo no Brasil.', False, 'Mito. A mistura não impediu a discriminação; até criou uma hierarquia de cor, em que quanto mais clara a pele, mais vantagens.'],
                ['O mito da democracia racial dificulta o combate ao racismo, porque nega que ele existe.', True, 'Verdade. Se o problema é negado, fica mais difícil criar políticas contra ele.'],
                ['O movimento negro brasileiro denunciou o mito da democracia racial.', True, 'Verdade. Organizações como o Movimento Negro Unificado (1978) e intelectuais como Lélia Gonzalez e Abdias Nascimento tiveram papel importante.'],
                ['A política de branqueamento, no início da República, estimulou a imigração europeia.', True, 'Verdade. Influenciado por teorias racistas, o governo queria "clarear" a população.'],
                ['O racismo no Brasil é sempre explícito e declarado.', False, 'Mito. Muitas vezes é velado, disfarçado em piadas, "brincadeiras" e atitudes do dia a dia, o que alguns chamam de "racismo cordial".']]},
            'blocos': [
                ['A origem do mito', [
                    'A ideia de que o Brasil seria uma "<b>democracia racial</b>" ganhou força nos anos 1930, inspirada em leituras da obra de Gilberto Freyre e no discurso oficial de unidade nacional. O país se apresentava como exemplo de convivência entre raças, em oposição aos EUA, que tinham segregação legal.']],
                ['O que os dados mostram', [
                    'Pesquisas de <b>Florestan Fernandes</b> e de outros sociólogos, e hoje os dados do IBGE, mostram que pessoas negras ganham menos, têm menos acesso ao ensino superior, são maioria entre as vítimas de homicídio e minoria nos cargos de poder. O racismo brasileiro muitas vezes é <b>velado</b>, o que torna mais difícil enfrentá-lo.']],
                ['A luta do movimento negro', [
                    'O <b>movimento negro</b> denunciou o mito e conquistou mudanças: criminalização do racismo (1988), cotas raciais, ensino de história afro-brasileira e o reconhecimento do <b>20 de novembro</b>, Dia da Consciência Negra, feriado nacional desde 2024.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o discurso e a realidade', 'passos': [
                [2600, 'Discurso: "aqui não tem racismo, somos todos misturados".', '🗣️', 'mito'],
                [2600, 'Dados: negros ganham menos e estudam menos.', '📊', 'renda e escola'],
                [2800, 'Dados: jovens negros são as maiores vítimas de homicídio.', '🚨', 'violência'],
                [2800, 'O mito esconde o racismo e atrasa as soluções.', '🙈', 'negação']],
                'fecho': 'mito da democracia racial'},
            'enem': [
                '<b>Democracia racial</b> é um <b>mito</b>: os dados mostram desigualdade.',
                'O racismo brasileiro costuma ser <b>velado</b> ("racismo cordial").',
                '<b>Branqueamento</b>: imigração europeia e teorias racistas.',
                'Movimento negro: <b>MNU</b> (1978), Lélia Gonzalez, Abdias Nascimento, 20 de novembro.'],
            'perguntas': [
                ['O chamado mito da democracia racial é criticado porque:', ['nega a existência do racismo, apesar das desigualdades raciais evidentes', 'mostra que o Brasil não tem miscigenação', 'defende a segregação legal'], 0, 'Negar o racismo dificulta o seu combate.'],
                ['A política de branqueamento no Brasil, no início do século XX, consistiu em:', ['estimular a imigração europeia com base em ideias racistas', 'garantir terras aos ex-escravizados', 'proibir a imigração'], 0, 'O objetivo era "clarear" a população.']],
        },
        {
            'id': 'violencia-urbana', 'icone': '🚨',
            'titulo': 'Violência urbana e segurança',
            'abre': 'O Brasil tem uma das maiores taxas de homicídio do mundo, e a violência não atinge todos igualmente. Toque em cada tema.',
            'cena': {'tipo': 'partes', 'titulo': 'Entender a violência', 'itens': [
                ['dados', '📊', 'Os números', 'O Brasil registra dezenas de milhares de homicídios por ano. As vítimas são principalmente <b>jovens</b>, <b>homens</b>, <b>negros</b> e moradores das periferias.'],
                ['causas', '🧩', 'Causas complexas', 'Desigualdade, falta de oportunidades, tráfico de drogas e armas, crime organizado, segregação urbana e falhas do Estado se combinam. Não há uma causa única.'],
                ['seletividade', '🚔', 'Seletividade penal', 'A polícia e a justiça tendem a tratar de forma mais dura os pobres e negros. A maioria dos presos é jovem, negra e com pouca escolaridade.'],
                ['encarceramento', '⛓️', 'Encarceramento em massa', 'O Brasil tem uma das maiores populações carcerárias do mundo, com presídios superlotados, que muitas vezes fortalecem as facções.'],
                ['letalidade', '🔫', 'Letalidade policial', 'Muitas mortes acontecem em ações policiais. O debate opõe o combate ao crime ao respeito aos direitos humanos.'],
                ['prevencao', '🏫', 'Prevenção', 'Educação, emprego, cultura, urbanização das periferias e inteligência policial aparecem nos estudos como formas mais eficazes de reduzir a violência do que só a repressão.'],
                ['medo', '😨', 'Cultura do medo', 'O medo da violência muda as cidades: muros, grades, condomínios fechados e menos uso dos espaços públicos.']]},
            'blocos': [
                ['Quem morre e quem é preso', [
                    'A violência no Brasil é <b>desigual</b>. As maiores vítimas de homicídio são jovens negros das periferias, segundo o <b>Atlas da Violência</b>. Ao mesmo tempo, o sistema penal é <b>seletivo</b>: pune mais os pobres e negros, enquanto crimes de colarinho branco são menos punidos.']],
                ['Mais prisão resolve?', [
                    'O país prende cada vez mais, mas a violência não cai na mesma proporção. Presídios superlotados se tornam lugares de recrutamento das <b>facções</b>. Muitos especialistas defendem penas alternativas para crimes leves e foco nos crimes violentos.']],
                ['Segurança e cidadania', [
                    'Segurança pública é um <b>direito</b>. Políticas eficazes combinam polícia bem treinada e investigativa com <b>prevenção</b>: escola, emprego, cultura e presença do Estado nas periferias. O tema aparece em questões sobre direitos humanos, cidade e juventude.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o ciclo do encarceramento', 'passos': [
                [2600, 'Um jovem é preso por um crime leve.', '🚔', 'prisão'],
                [2600, 'No presídio superlotado, é cooptado por uma facção.', '⛓️', 'facção'],
                [2800, 'Sai sem estudo nem emprego, com estigma.', '🏷️', 'estigma'],
                [2800, 'A chance de voltar ao crime aumenta.', '🔁', 'reincidência']],
                'fecho': 'encarceramento em massa'},
            'enem': [
                'Vítimas de homicídio: maioria <b>jovens negros</b> das periferias.',
                '<b>Seletividade penal</b> e <b>encarceramento em massa</b>.',
                'Violência tem <b>causas múltiplas</b>; prevenção é tão importante quanto repressão.',
                'Cultura do medo: muros, condomínios e esvaziamento dos espaços públicos.'],
            'perguntas': [
                ['Os dados sobre homicídios no Brasil mostram que as principais vítimas são:', ['jovens negros e moradores das periferias', 'idosos das áreas rurais', 'pessoas de alta renda'], 0, 'A violência letal é desigual e atinge mais a juventude negra.'],
                ['A seletividade penal significa que:', ['o sistema de justiça pune de forma mais dura determinados grupos, como pobres e negros', 'todos são punidos igualmente', 'nenhum crime é punido'], 0, 'O perfil dos presos mostra essa desigualdade.']],
        },
    ],
    'teste': [
        ['A obra Casa-Grande & Senzala, de Gilberto Freyre, é conhecida por:', ['valorizar a miscigenação, mas suavizar as relações escravistas', 'defender a segregação racial', 'criticar duramente a miscigenação'], 0, 'Ela contribuiu para a ideia de democracia racial.'],
        ['A ideia de que o Brasil foi organizado como colônia de exploração para abastecer a Europa é de:', ['Caio Prado Júnior', 'Gilberto Freyre', 'Roberto DaMatta'], 0, 'Formação do Brasil Contemporâneo (1942).'],
        ['A frase "Você sabe com quem está falando?", analisada por Roberto DaMatta, revela:', ['a força da hierarquia e das relações pessoais sobre as regras impessoais', 'o respeito igual às leis', 'a ausência de hierarquia no Brasil'], 0, 'Quem tem prestígio tenta ficar acima das regras.'],
        ['Florestan Fernandes mostrou que, após a abolição:', ['os negros foram deixados à margem da sociedade de classes', 'os negros receberam terras e escolas', 'o racismo desapareceu'], 0, 'Ele criticou o mito da democracia racial.'],
        ['O racismo brasileiro é frequentemente descrito como velado porque:', ['muitas vezes aparece disfarçado em piadas e atitudes cotidianas, sendo negado', 'não existe', 'é sempre declarado em leis'], 0, 'O racismo velado dificulta a denúncia e o combate.'],
        ['O Movimento Negro Unificado (MNU), criado em 1978, teve papel importante:', ['na denúncia do mito da democracia racial e na luta contra o racismo', 'na defesa do branqueamento', 'na criação da escravidão'], 0, 'O movimento negro conquistou mudanças como a criminalização do racismo.'],
        ['O Dia da Consciência Negra, 20 de novembro, homenageia:', ['Zumbi dos Palmares', 'a princesa Isabel', 'Gilberto Freyre'], 0, 'É a data da morte de Zumbi, em 1695.'],
        ['O encarceramento em massa no Brasil é criticado porque:', ['os presídios superlotados fortalecem facções sem reduzir a violência na mesma proporção', 'o Brasil quase não prende ninguém', 'só prende crimes de colarinho branco'], 0, 'Prender mais não tem resolvido o problema da violência.'],
        ['Segundo muitos estudos, uma forma eficaz de reduzir a violência a longo prazo é:', ['combinar policiamento inteligente com prevenção, como educação, emprego e cultura', 'apenas aumentar as penas', 'proibir o uso dos espaços públicos'], 0, 'A violência tem causas sociais que exigem prevenção.'],
        ['A chamada "cultura do medo" nas cidades se manifesta:', ['em muros, grades, condomínios fechados e menos uso dos espaços públicos', 'no aumento das praças movimentadas', 'no fim da segregação urbana'], 0, 'O medo muda a forma como as pessoas vivem a cidade.'],
    ],
}, {
    'id': 'soc7', 'numero': 7, 'nome': 'Mundo contemporâneo', 'sobre': 'Modernidade líquida, mídia e redes, consumo e meio ambiente.',
    'aulas': [
        {
            'id': 'globalizacao-cultura', 'icone': '💧',
            'titulo': 'Modernidade líquida e globalização',
            'abre': 'Empregos que mudam, relações que começam e terminam rápido, identidades que se reinventam. Para Zygmunt Bauman, vivemos uma modernidade "líquida". Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'A vida no mundo atual', 'itens': [
                ['liquida', '💧', 'Modernidade líquida', 'Para <b>Bauman</b>, as estruturas sólidas (empregos estáveis, laços duradouros, instituições fortes) foram se desfazendo. Tudo fica fluido, provisório e incerto.'],
                ['relacoes', '💔', 'Amor líquido', 'Relações mais frágeis e descartáveis, como "conexões" que se desfazem com um clique.'],
                ['consumidor', '🛍️', 'Cidadão consumidor', 'As pessoas passam a ser vistas e a se ver principalmente como <b>consumidores</b>.'],
                ['individualismo', '🧍', 'Individualização', 'Cada um é responsável sozinho por resolver problemas que são sociais, como o desemprego.'],
                ['risco', '☢️', 'Sociedade de risco', 'O sociólogo <b>Ulrich Beck</b> mostrou que a modernidade produz riscos globais, como poluição, crises e acidentes nucleares, que atingem todos.'],
                ['hibridismo', '🎶', 'Hibridismo cultural', 'A globalização mistura culturas: o funk carioca com batidas eletrônicas, o k-pop no Brasil, a comida japonesa adaptada. Não é só homogeneização.'],
                ['glocal', '🌍', 'Global e local', 'Culturas locais reagem à globalização: algumas se fortalecem e se reinventam, outras são ameaçadas.']]},
            'blocos': [
                ['Do sólido ao líquido', [
                    'O sociólogo polonês <b>Zygmunt Bauman</b> (1925–2017) comparou a sociedade atual a um líquido: muda de forma o tempo todo. O emprego para a vida toda, os laços duradouros e as certezas deram lugar à <b>flexibilidade</b> e à <b>insegurança</b>.']],
                ['Indivíduo e consumo', [
                    'Na modernidade líquida, a <b>identidade</b> é construída e trocada como um produto, e o consumo vira forma de pertencer. Problemas sociais, como o desemprego, passam a ser vividos como fracassos individuais.']],
                ['Globalização cultural', [
                    'A globalização espalha marcas, músicas e filmes, o que pode levar à <b>homogeneização</b>. Mas também há <b>hibridismo</b>: culturas se misturam e criam coisas novas, e culturas locais resistem. Questões do ENEM pedem para identificar essas dinâmicas em exemplos do cotidiano.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: do sólido ao líquido', 'passos': [
                [2600, 'Antes: um emprego para a vida toda.', '🏭', 'sólido'],
                [2600, 'Hoje: contratos curtos e trocas frequentes.', '🔄', 'flexível'],
                [2800, 'Relações e identidades também ficam provisórias.', '💧', 'fluido'],
                [2800, 'Mais liberdade, mas também mais insegurança.', '⚖️', 'incerteza']],
                'fecho': 'modernidade líquida'},
            'enem': [
                '<b>Bauman</b>: modernidade líquida, amor líquido, cidadão consumidor.',
                '<b>Ulrich Beck</b>: sociedade de risco.',
                'Globalização cultural: <b>homogeneização</b> e <b>hibridismo</b>.',
                'Individualização de problemas sociais.'],
            'perguntas': [
                ['O conceito de modernidade líquida, de Zygmunt Bauman, descreve uma sociedade:', ['em que vínculos, empregos e identidades são frágeis e mudam rapidamente', 'com instituições cada vez mais sólidas e estáveis', 'sem nenhum tipo de consumo'], 0, 'As estruturas sólidas da modernidade se dissolvem.'],
                ['O hibridismo cultural é:', ['a mistura de elementos de diferentes culturas, gerando novas formas', 'o desaparecimento de todas as culturas', 'a proibição de culturas estrangeiras'], 0, 'A globalização também mistura e cria, não só homogeneíza.']],
        },
        {
            'id': 'meios-comunicacao', 'icone': '📱',
            'titulo': 'Mídia, redes sociais e desinformação',
            'abre': 'Algoritmos escolhem o que você vê, notícias falsas viralizam e todo mundo vira produtor de conteúdo. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Os algoritmos das redes sociais mostram mais do mesmo conteúdo que a pessoa já curte.', True, 'Verdade. Isso pode criar "bolhas" ou câmaras de eco, em que só vemos opiniões parecidas com as nossas.'],
                ['Fake news são sempre fáceis de identificar.', False, 'Mito. Muitas imitam o visual de sites de notícia, usam dados fora de contexto ou misturam verdade com mentira.'],
                ['Notícias falsas costumam se espalhar mais rápido que as verdadeiras, porque despertam emoções fortes.', True, 'Verdade. Estudos mostram que conteúdos que provocam raiva ou medo são mais compartilhados.'],
                ['Checar a fonte, a data e procurar a notícia em outros veículos ajuda a combater a desinformação.', True, 'Verdade. Agências de checagem e a educação midiática são ferramentas importantes.'],
                ['As redes sociais são neutras e não têm interesses econômicos.', False, 'Mito. As plataformas lucram com a atenção e os dados dos usuários, vendidos para publicidade.'],
                ['A desinformação pode afetar eleições e campanhas de saúde, como a vacinação.', True, 'Verdade. Por isso o tema aparece em debates sobre democracia e saúde pública.']]},
            'blocos': [
                ['Da TV às redes', [
                    'Os <b>meios de comunicação de massa</b> (jornal, rádio, TV) concentravam a produção de notícias em poucas empresas. Com a internet, qualquer pessoa pode produzir e espalhar conteúdo. Isso democratizou a voz, mas também abriu espaço para a <b>desinformação</b>.']],
                ['Algoritmos e bolhas', [
                    'As plataformas usam <b>algoritmos</b> que escolhem o que aparece para cada um, com base no que ele curte. O objetivo é prender a <b>atenção</b>, que é vendida para anunciantes. O efeito colateral são as <b>bolhas</b> e a polarização. Os dados pessoais viraram mercadoria.']],
                ['Combater a desinformação', [
                    'A <b>educação midiática</b> ensina a checar fonte, data, autor e contexto e a desconfiar de títulos sensacionalistas. Agências de checagem verificam boatos. O ENEM liga esse tema à cidadania, à democracia e à ciência: a redação de 2018 tratou da manipulação do comportamento do usuário pelo controle de dados na internet.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: como nasce uma bolha', 'passos': [
                [2600, 'Você curte um tipo de publicação.', '👍', 'curtida'],
                [2600, 'O algoritmo mostra mais coisas parecidas.', '🤖', 'algoritmo'],
                [2800, 'Opiniões diferentes quase não aparecem.', '🙈', 'filtro'],
                [2800, 'Você passa a achar que todos pensam como você.', '🫧', 'bolha']],
                'fecho': 'câmara de eco'},
            'enem': [
                '<b>Algoritmos</b> criam bolhas e polarização.',
                '<b>Fake news</b> exploram emoções e se espalham rápido.',
                'Plataformas lucram com <b>atenção e dados</b>.',
                '<b>Educação midiática</b> e checagem de fontes (redação ENEM 2018).'],
            'perguntas': [
                ['As "bolhas" nas redes sociais são formadas porque:', ['os algoritmos mostram principalmente conteúdos parecidos com o que o usuário já consome', 'todas as pessoas veem exatamente o mesmo conteúdo', 'as redes proíbem opiniões'], 0, 'O filtro dos algoritmos reduz o contato com opiniões diferentes.'],
                ['Uma atitude que ajuda a combater a desinformação é:', ['verificar a fonte, a data e procurar a notícia em outros veículos', 'compartilhar logo para avisar os amigos', 'confiar em qualquer título chamativo'], 0, 'A checagem evita espalhar boatos.']],
        },
        {
            'id': 'consumo', 'icone': '🛒',
            'titulo': 'Sociedade de consumo',
            'abre': 'Por que compramos o que não precisamos? O consumo virou forma de status, identidade e até de felicidade. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Consumir para ser', 'itens': [
                ['sociedade-consumo', '🛒', 'Sociedade de consumo', 'Sociedade em que o consumo é central na vida e na identidade das pessoas, estimulado pela publicidade e pelo crédito.'],
                ['consumismo', '🛍️', 'Consumismo', 'Comprar além das necessidades, buscando status, prazer ou pertencimento.'],
                ['obsolescencia', '📱', 'Obsolescência programada', 'Produtos feitos para durar pouco ou ficar "ultrapassados" rápido, para que sejam trocados.'],
                ['publicidade', '📺', 'Publicidade', 'Não vende só produtos, mas estilos de vida, sonhos e identidades.'],
                ['fetiche', '✨', 'Fetichismo da mercadoria', 'Conceito de Marx: as mercadorias parecem ter valor "mágico" por si mesmas, escondendo o trabalho e a exploração que as produziram.'],
                ['infantil', '🧸', 'Publicidade infantil', 'A publicidade dirigida a crianças é considerada abusiva no Brasil, porque elas têm menos capacidade de crítica.'],
                ['impacto', '🗑️', 'Impacto ambiental', 'Consumo excessivo gera lixo, gasta recursos naturais e aumenta emissões. O consumo consciente busca reduzir esses impactos.']]},
            'blocos': [
                ['Consumir para pertencer', [
                    'Na <b>sociedade de consumo</b>, os objetos não servem só para satisfazer necessidades: eles comunicam quem somos. Marcas, roupas e celulares viram símbolos de <b>status</b> e pertencimento. A <b>publicidade</b> vende estilos de vida e cria desejos.']],
                ['O ciclo do descarte', [
                    'A <b>obsolescência programada</b> e a moda rápida fazem os produtos serem trocados cada vez mais rápido. Isso gera lucro, mas também <b>lixo</b> e uso intenso de recursos naturais. O lixo eletrônico é um dos que mais crescem.']],
                ['Crítica e alternativas', [
                    'Para Bauman, viramos "<b>cidadãos consumidores</b>"; para a Escola de Frankfurt, a indústria cultural transforma tudo em mercadoria. Como alternativa, surgem o <b>consumo consciente</b>, a economia circular, o conserto e a troca. O Código de Defesa do Consumidor (1990) protege contra abusos.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o ciclo do descarte', 'passos': [
                [2600, 'A propaganda mostra o celular novo como indispensável.', '📺', 'desejo'],
                [2600, 'Você troca o antigo, que ainda funcionava.', '📱', 'troca'],
                [2800, 'O aparelho velho vira lixo eletrônico.', '🗑️', 'descarte'],
                [2800, 'Mais recursos extraídos e mais lixo no planeta.', '🌍', 'impacto']],
                'fecho': 'consumismo e meio ambiente'},
            'enem': [
                'Consumo como <b>status e identidade</b>, estimulado pela publicidade.',
                '<b>Obsolescência programada</b> e lixo eletrônico.',
                '<b>Fetichismo da mercadoria</b> (Marx) esconde o trabalho.',
                'Publicidade infantil abusiva e <b>consumo consciente</b>.'],
            'perguntas': [
                ['A obsolescência programada é:', ['a estratégia de fabricar produtos para durarem pouco ou ficarem ultrapassados rapidamente', 'a reciclagem de produtos velhos', 'o conserto gratuito de aparelhos'], 0, 'Ela estimula a troca frequente e o consumo.'],
                ['Na sociedade de consumo, os objetos:', ['também funcionam como símbolos de status e identidade', 'servem apenas para necessidades básicas', 'não têm nenhum significado social'], 0, 'Marcas e produtos comunicam quem somos ou queremos ser.']],
        },
    ],
    'teste': [
        ['Para Zygmunt Bauman, na modernidade líquida:', ['os vínculos e as instituições ficam mais frágeis e provisórios', 'os empregos são todos estáveis e para a vida toda', 'não existe consumo'], 0, 'A sociedade muda de forma o tempo todo, como um líquido.'],
        ['A ideia de "sociedade de risco", de Ulrich Beck, refere-se:', ['aos riscos globais produzidos pela própria modernidade, como poluição e crises', 'aos esportes radicais', 'ao fim de todos os perigos'], 0, 'A modernidade cria riscos que atingem todo o planeta.'],
        ['A globalização cultural pode gerar homogeneização, mas também:', ['hibridismo, com a mistura de culturas e o surgimento de novas formas', 'o fim de toda comunicação', 'a proibição do comércio'], 0, 'Culturas se misturam e se reinventam.'],
        ['As plataformas de redes sociais lucram principalmente:', ['com a atenção e os dados dos usuários, usados para publicidade', 'com a venda de jornais impressos', 'com impostos'], 0, 'A atenção dos usuários é vendida aos anunciantes.'],
        ['A educação midiática tem como objetivo:', ['desenvolver a capacidade crítica diante das informações e da mídia', 'proibir o uso da internet', 'ensinar a criar fake news'], 0, 'Saber checar fontes e analisar mensagens é parte da cidadania.'],
        ['As fake news tendem a se espalhar rapidamente porque:', ['despertam emoções fortes, como raiva e medo', 'são sempre verdadeiras', 'são proibidas de ser compartilhadas'], 0, 'Conteúdos emocionais são mais compartilhados.'],
        ['O consumismo é caracterizado por:', ['comprar além das necessidades, em busca de status, prazer ou pertencimento', 'consumir apenas o essencial', 'produzir o próprio alimento'], 0, 'O consumo excessivo está ligado à publicidade e ao status.'],
        ['No Brasil, a publicidade dirigida a crianças é considerada abusiva porque:', ['as crianças têm menor capacidade de crítica diante das mensagens', 'as crianças não assistem à TV', 'a publicidade é proibida para todos'], 0, 'A criança é mais vulnerável à persuasão.'],
        ['O fetichismo da mercadoria, em Marx, significa que:', ['as mercadorias parecem ter valor próprio, escondendo o trabalho que as produziu', 'os produtos são feitos por magia', 'o consumo é proibido'], 0, 'As relações de trabalho ficam invisíveis no produto.'],
        ['Uma alternativa ao consumismo é:', ['o consumo consciente, com redução, reutilização e conserto', 'trocar de celular todo mês', 'comprar sem pensar no impacto'], 0, 'O consumo consciente reduz o impacto social e ambiental.'],
    ],
}]

# História, Módulo 5: Antiguidade e Idade Média. Ver gerar-aulas.py.
MATERIA = 'História'

MODULOS = [{
    'id': 'his5', 'numero': 5, 'nome': 'Antiguidade e Idade Média',
    'aulas': [
        {
            'id': 'grecia',
            'titulo': 'Grécia: a democracia ateniense',
            'abre': 'A palavra democracia nasceu em Atenas, há uns 2.500 anos: demos (povo) + kratos (poder). Mas o "povo" de Atenas era bem menor do que parece. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Em Atenas, todos os moradores da cidade podiam votar.', False, 'Mito. Só os cidadãos votavam: homens adultos, livres, filhos de pais atenienses. Mulheres, estrangeiros (metecos) e escravizados ficavam de fora, a grande maioria.'],
                ['A democracia ateniense era direta: os cidadãos votavam as leis na assembleia.', True, 'Verdade. Na Eclésia, a assembleia, os próprios cidadãos discutiam e votavam. Hoje, em geral, elegemos representantes.'],
                ['Muitos cargos públicos em Atenas eram preenchidos por sorteio.', True, 'Verdade. O sorteio era visto como mais democrático do que a eleição, que favorecia os ricos e famosos.'],
                ['O ostracismo era a pena de morte para quem traísse a cidade.', False, 'Mito. Era o exílio de 10 anos, votado pelos cidadãos, para quem fosse considerado uma ameaça à democracia.'],
                ['Esparta era uma sociedade militarizada, governada por poucos.', True, 'Verdade. Esparta era uma oligarquia: os meninos eram treinados para a guerra desde os 7 anos.'],
                ['Clístenes é lembrado como um dos criadores da democracia ateniense.', True, 'Verdade. Por volta de 508 a.C., suas reformas reorganizaram os cidadãos e abriram a participação política.']]},
            'blocos': [
                ['Cidades independentes', [
                    'A Grécia antiga não era um país, mas um conjunto de <b>pólis</b>, cidades-Estado independentes, cada uma com suas leis. As mais famosas eram <b>Atenas</b> e <b>Esparta</b>, muito diferentes entre si.']],
                ['Como funcionava a democracia', [
                    'Depois das reformas de Sólon e de <b>Clístenes</b>, os cidadãos atenienses passaram a decidir na <b>Eclésia</b>, a assembleia que se reunia em praça pública. Era uma <b>democracia direta</b>: cada cidadão falava e votava.',
                    'Mas a cidadania era restrita. Estima-se que os cidadãos fossem uma <b>pequena parte</b> da população: mulheres, estrangeiros e escravizados não participavam. A democracia ateniense dependia, inclusive, do trabalho escravizado.']],
                ['O que ficou dos gregos', [
                    'Além da ideia de democracia, os gregos deixaram a <b>filosofia</b> (Sócrates, Platão, Aristóteles), o teatro, a história escrita e os Jogos Olímpicos. Muito da política e da ciência do Ocidente parte desses conceitos.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: quem votava em Atenas', 'passos': [
                [2600, 'Toda a população de Atenas: homens, mulheres, estrangeiros e escravizados.', '🏛️', 'população'],
                [2600, 'Saem os escravizados, que não tinham direitos.', '⛓️', '− escravizados'],
                [2600, 'Saem os estrangeiros (metecos) e as mulheres.', '🚫', '− metecos e mulheres'],
                [2800, 'Sobram os cidadãos: homens livres, filhos de atenienses. Só eles votavam.', '🗳️', 'cidadãos']],
                'fecho': 'democracia com cidadania restrita'},
            'enem': [
                'A pegadinha clássica: a democracia de Atenas tinha <b>cidadania restrita</b>. Mulheres, estrangeiros e escravizados não votavam.',
                'Saiba a diferença entre democracia <b>direta</b> (Atenas) e <b>representativa</b> (a de hoje).',
                '<b>Ostracismo</b> é exílio, não pena de morte.',
                'O ENEM compara Atenas e Esparta e relaciona os gregos com conceitos políticos atuais.'],
            'perguntas': [
                ['Na democracia ateniense, ficavam excluídos da cidadania:', ['os homens livres filhos de atenienses', 'as mulheres, os estrangeiros e os escravizados', 'apenas os soldados'], 1, 'Só os homens adultos, livres e filhos de atenienses eram cidadãos com direito a participar da assembleia.'],
                ['A democracia de Atenas era considerada direta porque:', ['os cidadãos votavam diretamente as leis na assembleia', 'o rei escolhia os governantes', 'os cidadãos elegiam deputados para decidir por eles'], 0, 'Na Eclésia, cada cidadão podia falar e votar, sem representantes.']],
        },
        {
            'id': 'roma',
            'titulo': 'Roma: república, império e cidadania',
            'abre': 'Roma começou como uma pequena cidade e terminou como um império que ia da Inglaterra ao Oriente Médio. Arraste a linha do tempo e veja como a cidade passou de monarquia a república e de república a império, até a queda no Ocidente.',
            'cena': {'tipo': 'tempo', 'titulo': 'Mil anos de Roma', 'itens': [
                ['753 a.C.', 'Fundação (lenda)', '🐺', 'Segundo a lenda, Roma foi fundada pelos gêmeos <b>Rômulo e Remo</b>, criados por uma loba. Começa a <b>Monarquia</b>.'],
                ['509 a.C.', 'República', '🏛️', 'O último rei é expulso. O poder passa ao <b>Senado</b>, dominado pelos <b>patrícios</b> (aristocratas), e a dois cônsules eleitos.'],
                ['494 a.C.', 'Tribunos da plebe', '✊', 'Os <b>plebeus</b> (pequenos proprietários, artesãos, comerciantes) se retiram da cidade em protesto e conquistam os <b>tribunos da plebe</b>, que podiam vetar leis.'],
                ['c. 450 a.C.', 'Lei das Doze Tábuas', '📜', 'As leis passam a ser <b>escritas</b> e expostas em público. Antes, só os patrícios sabiam quais eram. É a base do <b>direito romano</b>.'],
                ['264–146 a.C.', 'Guerras Púnicas', '🐘', 'Roma vence Cartago e domina o Mediterrâneo. As conquistas trazem riqueza e <b>muitos escravizados</b>.'],
                ['27 a.C.', 'Império', '👑', '<b>Otávio</b> recebe o título de <b>Augusto</b>: começa o Império. O Senado continua existindo, mas o poder fica com o imperador.'],
                ['313', 'Édito de Milão', '✝️', 'O imperador Constantino libera o culto cristão. Em 380, o cristianismo vira a religião oficial do Império.'],
                ['476', 'Queda do Ocidente', '🏚️', 'O último imperador do Ocidente é deposto por um chefe germânico. O marco é usado para o fim da Antiguidade e o início da <b>Idade Média</b>. O Império do Oriente (Bizantino) dura até 1453.']]},
            'blocos': [
                ['Patrícios contra plebeus', [
                    'Na República, os <b>patrícios</b> controlavam o Senado e as leis. Os <b>plebeus</b>, que eram a maioria e lutavam no exército, foram conquistando direitos aos poucos: os tribunos da plebe, as leis escritas (Doze Tábuas) e, mais tarde, o fim da escravidão por dívidas.']],
                ['Conquistas e escravidão', [
                    'A expansão encheu Roma de riquezas e de <b>escravizados</b> capturados nas guerras. Os grandes proprietários passaram a usar esse trabalho nos latifúndios, e muitos pequenos camponeses perderam as terras e foram para a cidade.',
                    'Para acalmar essa multidão pobre, os governantes distribuíam trigo e ofereciam espetáculos no Coliseu: a política do "<b>pão e circo</b>".']],
                ['A crise e o legado', [
                    'Com o fim das grandes conquistas, faltaram escravizados e dinheiro, e a pressão dos povos germânicos aumentou. O Império foi dividido (395) e o do Ocidente caiu em 476.',
                    'Ficaram o <b>direito romano</b>, base de muitas leis de hoje, o <b>latim</b>, de onde vem o português, e a ideia de <b>cidadania</b> como conjunto de direitos.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: conquistas, escravidão e pão e circo', 'passos': [
                [2600, 'Roma conquista novos territórios.', '⚔️', 'conquistas'],
                [2600, 'Chegam milhares de escravizados aos latifúndios.', '⛓️', 'escravizados'],
                [2800, 'Pequenos camponeses perdem as terras e vão para a cidade.', '🏙️', 'êxodo'],
                [2800, 'O governo distribui trigo e espetáculos: pão e circo.', '🏟️', 'pão e circo']],
                'fecho': 'riqueza para poucos'},
            'enem': [
                'A <b>Lei das Doze Tábuas</b> foi uma conquista dos plebeus: lei escrita é lei que todos podem conhecer.',
                '"<b>Pão e circo</b>" aparece até em comparações com a política de hoje.',
                'O ano <b>476</b> marca a queda do Império Romano do Ocidente e o início da Idade Média, por convenção.',
                'O <b>direito romano</b> e o latim são as heranças mais cobradas.'],
            'perguntas': [
                ['A Lei das Doze Tábuas foi importante porque:', ['tornou as leis escritas e públicas, uma conquista dos plebeus', 'criou o Império Romano', 'proibiu o cristianismo'], 0, 'Antes, só os patrícios conheciam as leis. Com as Doze Tábuas, elas ficaram expostas para todos.'],
                ['O ano de 476 é usado como marco:', ['da fundação de Roma', 'da queda do Império Romano do Ocidente e do início da Idade Média', 'da conversão de Constantino'], 1, 'Em 476, o último imperador do Ocidente foi deposto. Por convenção, é o fim da Antiguidade.']],
            'nota': 'A data de 753 a.C. vem de uma lenda; os historiadores falam em ocupação do local desde antes.',
        },
        {
            'id': 'feudalismo',
            'titulo': 'Feudalismo',
            'abre': 'Depois da queda de Roma, a Europa ocidental ficou mais rural e mais insegura. A terra virou a principal riqueza, e quase todo mundo tinha deveres com alguém. Toque em cada peça para montar a sociedade feudal.',
            'cena': {'tipo': 'partes', 'titulo': 'A sociedade feudal', 'itens': [
                ['ordens', '⛪', 'Três ordens', 'A sociedade era dividida em quem <b>reza</b> (clero), quem <b>luta</b> (nobreza) e quem <b>trabalha</b> (servos). Era uma sociedade <b>estamental</b>: quase não havia como mudar de grupo.'],
                ['senhor', '🏰', 'Senhor feudal', 'Nobre dono de um <b>feudo</b> (grande propriedade). Tinha poder sobre as terras e sobre os camponeses que viviam nelas: cobrava tributos e fazia justiça.'],
                ['suserania', '🤝', 'Suserania e vassalagem', 'Um nobre (<b>suserano</b>) dava terras a outro (<b>vassalo</b>), que em troca jurava <b>fidelidade</b> e ajuda militar. Era uma rede de lealdades entre nobres.'],
                ['servo', '🧑‍🌾', 'Servo', 'Camponês preso à terra. Não podia sair do feudo, mas também não podia ser vendido, como um escravizado. Trabalhava e pagava obrigações ao senhor.'],
                ['corveia', '⛏️', 'Corveia', 'Trabalho <b>gratuito</b> do servo nas terras do senhor (o manso senhorial) alguns dias por semana.'],
                ['talha', '🌾', 'Talha', 'Parte da <b>produção</b> das terras do servo que ia para o senhor.'],
                ['banalidade', '🍞', 'Banalidades', 'Taxas pelo uso do <b>moinho</b>, do <b>forno</b> e do lagar, que pertenciam ao senhor.'],
                ['mansos', '🗺️', 'Divisão do feudo', 'O feudo tinha o <b>manso senhorial</b> (do senhor), o <b>manso servil</b> (lotes dos servos) e as terras comunais (bosques e pastos de uso comum).'],
                ['igreja', '✝️', 'Igreja', 'A maior proprietária de terras da Europa. Cobrava o <b>dízimo</b>, guardava os livros nos mosteiros e dava a explicação religiosa para a ordem social.']]},
            'blocos': [
                ['Como o feudalismo surgiu', [
                    'Com a crise do Império Romano e as invasões germânicas, as cidades e o comércio encolheram. Muita gente foi para o campo buscar <b>proteção</b> junto aos grandes proprietários, em troca de trabalho. A economia ficou <b>agrária</b>, quase sem moeda, e cada feudo produzia quase tudo de que precisava.']],
                ['Servo não é escravo', [
                    'O <b>servo</b> estava preso à terra: se o feudo mudasse de dono, ele continuava lá. Mas não era uma mercadoria, como o escravizado, e tinha direito a um lote para plantar. Em troca, devia corveia, talha, banalidades e outras taxas.']],
                ['Uma visão de mundo religiosa', [
                    'A Igreja dizia que a divisão em três ordens era vontade de Deus. Questionar a ordem social era questionar a religião. Por isso o feudalismo era tão estável e durou séculos.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: como nasce a servidão', 'passos': [
                [2600, 'O Império Romano entra em crise e chegam as invasões.', '⚔️', 'invasões'],
                [2600, 'As cidades esvaziam: as pessoas vão para o campo.', '🌾', 'ruralização'],
                [2800, 'Os camponeses pedem proteção a um grande proprietário.', '🏰', 'proteção'],
                [2800, 'Em troca, ficam presos à terra e devem trabalho: nasce a servidão.', '🧑‍🌾', 'servidão']],
                'fecho': 'terra e proteção em troca de trabalho'},
            'enem': [
                'Diferença mais cobrada: o <b>servo</b> era preso à terra, mas não era propriedade do senhor como o escravizado.',
                'Saiba as obrigações: <b>corveia</b> (trabalho), <b>talha</b> (produção), <b>banalidades</b> (uso de moinho e forno).',
                'Sociedade <b>estamental</b>: quase sem mobilidade social, justificada pela religião.',
                '<b>Suserania e vassalagem</b> é uma relação entre nobres, não entre senhor e servo.'],
            'perguntas': [
                ['A corveia era a obrigação do servo de:', ['trabalhar de graça nas terras do senhor alguns dias por semana', 'pagar pelo uso do moinho', 'lutar nas Cruzadas'], 0, 'Na corveia, o servo trabalhava no manso senhorial sem receber nada.'],
                ['Uma diferença entre o servo medieval e o escravizado é que o servo:', ['podia ser vendido em mercados', 'estava preso à terra, mas não era propriedade do senhor', 'era livre para mudar de feudo quando quisesse'], 1, 'O servo não podia deixar o feudo, mas também não podia ser vendido como mercadoria.']],
        },
        {
            'id': 'igreja-medieval',
            'titulo': 'Igreja, cruzadas e cidades medievais',
            'abre': 'A Idade Média não foi mil anos parados. A partir do século XI, as Cruzadas reabriram o comércio, as cidades renasceram e surgiu um novo grupo social: a burguesia. Arraste a linha do tempo até a crise do século XIV.',
            'cena': {'tipo': 'tempo', 'titulo': 'Da Igreja forte à crise', 'itens': [
                ['800', 'Carlos Magno', '👑', 'O papa coroa <b>Carlos Magno</b> imperador. A aliança entre Igreja e reis marca o poder católico na Europa.'],
                ['1054', 'Cisma do Oriente', '⛪', 'A Igreja se divide em <b>Católica Romana</b> (Ocidente) e <b>Ortodoxa</b> (Oriente, com sede em Constantinopla).'],
                ['1095', 'Primeira Cruzada', '⚔️', 'O papa convoca a <b>Primeira Cruzada</b> para tomar Jerusalém dos muçulmanos. Até o fim do século XIII houve várias expedições.'],
                ['séc. XI–XIII', 'Renascimento comercial', '⚖️', 'O comércio volta a crescer, com <b>feiras</b> (como as de Champagne) e rotas pelo Mediterrâneo. Os <b>burgos</b> (cidades) crescem, e com eles a <b>burguesia</b>.'],
                ['séc. XIII', 'Corporações e universidades', '🎓', 'Artesãos se organizam em <b>corporações de ofício</b> (mestres, oficiais e aprendizes). Surgem as primeiras <b>universidades</b>, como as de Bolonha e Paris.'],
                ['1347', 'Peste Negra', '💀', 'A <b>peste bubônica</b> mata cerca de um terço da população europeia em poucos anos.'],
                ['1337–1453', 'Guerra dos Cem Anos', '🏹', 'França e Inglaterra guerreiam por mais de um século. Junto com a fome, a peste e as revoltas camponesas, forma a <b>crise do século XIV</b>.'],
                ['1453', 'Queda de Constantinopla', '🏰', 'Os turcos otomanos tomam Constantinopla. É um dos marcos do fim da Idade Média.']]},
            'blocos': [
                ['O poder da Igreja', [
                    'A Igreja era a maior proprietária de terras, cobrava o <b>dízimo</b> e podia <b>excomungar</b>, ou seja, expulsar alguém da comunidade cristã, até reis. Nos mosteiros, monges copiavam e guardavam os livros antigos. A partir do século XIII, a <b>Inquisição</b> perseguiu quem a Igreja considerava herege.']],
                ['Cruzadas e comércio', [
                    'As Cruzadas tinham motivos <b>religiosos</b> (retomar Jerusalém) e também <b>econômicos e políticos</b>: terras para nobres sem herança e lucros para cidades comerciais como Veneza e Gênova. Militarmente, falharam, mas <b>reabriram o Mediterrâneo</b> ao comércio europeu.']],
                ['Nasce a burguesia', [
                    'Nos <b>burgos</b> viviam comerciantes e artesãos, os <b>burgueses</b>, que não se encaixavam nas três ordens. Eles queriam liberdade para comerciar e moedas que valessem em todo lugar. Esse grupo vai crescer e mudar a Europa nos séculos seguintes.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: das Cruzadas à burguesia', 'passos': [
                [2600, 'As Cruzadas levam europeus ao Oriente.', '⚔️', 'Cruzadas'],
                [2600, 'O Mediterrâneo volta a ser rota de comércio.', '⛵', 'comércio'],
                [2800, 'Feiras e burgos crescem: surge a burguesia.', '🏘️', 'burgos'],
                [2800, 'Moeda e comércio enfraquecem a ordem feudal.', '🪙', 'crise feudal']],
                'fecho': 'renascimento comercial e urbano'},
            'enem': [
                'Chamar a Idade Média de "<b>Idade das Trevas</b>" é uma visão criada depois, por renascentistas e iluministas. O ENEM costuma questionar essa ideia.',
                'A <b>burguesia</b> nasce nos <b>burgos</b>: comerciantes e artesãos fora das três ordens.',
                'Cruzadas: motivos religiosos e econômicos. Consequência mais cobrada: a <b>reabertura do comércio</b> no Mediterrâneo.',
                'A <b>crise do século XIV</b> = fome + peste + guerra + revoltas camponesas.'],
            'perguntas': [
                ['Uma consequência das Cruzadas para a Europa ocidental foi:', ['a reabertura do Mediterrâneo ao comércio europeu', 'o fim do cristianismo', 'a volta à economia sem moeda'], 0, 'Mesmo sem manter Jerusalém, as Cruzadas reativaram as rotas comerciais com o Oriente.'],
                ['A burguesia surgiu na Idade Média:', ['nos mosteiros, entre os monges', 'nos burgos, entre comerciantes e artesãos', 'nos feudos, entre os servos'], 1, 'Os burgueses eram os moradores dos burgos, ligados ao comércio e ao artesanato.']],
        },
    ],
    'teste': [
        ['Na Grécia antiga, a pólis era:', ['uma cidade-Estado independente, com leis próprias', 'o nome do rei de Atenas', 'um templo dedicado a Zeus'], 0, 'A Grécia era formada por várias pólis, como Atenas e Esparta, cada uma com seu governo.'],
        ['A democracia ateniense é considerada limitada porque:', ['só os homens livres filhos de atenienses eram cidadãos', 'todos os moradores votavam, inclusive estrangeiros', 'o rei podia anular as votações'], 0, 'Mulheres, estrangeiros e escravizados, a maioria da população, não tinham direitos políticos.'],
        ['Em comparação com Atenas, Esparta era:', ['uma democracia direta', 'uma oligarquia militarizada', 'uma república comercial'], 1, 'Em Esparta poucos governavam, e a educação era voltada para a guerra.'],
        ['Na República romana, a luta dos plebeus resultou:', ['na criação dos tribunos da plebe e das leis escritas', 'no fim do Senado', 'na proclamação do Império'], 0, 'Os plebeus conquistaram os tribunos, que podiam vetar leis, e a Lei das Doze Tábuas.'],
        ['A expressão "pão e circo" se refere:', ['à distribuição de trigo e espetáculos para acalmar a população pobre de Roma', 'à alimentação dos soldados nas guerras', 'aos rituais religiosos gregos'], 0, 'Governantes romanos ofereciam comida e diversão para evitar revoltas da plebe urbana.'],
        ['Uma herança de Roma presente no Brasil atual é:', ['o direito romano e a língua derivada do latim', 'o sistema de castas', 'a democracia direta'], 0, 'O direito brasileiro tem raízes no direito romano, e o português vem do latim.'],
        ['Na sociedade feudal, a relação de suserania e vassalagem ocorria entre:', ['nobres, com troca de terras por fidelidade e ajuda militar', 'servos e escravizados', 'o papa e os camponeses'], 0, 'O suserano cedia terras ao vassalo, que jurava fidelidade e apoio na guerra.'],
        ['A talha era:', ['parte da produção do servo entregue ao senhor', 'uma taxa paga à Igreja pelo casamento', 'o trabalho gratuito nas terras do senhor'], 0, 'Na talha, o servo entregava parte do que colhia em seu lote. O trabalho gratuito era a corveia.'],
        ['O renascimento comercial e urbano da Baixa Idade Média (séculos XI a XIII) favoreceu:', ['o surgimento da burguesia', 'o fortalecimento da servidão', 'o fim do uso de moedas'], 0, 'Com o comércio e as cidades, cresceu o grupo de comerciantes e artesãos: a burguesia.'],
        ['A Peste Negra, no século XIV:', ['matou cerca de um terço da população europeia', 'atingiu só a Ásia', 'foi controlada com vacinas'], 0, 'A peste bubônica se espalhou a partir de 1347 e causou uma enorme mortalidade na Europa.'],
    ],
}]

# História, Módulo 7: Século XX. Ver gerar-aulas.py.
MATERIA = 'História'

MODULOS = [{
    'id': 'his7', 'numero': 7, 'nome': 'Imperialismo e século XX',
    'aulas': [
        {
            'id': 'imperialismo', 'icone': '🗺️',
            'titulo': 'Imperialismo e a partilha da África',
            'abre': 'No fim do século XIX, as potências industriais dividiram a África e boa parte da Ásia entre si. A disputa por colônias ajudou a levar à Primeira Guerra. Toque em cada peça.',
            'cena': {'tipo': 'partes', 'titulo': 'Como funcionou o imperialismo', 'itens': [
                ['industria', '🏭', 'Indústria faminta', 'A <b>Segunda Revolução Industrial</b> precisava de matérias-primas (borracha, petróleo, minérios), de mercados para vender e de lugares para investir capital.'],
                ['berlim', '✂️', 'Conferência de Berlim', 'Em 1884–1885, as potências europeias definiram regras para dividir a África. <b>Nenhum africano</b> participou. As fronteiras foram traçadas com régua, sem respeitar povos e culturas.'],
                ['racismo', '🧪', 'Racismo "científico"', 'Teorias como o <b>darwinismo social</b> diziam que havia raças superiores e inferiores. Eram falsas, mas serviam para justificar a dominação.'],
                ['fardo', '🎒', '"Fardo do homem branco"', 'Poema de Kipling (1899) que apresentava a colonização como uma "missão civilizadora", um dever dos europeus. Escondia a exploração.'],
                ['congo', '✋🏿', 'Congo de Leopoldo II', 'O rei da Bélgica tratou o Congo como propriedade pessoal. Quem não entregava a cota de borracha podia ter as mãos cortadas. Milhões morreram.'],
                ['opio', '🌺', 'Guerras do Ópio', 'A Inglaterra fez guerra contra a China (1839–1842) para continuar vendendo ópio. A China perdeu e teve de abrir portos e entregar Hong Kong.'],
                ['india', '🐘', 'Índia britânica', 'A "joia da coroa" do Império Britânico. A Revolta dos Cipaios (1857) foi esmagada, e a Índia passou ao governo direto da rainha.'],
                ['adwa', '🛡️', 'Resistência: Adwa', 'Em 1896, a <b>Etiópia</b> derrotou o exército italiano na Batalha de Adwa e manteve sua independência. Houve resistências em toda a África e na Ásia, como a Revolta dos Boxers na China.']]},
            'blocos': [
                ['Um novo colonialismo', [
                    'O <b>imperialismo</b> (ou neocolonialismo) do século XIX foi diferente da colonização dos séculos XVI a XVIII. O motor agora era a <b>indústria</b>: as potências queriam matérias-primas, mercados consumidores e lugares para aplicar o capital acumulado. Inglaterra e França ficaram com as maiores fatias, mas Alemanha, Bélgica, Itália e Portugal também disputaram territórios.']],
                ['As justificativas', [
                    'A dominação foi apresentada como "civilização" e "progresso". O <b>racismo científico</b> e o <b>darwinismo social</b> davam uma aparência de ciência à ideia de superioridade europeia. Hoje se sabe que essas teorias não têm nenhuma base científica.']],
                ['As consequências', [
                    'A disputa por colônias aumentou a rivalidade entre as potências e ajudou a provocar a <b>Primeira Guerra Mundial</b>. Na África, as fronteiras artificiais, a exploração econômica e as divisões étnicas reforçadas pelos colonizadores deixaram marcas que aparecem até hoje.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: da fábrica à colônia', 'passos': [
                [2600, 'As fábricas europeias precisam de borracha, minérios e algodão.', '🏭', 'indústria'],
                [2600, 'As potências dividem a África na Conferência de Berlim.', '✂️', '1884'],
                [2800, 'Os africanos são forçados a trabalhar e a pagar impostos.', '⛓️', 'exploração'],
                [2800, 'A disputa entre as potências esquenta e leva à guerra.', '💥', '1914']],
                'fecho': 'colônias e rivalidades'},
            'enem': [
                'Imperialismo do século XIX = <b>Segunda Revolução Industrial</b> (matéria-prima, mercado e capital).',
                '<b>Conferência de Berlim</b> (1884–1885): partilha da África sem nenhum africano.',
                'Justificativas: <b>darwinismo social</b>, racismo científico e "missão civilizadora".',
                'Rivalidades imperialistas estão entre as causas da <b>Primeira Guerra</b>.'],
            'perguntas': [
                ['A Conferência de Berlim (1884–1885) tratou:', ['da partilha da África entre as potências europeias', 'da independência dos países africanos', 'do fim da Primeira Guerra'], 0, 'Nenhum representante africano participou.'],
                ['O darwinismo social foi usado no século XIX para:', ['combater o racismo', 'justificar a dominação europeia com a falsa ideia de raças superiores', 'explicar a evolução das plantas'], 1, 'Era uma distorção das ideias de Darwin, sem base científica.']],
        },
        {
            'id': 'primeira-guerra',
            'titulo': 'Primeira Guerra e Revolução Russa',
            'abre': 'Em 1914, um assassinato em Sarajevo jogou as potências europeias numa guerra que matou milhões. No meio dela, a Rússia fez a primeira revolução socialista da história. Arraste a linha do tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'Da tensão à guerra', 'itens': [
                ['1871', 'Unificação alemã', '🇩🇪', 'A <b>Alemanha</b> se unifica e cresce rápido como potência industrial, disputando mercados e colônias com Inglaterra e França.'],
                ['1907', 'Dois blocos', '🤝', 'A Europa se divide: <b>Tríplice Aliança</b> (Alemanha, Áustria-Hungria e Itália) e <b>Tríplice Entente</b> (Inglaterra, França e Rússia). É a "paz armada".'],
                ['1914', 'Sarajevo', '🔫', 'O herdeiro do trono austro-húngaro, <b>Francisco Ferdinando</b>, é assassinado em Sarajevo por um nacionalista sérvio. As alianças entram em ação, e a guerra começa.'],
                ['1914–1917', 'Guerra de trincheiras', '🪖', 'Os exércitos ficam presos em <b>trincheiras</b>. Metralhadoras, gás venenoso, tanques e aviões tornam a guerra um massacre.'],
                ['1917', 'EUA e Revolução Russa', '☭', 'Os <b>EUA</b> entram ao lado da Entente. Na Rússia, o czar cai em fevereiro, e em outubro os <b>bolcheviques</b> de Lênin tomam o poder com o lema "<b>paz, terra e pão</b>".'],
                ['1918', 'Fim da guerra', '🕊️', 'A Rússia sai da guerra em março. Em novembro, a Alemanha assina o <b>armistício</b>.'],
                ['1919', 'Tratado de Versalhes', '📜', 'A Alemanha é declarada <b>culpada</b>, perde territórios e colônias, tem o exército limitado e deve pagar enormes <b>indenizações</b>. É criada a <b>Liga das Nações</b>.']]},
            'blocos': [
                ['As causas', [
                    'A guerra teve várias causas: a disputa <b>imperialista</b> por colônias e mercados, os <b>nacionalismos</b> (como o pan-eslavismo nos Bálcãs e a revanche francesa contra a Alemanha), a <b>corrida armamentista</b> e o sistema de alianças. O atentado de Sarajevo foi só o <b>estopim</b>.']],
                ['A Revolução Russa', [
                    'A Rússia era um império atrasado, governado por um <b>czar</b> absoluto, com camponeses pobres e operários explorados. A guerra trouxe derrotas e fome. Em 1917, o czar foi derrubado e, em outubro, os <b>bolcheviques</b> criaram o primeiro Estado socialista, que em 1922 virou a <b>União Soviética</b> (URSS).']],
                ['Uma paz que preparou outra guerra', [
                    'O <b>Tratado de Versalhes</b> humilhou a Alemanha. A crise econômica e o ressentimento alemão foram usados, anos depois, pelo nazismo. Por isso muitos historiadores dizem que Versalhes plantou as sementes da Segunda Guerra.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: das causas ao estopim', 'passos': [
                [2600, 'Potências disputam colônias e mercados: o imperialismo.', '🌍', 'imperialismo'],
                [2600, 'Nacionalismos e corrida armamentista aumentam a tensão.', '💣', 'armas'],
                [2800, 'A Europa se divide em dois blocos de alianças.', '🤝', 'alianças'],
                [2800, 'O atentado de Sarajevo é o estopim da guerra.', '🔫', '1914']],
                'fecho': 'Sarajevo foi o estopim, não a causa'},
            'enem': [
                'Diferencie <b>causas</b> (imperialismo, nacionalismo, alianças) do <b>estopim</b> (Sarajevo).',
                'O <b>Tratado de Versalhes</b> é ligado à crise alemã e à ascensão do nazismo.',
                'A Revolução Russa tirou a Rússia da guerra e criou o primeiro Estado socialista.',
                'A guerra de trincheiras e as novas armas mostram a "<b>guerra total</b>", que mobilizou populações inteiras.'],
            'perguntas': [
                ['O Tratado de Versalhes (1919):', ['impôs à Alemanha a culpa pela guerra, perda de territórios e pesadas indenizações', 'criou a União Soviética', 'declarou a Rússia vencedora da guerra'], 0, 'O tratado puniu duramente a Alemanha, o que gerou ressentimento e crise.'],
                ['Entre as causas da Primeira Guerra Mundial estão:', ['as disputas imperialistas, os nacionalismos e o sistema de alianças', 'a Revolução Industrial no Brasil', 'a queda do Muro de Berlim'], 0, 'O assassinato em Sarajevo foi o estopim; as causas eram mais profundas.']],
        },
        {
            'id': 'totalitarismos',
            'titulo': 'Nazismo e fascismo',
            'abre': 'Entre as duas guerras, regimes totalitários chegaram ao poder prometendo ordem e grandeza nacional. Eles controlaram tudo, perseguiram minorias e levaram ao Holocausto. Toque em cada peça para reconhecer as marcas desses regimes.',
            'cena': {'tipo': 'partes', 'titulo': 'As marcas do totalitarismo', 'itens': [
                ['crise', '📉', 'Crise de 1929', 'A quebra da Bolsa de Nova York espalhou desemprego pelo mundo. Na Alemanha, ainda abalada por Versalhes, milhões ficaram sem trabalho.'],
                ['fascismo', '🇮🇹', 'Fascismo italiano', '<b>Mussolini</b> chegou ao poder em 1922, depois da Marcha sobre Roma. O fascismo exaltava o Estado e a nação acima de tudo.'],
                ['nazismo', '🇩🇪', 'Nazismo alemão', '<b>Hitler</b> foi nomeado chanceler em 1933, por meios legais, e em poucos meses acabou com a democracia. O nazismo somava o fascismo a um <b>racismo</b> extremo.'],
                ['partido', '1️⃣', 'Partido único', 'Os outros partidos foram proibidos. Oposição virava crime.'],
                ['lider', '🗣️', 'Culto ao líder', 'O <b>Duce</b> (Mussolini) e o <b>Führer</b> (Hitler) eram apresentados como salvadores da pátria, que não podiam ser questionados.'],
                ['propaganda', '📢', 'Propaganda', 'Rádio, cinema, cartazes e grandes desfiles. Na Alemanha, o ministro <b>Goebbels</b> controlava a comunicação e espalhava a ideologia do regime.'],
                ['anticomunismo', '🚫', 'Anticomunismo e antiliberalismo', 'Os regimes se diziam contra o comunismo e contra a democracia liberal, vista como fraca.'],
                ['racismo', '🧬', 'Racismo e antissemitismo', 'O nazismo defendia uma suposta superioridade "ariana" e perseguia <b>judeus</b>, ciganos (roma e sinti), homossexuais, pessoas com deficiência e opositores.'],
                ['holocausto', '🕯️', 'Holocausto', 'O assassinato em massa de cerca de <b>6 milhões de judeus</b> em campos de concentração e extermínio, além de milhões de outras vítimas.'],
                ['stalinismo', '☭', 'Stalinismo', 'Na URSS, Stálin também montou um regime totalitário, de esquerda: partido único, culto ao líder, expurgos e campos de trabalho forçado (<b>gulags</b>).']]},
            'blocos': [
                ['Por que esses regimes cresceram', [
                    'Depois da Primeira Guerra, muitos países viviam <b>crise econômica</b>, desemprego e medo do comunismo. A <b>crise de 1929</b> piorou tudo. Líderes que prometiam ordem, emprego e grandeza nacional ganharam apoio de parte da população, de empresários e de setores da classe média.']],
                ['O que eles tinham em comum', [
                    '<b>Partido único</b>, <b>culto ao líder</b>, <b>propaganda</b> massiva, censura, polícia política, nacionalismo exaltado e controle da vida das pessoas, da escola ao trabalho. O Estado deveria estar em tudo.']],
                ['O Holocausto e a memória', [
                    'O racismo nazista levou ao <b>Holocausto</b>: perseguição, guetos e campos de extermínio, como <b>Auschwitz</b>. Lembrar o Holocausto é uma forma de combater o <b>discurso de ódio</b> e o negacionismo, temas que o ENEM relaciona com o presente.',
                    'No Brasil, o movimento mais parecido foi o <b>Integralismo</b>, de Plínio Salgado, nos anos 1930.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: da crise à ditadura', 'passos': [
                [2600, 'A crise de 1929 espalha desemprego e medo.', '📉', 'crise'],
                [2600, 'Um líder promete ordem, emprego e grandeza nacional.', '🗣️', 'líder'],
                [2800, 'Chega ao poder, às vezes por meios legais.', '🗳️', 'poder'],
                [2800, 'Fecha partidos, censura e persegue minorias.', '🚫', 'ditadura']],
                'fecho': 'totalitarismo'},
            'enem': [
                'Hitler chegou ao poder por <b>meios legais</b> e depois destruiu a democracia. O ENEM usa isso para falar da fragilidade das democracias.',
                'Saiba as características comuns: <b>partido único</b>, <b>culto ao líder</b>, <b>propaganda</b>, nacionalismo e repressão.',
                'Questões trazem <b>cartazes</b> e discursos da época: identifique a propaganda e o inimigo inventado.',
                'O <b>stalinismo</b> também é totalitário, mesmo sendo de esquerda.'],
            'perguntas': [
                ['Uma característica comum ao nazismo e ao fascismo é:', ['o pluripartidarismo e a liberdade de imprensa', 'o partido único, o culto ao líder e a propaganda massiva', 'a defesa da democracia liberal'], 1, 'Os dois regimes proibiram partidos, exaltaram o líder e controlaram a comunicação.'],
                ['O Holocausto foi:', ['o assassinato em massa de cerca de 6 milhões de judeus e de outros grupos pelo regime nazista', 'um tratado de paz assinado em 1919', 'uma política econômica contra a crise de 1929'], 0, 'O Holocausto foi o genocídio promovido pelos nazistas, principalmente contra os judeus.']],
        },
        {
            'id': 'segunda-guerra',
            'titulo': 'Segunda Guerra Mundial',
            'abre': 'Foi o conflito mais mortal da história: dezenas de milhões de mortos, o Holocausto e as bombas atômicas. O Brasil também lutou. Arraste a linha do tempo de 1938 a 1945.',
            'cena': {'tipo': 'tempo', 'titulo': 'De 1938 a 1945', 'itens': [
                ['1938', 'Apaziguamento', '🤝', 'Hitler anexa a <b>Áustria</b> e exige parte da Tchecoslováquia. Inglaterra e França aceitam em Munique, achando que assim evitariam a guerra: a política de <b>apaziguamento</b>.'],
                ['1939', 'Invasão da Polônia', '⚔️', 'Depois de um pacto de não agressão com a URSS, a Alemanha invade a <b>Polônia</b> em 1º de setembro. Inglaterra e França declaram guerra: começa a Segunda Guerra.'],
                ['1940', 'Queda da França', '🇫🇷', 'Com a <b>guerra-relâmpago</b> (blitzkrieg), a Alemanha ocupa a França em semanas. A Inglaterra resiste aos bombardeios.'],
                ['1941', 'URSS e Pearl Harbor', '💥', 'A Alemanha invade a <b>URSS</b>. Em dezembro, o Japão ataca a base americana de <b>Pearl Harbor</b>, e os EUA entram na guerra.'],
                ['1943', 'Stalingrado', '❄️', 'Os soviéticos vencem a batalha de <b>Stalingrado</b>, a virada da guerra na Europa. O Eixo começa a recuar.'],
                ['1944', 'Dia D e a FEB', '🇧🇷', 'Em 6 de junho, os Aliados desembarcam na Normandia (<b>Dia D</b>). A <b>Força Expedicionária Brasileira</b> luta na Itália.'],
                ['1945', 'Fim da guerra', '☢️', 'A Alemanha se rende em maio. Em agosto, os EUA lançam bombas atômicas em <b>Hiroshima e Nagasaki</b>, e o Japão se rende. Em outubro, é criada a <b>ONU</b>.']]},
            'blocos': [
                ['Eixo contra Aliados', [
                    'De um lado, o <b>Eixo</b>: Alemanha, Itália e Japão. Do outro, os <b>Aliados</b>: Inglaterra, França, URSS (a partir de 1941), EUA (a partir de 1941) e outros. Foi uma guerra mundial de verdade, com frentes na Europa, na África, na Ásia e no Pacífico.']],
                ['O Brasil na guerra', [
                    'O governo Vargas ficou neutro no início, negociando com os dois lados. Depois que submarinos alemães afundaram navios brasileiros, o Brasil declarou guerra ao Eixo em <b>1942</b>. Cerca de 25 mil soldados da <b>FEB</b> lutaram na Itália, com vitórias como a de <b>Monte Castelo</b> (1945). Em troca, os EUA ajudaram a financiar a usina de Volta Redonda.']],
                ['O mundo depois de 1945', [
                    'A guerra deixou dezenas de milhões de mortos. Para evitar outra catástrofe, foram criadas a <b>ONU</b> (1945) e a <b>Declaração Universal dos Direitos Humanos</b> (1948). Os crimes nazistas foram julgados no Tribunal de Nuremberg. EUA e URSS saíram como superpotências rivais: começava a <b>Guerra Fria</b>.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: de Versalhes à Guerra Fria', 'passos': [
                [2600, 'Versalhes e a crise de 1929 alimentam o nazismo.', '📉', 'crise'],
                [2600, 'O Eixo se expande, e o apaziguamento falha.', '⚔️', 'expansão'],
                [2800, 'A guerra termina com as bombas atômicas, em 1945.', '☢️', '1945'],
                [2800, 'Nascem a ONU e a rivalidade entre EUA e URSS.', '🌐', 'ONU']],
                'fecho': 'um novo mundo bipolar'},
            'enem': [
                'O marco do início é a <b>invasão da Polônia</b> (1939); o do fim, as <b>bombas atômicas</b> e a rendição do Japão (1945).',
                'A política de <b>apaziguamento</b> aparece como exemplo do que não deu certo diante de regimes expansionistas.',
                'A participação do Brasil (<b>FEB</b>) e a contradição de uma ditadura (Estado Novo) lutando contra o fascismo são temas cobrados.',
                '<b>ONU</b> (1945) e <b>Declaração Universal dos Direitos Humanos</b> (1948) são as consequências mais lembradas.'],
            'perguntas': [
                ['O marco do início da Segunda Guerra Mundial é:', ['a invasão da Polônia pela Alemanha, em 1939', 'o assassinato em Sarajevo, em 1914', 'o ataque a Pearl Harbor, em 1945'], 0, 'A invasão da Polônia levou Inglaterra e França a declarar guerra à Alemanha.'],
                ['Uma consequência da Segunda Guerra Mundial foi:', ['a criação da ONU e a rivalidade entre EUA e URSS', 'a volta das monarquias absolutistas na Europa', 'o fim do uso de armas nucleares no mundo'], 0, 'A ONU nasceu em 1945, e os EUA e a URSS se tornaram superpotências rivais.']],
            'nota': 'O total de mortos na Segunda Guerra varia entre as estimativas, de cerca de 60 a 85 milhões de pessoas.',
        },
        {
            'id': 'guerra-fria',
            'titulo': 'Guerra Fria e descolonização',
            'abre': 'De 1947 a 1991, EUA e URSS disputaram o mundo sem nunca se enfrentar diretamente: corrida armamentista, corrida espacial e guerras em outros países. Ao mesmo tempo, dezenas de colônias na Ásia e na África ficaram independentes. Toque em cada peça.',
            'cena': {'tipo': 'partes', 'titulo': 'O mundo dividido em dois', 'itens': [
                ['bipolaridade', '🌐', 'Bipolaridade', 'Dois blocos: o <b>capitalista</b>, liderado pelos EUA, e o <b>socialista</b>, liderado pela URSS. Cada um defendia um modelo de economia e sociedade.'],
                ['marshall', '💵', 'Plano Marshall (1947)', 'Ajuda econômica dos EUA para reconstruir a Europa ocidental e afastá-la do comunismo. Junto veio a <b>Doutrina Truman</b>, de "conter" o avanço soviético.'],
                ['blocos', '🛡️', 'OTAN × Pacto de Varsóvia', 'Duas alianças militares: a <b>OTAN</b> (1949), dos EUA e aliados, e o <b>Pacto de Varsóvia</b> (1955), da URSS e do Leste Europeu.'],
                ['muro', '🧱', 'Muro de Berlim', 'Construído em <b>1961</b> para impedir a fuga de alemães do lado socialista. Virou o símbolo da Guerra Fria e caiu em <b>1989</b>.'],
                ['corridas', '🚀', 'Corridas armamentista e espacial', 'As potências acumularam milhares de <b>bombas nucleares</b>. No espaço, a URSS lançou o Sputnik (1957) e Gagarin (1961); os EUA levaram o homem à Lua (1969).'],
                ['cuba', '🇨🇺', 'Cuba e a crise dos mísseis', 'Em 1959, a <b>Revolução Cubana</b> levou Fidel Castro ao poder. Em 1962, mísseis soviéticos em Cuba deixaram o mundo à beira de uma guerra nuclear.'],
                ['vietna', '🌾', 'Coreia e Vietnã', 'Guerras "quentes" em países divididos. Na <b>Coreia</b> (1950–1953) e no <b>Vietnã</b> (até 1975), as superpotências apoiaram lados opostos. No Vietnã, os EUA saíram derrotados.'],
                ['america-latina', '🌎', 'Ditaduras na América Latina', 'Em nome do combate ao comunismo, os EUA apoiaram golpes e ditaduras militares, como no <b>Brasil</b> (1964), no Chile (1973) e na Argentina (1976).'],
                ['descolonizacao', '🌍', 'Descolonização', 'Depois de 1945, colônias da Ásia e da África se tornaram independentes: a <b>Índia</b> (1947), com a resistência não violenta de Gandhi; a Argélia, depois de guerra contra a França; <b>Angola</b> e <b>Moçambique</b> (1975), de Portugal.'],
                ['bandung', '🤝', 'Não alinhados', 'Na <b>Conferência de Bandung</b> (1955), países da Ásia e da África defenderam não se alinhar a nenhum bloco. Surgiu a ideia de "Terceiro Mundo".'],
                ['fim', '🔚', 'Fim da URSS (1991)', 'Gorbachev tentou reformar a URSS com a <b>perestroika</b> (economia) e a <b>glasnost</b> (abertura política). Os países do Leste deixaram o socialismo, o Muro caiu em 1989, e a URSS acabou em 1991.']]},
            'blocos': [
                ['Por que "fria"', [
                    'EUA e URSS <b>nunca lutaram diretamente</b> um contra o outro, porque uma guerra nuclear destruiria os dois. A disputa aconteceu na economia, na propaganda, no esporte, no espaço e em <b>guerras indiretas</b> em outros países, como Coreia, Vietnã e Afeganistão.']],
                ['A América Latina no meio da disputa', [
                    'Depois da Revolução Cubana, os EUA passaram a apoiar governos e golpes anticomunistas na região. As ditaduras do Brasil, Chile, Argentina e Uruguai chegaram a cooperar para perseguir opositores (a <b>Operação Condor</b>).']],
                ['Descolonização e o fim da Guerra Fria', [
                    'As potências europeias, enfraquecidas pela guerra, perderam suas colônias. Muitos novos países herdaram <b>fronteiras artificiais</b>, traçadas pelos colonizadores, o que gerou conflitos que duram até hoje.',
                    'Nos anos 1980, a URSS entrou em crise econômica. A queda do <b>Muro de Berlim</b> (1989) e o fim da URSS (1991) encerraram a Guerra Fria, e os EUA ficaram como única superpotência.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: do fim da guerra à queda do Muro', 'passos': [
                [2600, '1945: EUA e URSS saem da guerra como superpotências.', '🌐', '1945'],
                [2600, 'O mundo se divide em dois blocos rivais.', '🛡️', 'blocos'],
                [2800, 'Corridas armamentista e espacial, sem guerra direta.', '🚀', 'corridas'],
                [2800, '1989: o Muro de Berlim cai; em 1991, a URSS acaba.', '🧱', '1989']],
                'fecho': 'fim da bipolaridade'},
            'enem': [
                '"<b>Fria</b>" porque não houve confronto militar direto entre EUA e URSS, só guerras indiretas.',
                'A <b>ditadura de 1964</b> no Brasil deve ser lida dentro da Guerra Fria.',
                'A <b>descolonização</b> e as fronteiras artificiais aparecem em questões sobre conflitos atuais na África e na Ásia.',
                '<b>Queda do Muro</b> (1989) e <b>fim da URSS</b> (1991) marcam o fim da Guerra Fria.'],
            'perguntas': [
                ['O conflito entre EUA e URSS recebeu o nome de Guerra Fria porque:', ['as duas superpotências não se enfrentaram militarmente de forma direta', 'aconteceu só em países de clima frio', 'durou apenas alguns meses'], 0, 'A disputa ocorreu por meio de alianças, corridas armamentista e espacial e guerras em outros países.'],
                ['A queda do Muro de Berlim, em 1989, simbolizou:', ['o início da Segunda Guerra Mundial', 'o fim da divisão da Europa e a crise do bloco socialista', 'a criação da OTAN'], 1, 'A queda do Muro abriu caminho para a reunificação da Alemanha e para o fim da URSS, em 1991.']],
        },
    ],
    'teste': [
        ['O assassinato do arquiduque Francisco Ferdinando, em 1914, é considerado:', ['o estopim da Primeira Guerra Mundial', 'a principal causa da Segunda Guerra', 'o início da Guerra Fria'], 0, 'As causas eram o imperialismo, os nacionalismos e as alianças; o atentado foi o estopim.'],
        ['A Revolução Russa de outubro de 1917:', ['levou os bolcheviques ao poder e criou o primeiro Estado socialista', 'restaurou o poder absoluto do czar', 'colocou a Rússia ao lado da Alemanha na guerra até 1918'], 0, 'Os bolcheviques, liderados por Lênin, tomaram o poder com o lema "paz, terra e pão".'],
        ['A crise de 1929 contribuiu para a ascensão do nazismo porque:', ['espalhou desemprego e insatisfação, que o nazismo explorou', 'enriqueceu a Alemanha rapidamente', 'fortaleceu os partidos democráticos'], 0, 'O desemprego em massa e o ressentimento com Versalhes favoreceram discursos autoritários.'],
        ['O imperialismo europeu do século XIX estava ligado à Segunda Revolução Industrial porque as potências buscavam:', ['matérias-primas, mercados consumidores e lugares para investir capital', 'apenas espalhar o cristianismo', 'mão de obra para as fábricas europeias'], 0, 'A indústria era o motor da expansão colonial.'],
        ['O regime de Stálin na URSS também é considerado totalitário porque tinha:', ['partido único, culto ao líder, repressão e campos de trabalho forçado', 'eleições livres com vários partidos', 'liberdade de imprensa total'], 0, 'O stalinismo usou expurgos, censura e gulags, como os regimes fascistas, mas com ideologia de esquerda.'],
        ['A política de apaziguamento, adotada por Inglaterra e França em 1938, consistiu em:', ['aceitar exigências de Hitler para tentar evitar a guerra', 'invadir a Alemanha imediatamente', 'aliar-se ao Japão'], 0, 'Em Munique, as potências aceitaram a anexação dos Sudetos, mas isso não impediu a guerra.'],
        ['O Brasil participou da Segunda Guerra Mundial:', ['enviando a Força Expedicionária Brasileira para lutar na Itália', 'ao lado da Alemanha e do Japão', 'sem enviar nenhum soldado'], 0, 'A FEB lutou ao lado dos Aliados, com vitórias como a de Monte Castelo.'],
        ['A Declaração Universal dos Direitos Humanos foi aprovada pela ONU em:', ['1948', '1789', '1919'], 0, 'Depois dos horrores da guerra e do Holocausto, a ONU aprovou a Declaração em 1948.'],
        ['O Plano Marshall tinha como objetivo:', ['reconstruir a Europa ocidental e afastá-la do comunismo', 'financiar a expansão soviética', 'criar o Muro de Berlim'], 0, 'Os EUA deram ajuda econômica à Europa ocidental para fortalecer o bloco capitalista.'],
        ['A Conferência de Berlim (1884–1885) é lembrada porque:', ['as potências europeias dividiram a África sem a participação de africanos', 'criou a ONU', 'pôs fim à escravidão no mundo'], 0, 'As fronteiras artificiais traçadas ali geraram conflitos duradouros.'],
    ],
}]

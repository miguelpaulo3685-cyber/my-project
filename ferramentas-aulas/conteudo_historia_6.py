# História, Módulo 6: Idade Moderna e revoluções. Ver gerar-aulas.py.
MATERIA = 'História'

MODULOS = [{
    'id': 'his6', 'numero': 6, 'nome': 'Idade Moderna e revoluções',
    'aulas': [
        {
            'id': 'renascimento-reforma',
            'titulo': 'Renascimento e Reformas religiosas',
            'abre': 'Entre os séculos XIV e XVI, a Europa mudou a forma de pensar: o ser humano foi para o centro da arte e do conhecimento, a imprensa espalhou ideias e a Igreja Católica perdeu o monopólio da fé. Toque em cada peça para entender essa virada.',
            'cena': {'tipo': 'partes', 'titulo': 'Uma nova forma de ver o mundo', 'itens': [
                ['humanismo', '📚', 'Humanismo', 'Movimento intelectual que valorizava o estudo dos textos <b>gregos e romanos</b> e a capacidade humana de conhecer e criar.'],
                ['antropocentrismo', '🧍', 'Antropocentrismo', 'O <b>ser humano</b> no centro das preocupações, em vez de tudo girar só em torno de Deus (teocentrismo). Não significa abandonar a religião.'],
                ['mecenato', '💰', 'Mecenato', 'Ricos comerciantes, banqueiros (como os <b>Médici</b>, de Florença) e papas financiavam artistas, para ganhar prestígio.'],
                ['arte', '🎨', 'Arte renascentista', 'Perspectiva, proporção e estudo do corpo humano. Leonardo da Vinci (<b>Mona Lisa</b>), Michelangelo (teto da <b>Capela Sistina</b>) e Rafael são os nomes mais cobrados.'],
                ['imprensa', '🖨️', 'Imprensa', 'Por volta de <b>1450</b>, Gutenberg desenvolveu a prensa de tipos móveis. Livros ficaram mais baratos e as ideias circularam muito mais rápido.'],
                ['lutero', '📜', 'Lutero (1517)', 'O monge <b>Martinho Lutero</b> publicou as 95 teses contra a <b>venda de indulgências</b> (o perdão dos pecados em troca de dinheiro). Defendia a salvação pela fé e a leitura da Bíblia por todos.'],
                ['calvino', '📖', 'Calvino', '<b>João Calvino</b> pregava a <b>predestinação</b>: Deus já escolheu os salvos. O trabalho e o sucesso seriam sinais disso, uma ética que agradava à burguesia.'],
                ['anglicanismo', '👑', 'Anglicanismo (1534)', 'O rei <b>Henrique VIII</b> rompeu com o papa, que não aceitou anular seu casamento, e se tornou chefe da Igreja da Inglaterra.'],
                ['contrarreforma', '⛪', 'Contrarreforma', 'A reação católica: o <b>Concílio de Trento</b> (1545–1563) reafirmou os dogmas, a <b>Inquisição</b> foi reforçada, criou-se o Índice de livros proibidos e a <b>Companhia de Jesus</b> (jesuítas) passou a catequizar no mundo todo, inclusive no Brasil.']]},
            'blocos': [
                ['Por que começou na Itália', [
                    'As cidades italianas, como <b>Florença</b> e <b>Veneza</b>, enriqueceram com o comércio no Mediterrâneo. Tinham uma burguesia rica, ruínas romanas por toda parte e sábios bizantinos que chegaram com textos gregos. Esse ambiente favoreceu o <b>Renascimento</b>.']],
                ['A Reforma Protestante', [
                    'A Igreja era criticada pela venda de indulgências, pela riqueza do clero e pela corrupção. Em 1517, as teses de <b>Lutero</b> se espalharam graças à <b>imprensa</b>. Ele traduziu a Bíblia para o alemão e ganhou o apoio de príncipes alemães, interessados também nas terras da Igreja.',
                    'Surgiram várias igrejas protestantes: luterana, calvinista e anglicana. A Europa cristã se dividiu, e houve guerras religiosas por mais de um século.']],
                ['A resposta católica', [
                    'Com a <b>Contrarreforma</b>, a Igreja Católica se reorganizou. Os <b>jesuítas</b>, fundados por Inácio de Loyola, chegaram ao Brasil em 1549, com o Governo-Geral, e foram fundamentais na catequese dos indígenas.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: da imprensa à Reforma', 'passos': [
                [2600, 'A prensa de Gutenberg barateia os livros.', '🖨️', 'imprensa'],
                [2600, 'Lutero critica a venda de indulgências em 95 teses.', '📜', '1517'],
                [2800, 'As ideias se espalham rápido, e a Bíblia é traduzida para o alemão.', '📖', 'Bíblia'],
                [2800, 'Nascem as igrejas protestantes, e a Europa cristã se divide.', '⛪', 'Reforma']],
                'fecho': 'fim da unidade cristã'},
            'enem': [
                '<b>Antropocentrismo</b> não é ateísmo: os renascentistas continuavam religiosos.',
                'A <b>imprensa</b> foi decisiva para espalhar a Reforma.',
                'A <b>ética calvinista</b> é relacionada ao espírito do capitalismo (tese do sociólogo Max Weber).',
                'Os <b>jesuítas</b> no Brasil fazem parte da Contrarreforma.'],
            'perguntas': [
                ['Uma das principais críticas de Martinho Lutero à Igreja Católica era:', ['a venda de indulgências', 'a tradução da Bíblia para as línguas locais', 'a falta de riqueza do clero'], 0, 'Lutero condenava a venda do perdão dos pecados e defendia a salvação pela fé.'],
                ['O antropocentrismo renascentista significava:', ['colocar o ser humano no centro das preocupações, sem abandonar a religião', 'negar a existência de Deus', 'voltar ao modo de pensar medieval'], 0, 'Os renascentistas valorizavam o ser humano e a razão, mas a maioria continuava cristã.']],
        },
        {
            'id': 'grandes-navegacoes', 'icone': '🧭',
            'titulo': 'Grandes Navegações',
            'abre': 'No século XV, Portugal e Espanha se lançaram no Atlântico em busca de especiarias e ouro, e o mundo nunca mais foi o mesmo. Arraste para avançar no tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'A expansão marítima', 'itens': [
                ['1415', 'Conquista de Ceuta', '🏰', 'Portugal toma Ceuta, no norte da África. É o começo da expansão portuguesa, que vai descendo a costa africana.'],
                ['1453', 'Queda de Constantinopla', '🕌', 'Os turcos otomanos tomam Constantinopla. As especiarias do Oriente, que chegavam pelo Mediterrâneo, ficam mais caras: vale a pena procurar outro caminho.'],
                ['1488', 'Cabo da Boa Esperança', '🌊', '<b>Bartolomeu Dias</b> contorna o sul da África e mostra que é possível chegar ao oceano Índico pelo Atlântico.'],
                ['1492', 'Colombo chega à América', '⛵', 'Navegando pela Espanha para chegar às Índias pelo oeste, <b>Cristóvão Colombo</b> chega às Antilhas, sem saber que era um novo continente.'],
                ['1494', 'Tratado de Tordesilhas', '📜', 'Portugal e Espanha dividem as terras "descobertas e por descobrir" por uma linha imaginária a 370 léguas de Cabo Verde.'],
                ['1498', 'Vasco da Gama na Índia', '🌶️', '<b>Vasco da Gama</b> chega a Calicute. Portugal passa a comprar especiarias direto na fonte e lucra muito.'],
                ['1500', 'Cabral no Brasil', '🇧🇷', 'A frota de <b>Pedro Álvares Cabral</b>, a caminho da Índia, chega ao litoral do atual Brasil, terra já habitada por milhões de indígenas.'],
                ['1522', 'Volta ao mundo', '🌍', 'A expedição iniciada por <b>Fernão de Magalhães</b> (morto no caminho) completa a primeira viagem ao redor da Terra, comandada por Elcano.']]},
            'blocos': [
                ['Por que Portugal saiu na frente', [
                    'Portugal tinha um Estado <b>centralizado</b> desde a Revolução de Avis (1383–1385), uma burguesia mercantil interessada no comércio, boa posição geográfica voltada para o Atlântico e experiência com a pesca. A Coroa investiu em conhecimento náutico, e o infante <b>D. Henrique</b> reuniu navegadores e cartógrafos.',
                    'A <b>caravela</b>, a <b>bússola</b> e o <b>astrolábio</b> permitiram navegar longe da costa. Muitas dessas técnicas vieram de árabes e chineses.']],
                ['O que eles buscavam', [
                    'Os navegadores queriam <b>especiarias</b> (pimenta, cravo, canela, valiosas para conservar e temperar alimentos), <b>metais preciosos</b> e novas terras. Havia também a vontade de espalhar o cristianismo. A Espanha entrou na disputa depois de expulsar os muçulmanos da Península Ibérica, em 1492.']],
                ['O mundo ficou conectado', [
                    'O centro da economia europeia passou do Mediterrâneo para o <b>Atlântico</b>. Começou a colonização da América e o <b>tráfico de africanos escravizados</b>. Plantas, animais e doenças passaram de um continente a outro: milho, batata e cacau foram para a Europa; cavalos, cana e a varíola vieram para a América.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: por que procurar um novo caminho para as Índias', 'passos': [
                [2600, 'As especiarias do Oriente valem muito na Europa.', '🌶️', 'especiarias'],
                [2600, 'Os turcos controlam o caminho pelo Mediterrâneo, e os preços sobem.', '🕌', '1453'],
                [2800, 'Portugal contorna a África com caravelas.', '⛵', 'caravelas'],
                [2800, 'Em 1498, Vasco da Gama chega à Índia pelo mar.', '🧭', 'Índia']],
                'fecho': 'o Atlântico vira o centro do comércio'},
            'enem': [
                'Pioneirismo português: <b>Estado centralizado</b>, burguesia mercantil, posição geográfica e técnica náutica.',
                'Fale em <b>chegada</b> ou <b>conquista</b>: o Brasil e a América já eram habitados.',
                '<b>Tordesilhas</b> (1494) dividiu o mundo entre Portugal e Espanha.',
                'Consequências: eixo econômico no Atlântico, colonização, tráfico de escravizados e trocas de plantas, animais e doenças.'],
            'perguntas': [
                ['Um fator que explica o pioneirismo português nas navegações é:', ['a centralização política precoce do reino', 'o domínio português sobre Constantinopla', 'a falta de interesse em comércio'], 0, 'Desde a Revolução de Avis, a Coroa e a burguesia mercantil atuaram juntas.'],
                ['O Tratado de Tordesilhas (1494):', ['unificou Portugal e Espanha', 'dividiu entre Portugal e Espanha as terras descobertas e por descobrir', 'proibiu o tráfico de escravizados'], 1, 'A linha imaginária ficava a 370 léguas de Cabo Verde.']],
        },
        {
            'id': 'absolutismo-iluminismo',
            'titulo': 'Absolutismo e Iluminismo',
            'abre': 'No século XVII, reis como Luís XIV concentravam todo o poder. No século XVIII, pensadores iluministas usaram a razão para atacar esse poder e propor direitos, divisão de poderes e liberdade. Toque em cada pensador e descubra o que ele defendia.',
            'cena': {'tipo': 'partes', 'titulo': 'Quem defendeu o quê', 'itens': [
                ['luis', '☀️', 'Luís XIV', 'O "Rei Sol" da França é o símbolo do <b>absolutismo</b>. A frase "<b>O Estado sou eu</b>" é atribuída a ele.'],
                ['bossuet', '✝️', 'Bossuet', 'Defendia o <b>direito divino dos reis</b>: o poder do rei viria de Deus, e desobedecer ao rei seria desobedecer a Deus.'],
                ['hobbes', '🐉', 'Hobbes', 'No livro <b>Leviatã</b>, disse que, sem um governo forte, os homens viveriam em guerra ("o homem é o lobo do homem"). Por isso aceitariam um poder absoluto em troca de segurança. Defendia o absolutismo pela <b>razão</b>, não pela religião.'],
                ['maquiavel', '🦊', 'Maquiavel', 'Em <b>O Príncipe</b>, separou a política da moral religiosa: o governante deveria fazer o necessário para manter o poder.'],
                ['mercantilismo', '🪙', 'Mercantilismo', 'A política econômica dos reis absolutistas: acumular metais (<b>metalismo</b>), exportar mais do que importar (<b>balança comercial favorável</b>) e explorar colônias.'],
                ['locke', '📗', 'Locke', 'Defendia os <b>direitos naturais</b>: vida, liberdade e <b>propriedade</b>. Se o governo não os respeitasse, o povo poderia se rebelar. É um dos pais do liberalismo político.'],
                ['montesquieu', '⚖️', 'Montesquieu', 'Propôs a <b>divisão em três poderes</b> (Executivo, Legislativo e Judiciário), para que um controlasse o outro e ninguém concentrasse todo o poder.'],
                ['rousseau', '🤲', 'Rousseau', 'No <b>Contrato Social</b>, defendeu que o poder vem do povo (<b>soberania popular</b>) e que as leis deveriam expressar a vontade geral.'],
                ['voltaire', '🖋️', 'Voltaire', 'Defendia a <b>liberdade de expressão</b> e de religião e criticava a intolerância e os privilégios da Igreja.'],
                ['smith', '🏭', 'Adam Smith', 'Pai do <b>liberalismo econômico</b>: o mercado se regularia sozinho (a "<b>mão invisível</b>"), sem interferência do Estado. Era contra o mercantilismo.'],
                ['despotismo', '👑', 'Despotismo esclarecido', 'Reis que adotaram algumas ideias iluministas sem abrir mão do poder. Em Portugal, o <b>Marquês de Pombal</b> expulsou os jesuítas e reorganizou a administração, inclusive no Brasil.']]},
            'blocos': [
                ['O rei acima de tudo', [
                    'O <b>absolutismo</b> concentrou o poder nas mãos do rei, que controlava o exército, os impostos e a justiça. Ele era justificado pela religião (Bossuet) ou pela razão (Hobbes). A economia seguia o <b>mercantilismo</b>, e as colônias, como o Brasil, existiam para enriquecer a metrópole.']],
                ['As luzes da razão', [
                    'No século XVIII, o <b>Iluminismo</b> defendeu que a <b>razão</b> deveria guiar a política, a ciência e a sociedade. Os iluministas criticavam o absolutismo, os privilégios da nobreza e do clero e a intolerância religiosa. A <b>Enciclopédia</b>, organizada por Diderot e D\'Alembert, reuniu e divulgou esse conhecimento.']],
                ['Ideias que viraram revoluções', [
                    'As ideias iluministas inspiraram a <b>Independência dos EUA</b> (1776), a <b>Revolução Francesa</b> (1789) e movimentos no Brasil, como a <b>Inconfidência Mineira</b> (1789) e a Conjuração Baiana (1798). A divisão de poderes de Montesquieu está na Constituição brasileira até hoje.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: da razão às revoluções', 'passos': [
                [2600, 'Os iluministas defendem a razão contra a tradição.', '💡', 'razão'],
                [2600, 'Criticam o absolutismo e os privilégios.', '👑', 'crítica'],
                [2800, 'Propõem direitos naturais, soberania popular e três poderes.', '⚖️', 'direitos'],
                [2800, 'As ideias inspiram revoluções nos EUA, na França e no Brasil.', '🔥', 'revoluções']],
                'fecho': 'o fim do Antigo Regime'},
            'enem': [
                'Não confunda: <b>Hobbes</b> defendia o absolutismo pela razão; <b>Bossuet</b>, pelo direito divino.',
                '<b>Montesquieu</b> = três poderes. <b>Rousseau</b> = soberania popular. <b>Locke</b> = direitos naturais e propriedade.',
                '<b>Mercantilismo</b> (Estado intervindo) é o oposto do <b>liberalismo econômico</b> de Adam Smith.',
                'O ENEM traz trechos curtos desses autores e pede para identificar a ideia central.'],
            'perguntas': [
                ['A proposta de dividir o poder em Executivo, Legislativo e Judiciário é associada a:', ['Montesquieu', 'Luís XIV', 'Bossuet'], 0, 'Montesquieu defendia que os poderes se controlassem mutuamente, para evitar abusos.'],
                ['Uma característica do mercantilismo era:', ['a busca de uma balança comercial favorável e o acúmulo de metais', 'o fim de qualquer interferência do Estado na economia', 'a proibição das colônias'], 0, 'Os Estados absolutistas buscavam exportar mais do que importar e acumular ouro e prata.']],
        },
        {
            'id': 'revolucao-francesa',
            'titulo': 'Revolução Francesa',
            'abre': 'Em 1789, a França tinha um rei absoluto, uma nobreza com privilégios e um povo pagando a conta. Em dez anos, o país derrubou a monarquia, executou o rei e espalhou as palavras liberdade, igualdade e fraternidade. Arraste a linha do tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'A França em revolução', 'itens': [
                ['maio 1789', 'Estados Gerais', '🏛️', 'Com o Estado falido, o rei Luís XVI convoca os <b>Estados Gerais</b>. O Terceiro Estado exige voto por cabeça, e não por ordem, e forma a <b>Assembleia Nacional</b>.'],
                ['14/07/1789', 'Queda da Bastilha', '🏰', 'A população de Paris toma a <b>Bastilha</b>, prisão que simbolizava o absolutismo. É a data nacional da França.'],
                ['ago. 1789', 'Declaração dos Direitos', '📜', 'A <b>Declaração dos Direitos do Homem e do Cidadão</b> afirma que os homens nascem livres e iguais em direitos. Os privilégios feudais são abolidos.'],
                ['1791', 'Monarquia constitucional', '👑', 'A primeira Constituição limita o rei e cria o <b>voto censitário</b>. Olympe de Gouges escreve a <b>Declaração dos Direitos da Mulher e da Cidadã</b>.'],
                ['1792', 'República', '🇫🇷', 'A monarquia é abolida, e a <b>Convenção</b> proclama a República. Em 1793, Luís XVI é guilhotinado.'],
                ['1793–1794', 'O Terror', '🔪', 'Os <b>jacobinos</b>, liderados por Robespierre, governam com mão de ferro: milhares são executados como "inimigos da revolução". Também tabelam preços e ampliam direitos.'],
                ['1795', 'Diretório', '🧭', 'Depois da queda de Robespierre, a alta burguesia (<b>girondinos</b>) volta ao poder e cria o Diretório, um governo instável.'],
                ['1799', '18 Brumário', '🎖️', 'O general <b>Napoleão Bonaparte</b> dá um golpe e assume o poder. Termina a revolução e começa a Era Napoleônica.']]},
            'blocos': [
                ['Uma sociedade de privilégios', [
                    'A França era dividida em três <b>estados</b>: o <b>clero</b> (Primeiro), a <b>nobreza</b> (Segundo) e o <b>Terceiro Estado</b>, que reunia a burguesia, os trabalhadores urbanos (sans-culottes) e os camponeses, cerca de 97% da população. Só o Terceiro Estado pagava a maior parte dos impostos.',
                    'Com dívidas de guerra, os gastos da Corte e colheitas ruins, o pão ficou caro, e a revolta explodiu.']],
                ['Girondinos e jacobinos', [
                    'Na Convenção, os <b>girondinos</b> representavam a alta burguesia e queriam uma revolução moderada. Os <b>jacobinos</b> se apoiavam na pequena burguesia e nos sans-culottes e queriam mudanças mais radicais. Daí vêm as expressões <b>esquerda</b> e <b>direita</b>, pelo lugar onde cada grupo se sentava.']],
                ['O que a revolução deixou', [
                    'O fim dos privilégios de nascimento, a ideia de <b>igualdade perante a lei</b>, os direitos humanos e o lema "<b>Liberdade, Igualdade, Fraternidade</b>". A revolução também mostrou seus limites: as mulheres não ganharam direitos políticos, e Olympe de Gouges foi guilhotinada em 1793.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: da crise ao golpe de Napoleão', 'passos': [
                [2600, 'Estado falido e pão caro: a crise atinge o Terceiro Estado.', '🥖', 'crise'],
                [2600, 'Os Estados Gerais viram Assembleia Nacional, e o povo toma a Bastilha.', '🏰', '1789'],
                [2800, 'A monarquia cai e a República é proclamada.', '🇫🇷', '1792'],
                [2800, 'Depois do Terror e do Diretório, Napoleão assume.', '🎖️', '1799']],
                'fecho': 'fim do Antigo Regime na França'},
            'enem': [
                'O <b>Terceiro Estado</b> não era homogêneo: burgueses ricos, trabalhadores urbanos e camponeses tinham interesses diferentes.',
                '<b>Girondinos</b> (moderados, alta burguesia) × <b>jacobinos</b> (radicais, apoio popular). Origem de "esquerda" e "direita".',
                '<b>Olympe de Gouges</b> aparece em questões sobre os limites da revolução para as mulheres.',
                'A Declaração de 1789 é base dos <b>direitos humanos</b> e aparece comparada à Declaração Universal de 1948.'],
            'perguntas': [
                ['Na França pré-revolucionária, o Terceiro Estado reunia:', ['a burguesia, os trabalhadores urbanos e os camponeses', 'o clero e a nobreza', 'apenas o rei e sua família'], 0, 'O Terceiro Estado era a imensa maioria da população e carregava o peso dos impostos.'],
                ['A Declaração dos Direitos do Homem e do Cidadão (1789) afirmava:', ['que os homens nascem livres e iguais em direitos', 'que o rei tinha poder vindo de Deus', 'que só a nobreza podia ter propriedades'], 0, 'O texto defendia a igualdade perante a lei, a liberdade e o fim dos privilégios.']],
        },
        {
            'id': 'revolucao-industrial',
            'titulo': 'Revolução Industrial',
            'abre': 'A partir de 1760, na Inglaterra, as máquinas começaram a substituir o trabalho manual. Em poucas décadas surgiram as fábricas, as cidades operárias e um novo jeito de viver e trabalhar. Toque em cada peça para entender como tudo começou e como os trabalhadores reagiram.',
            'cena': {'tipo': 'partes', 'titulo': 'Das oficinas às fábricas', 'itens': [
                ['pioneira', '🇬🇧', 'Por que a Inglaterra', 'Tinha <b>capital</b> acumulado com o comércio e as colônias, muito <b>carvão e ferro</b>, um governo que favorecia a burguesia (monarquia parlamentar, desde 1688) e muita mão de obra vinda do campo.'],
                ['cercamentos', '🚧', 'Cercamentos', 'As terras comunais foram <b>cercadas</b> para criar ovelhas (lã para a indústria têxtil). Os camponeses expulsos foram para as cidades e viraram operários.'],
                ['producao', '🧶', 'Artesanato → manufatura → maquinofatura', 'No <b>artesanato</b>, o artesão fazia tudo, com ferramentas próprias. Na <b>manufatura</b>, o trabalho foi dividido entre vários trabalhadores. Na <b>maquinofatura</b>, as máquinas da fábrica ditam o ritmo, e o operário só vende sua força de trabalho.'],
                ['vapor', '🚂', 'Máquina a vapor', 'Aperfeiçoada por <b>James Watt</b>, movia teares, bombas de mineração, locomotivas e navios. Foi o motor da Primeira Revolução Industrial.'],
                ['trabalho', '⏰', 'Condições de trabalho', 'Jornadas de <b>14 a 16 horas</b>, salários baixos, ambientes perigosos e trabalho de <b>crianças</b> e mulheres, que recebiam menos.'],
                ['ludismo', '🔨', 'Ludismo', 'Operários que <b>quebravam máquinas</b>, vistas como culpadas pelo desemprego e pela exploração.'],
                ['cartismo', '📝', 'Cartismo', 'Movimento que reuniu assinaturas na "Carta do Povo" pedindo <b>direitos políticos</b>, como o voto para todos os homens.'],
                ['sindicatos', '✊', 'Sindicatos', 'As <b>trade unions</b> organizaram greves por salários e jornadas menores. Aos poucos vieram as primeiras leis trabalhistas.'],
                ['segunda', '💡', 'Segunda Revolução Industrial', 'A partir de 1850–1870: <b>eletricidade</b>, <b>petróleo</b>, aço e química, em países como EUA e Alemanha. Daí vêm a linha de montagem e a produção em massa.'],
                ['ambiente', '🌫️', 'Impacto ambiental', 'Fumaça do carvão, rios poluídos e cidades sujas. A queima de combustíveis fósseis começou a aumentar o CO₂ na atmosfera.']]},
            'blocos': [
                ['Do campo para a fábrica', [
                    'Os <b>cercamentos</b> expulsaram camponeses, que foram para as cidades em busca de trabalho. Ali encontraram as <b>fábricas</b>, onde as máquinas a vapor ditavam o ritmo. As cidades cresceram depressa, com cortiços, falta de saneamento e doenças.']],
                ['Uma nova relação de trabalho', [
                    'Na fábrica, o trabalhador não era dono das ferramentas nem do produto: vendia sua força de trabalho por um <b>salário</b>. O relógio e o apito passaram a controlar o dia. Surgiram duas classes centrais: a <b>burguesia industrial</b> e o <b>proletariado</b>.']],
                ['Os trabalhadores reagem', [
                    'Primeiro vieram o <b>ludismo</b> e as greves. Depois, o <b>cartismo</b>, os sindicatos e novas ideias: o <b>socialismo</b> de Marx e Engels (o Manifesto Comunista é de 1848) e o anarquismo criticavam a exploração. Muito do que hoje chamamos de direitos trabalhistas nasceu dessas lutas.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: dos cercamentos ao movimento operário', 'passos': [
                [2600, 'Os cercamentos expulsam os camponeses das terras comunais.', '🚧', 'cercamentos'],
                [2600, 'Eles migram para as cidades em busca de trabalho.', '🏙️', 'êxodo rural'],
                [2800, 'Nas fábricas, enfrentam jornadas longas e salários baixos.', '🏭', 'fábricas'],
                [2800, 'Organizam-se em sindicatos e movimentos operários.', '✊', 'movimento operário']],
                'fecho': 'nasce o proletariado'},
            'enem': [
                'Os <b>cercamentos</b> são a origem da mão de obra das fábricas: o ENEM liga campo e cidade.',
                '<b>Ludismo</b> (quebrar máquinas) × <b>cartismo</b> (direitos políticos). Não confunda.',
                'Diferencie <b>artesanato</b>, <b>manufatura</b> e <b>maquinofatura</b> pelo grau de controle do trabalhador.',
                'Questões atuais ligam a Revolução Industrial ao <b>aquecimento global</b> e à automação de hoje.'],
            'perguntas': [
                ['Os cercamentos, na Inglaterra, contribuíram para a Revolução Industrial porque:', ['expulsaram camponeses, que se tornaram mão de obra nas cidades', 'aumentaram o número de pequenos agricultores', 'proibiram a criação de ovelhas'], 0, 'Sem terras, os camponeses migraram para as cidades e foram trabalhar nas fábricas.'],
                ['O ludismo foi um movimento de trabalhadores que:', ['quebravam máquinas, vistas como causa do desemprego e da exploração', 'pediam o voto para todos os homens por meio de uma carta', 'defendiam a volta do feudalismo'], 0, 'Os ludistas atacavam as máquinas. O movimento que pedia direitos políticos era o cartismo.']],
        },
    ],
    'teste': [
        ['A invenção da imprensa de tipos móveis, por Gutenberg, contribuiu para:', ['a rápida difusão das ideias renascentistas e da Reforma', 'o fim da leitura na Europa', 'o fortalecimento do monopólio da Igreja sobre os livros'], 0, 'Livros mais baratos permitiram que as ideias de humanistas e reformadores circulassem muito mais rápido.'],
        ['Portugal foi pioneiro nas Grandes Navegações principalmente porque:', ['tinha um Estado centralizado, burguesia mercantil e posição voltada para o Atlântico', 'controlava o comércio do Mediterrâneo', 'tinha colônias na América desde o século XIV'], 0, 'A Revolução de Avis aproximou a Coroa da burguesia mercantil.'],
        ['O Concílio de Trento (1545–1563) fez parte:', ['da Contrarreforma católica', 'da Reforma luterana', 'da Revolução Francesa'], 0, 'Em Trento, a Igreja Católica reafirmou seus dogmas e reorganizou sua estrutura.'],
        ['O pensador que defendia o absolutismo como forma de evitar a "guerra de todos contra todos" foi:', ['Thomas Hobbes', 'Jean-Jacques Rousseau', 'Voltaire'], 0, 'Em Leviatã, Hobbes argumentou que os homens aceitariam um poder absoluto em troca de segurança.'],
        ['A ideia de que o poder vem do povo e de que as leis devem expressar a vontade geral é de:', ['Rousseau', 'Bossuet', 'Luís XIV'], 0, 'Rousseau, no Contrato Social, defendeu a soberania popular.'],
        ['O liberalismo econômico de Adam Smith defendia:', ['a livre concorrência, com pouca interferência do Estado na economia', 'o controle total da economia pelo rei', 'a manutenção do mercantilismo'], 0, 'Para Smith, a "mão invisível" do mercado regularia a economia.'],
        ['A tomada da Bastilha, em 14 de julho de 1789, é um símbolo:', ['do início da Revolução Francesa', 'da coroação de Napoleão', 'da Revolução Industrial'], 0, 'A Bastilha representava o absolutismo, e sua queda virou o marco da revolução.'],
        ['No período do Terror (1793–1794), a França foi governada:', ['pelos jacobinos, liderados por Robespierre', 'pelo rei Luís XVI', 'pelos girondinos e pela nobreza'], 0, 'Os jacobinos executaram milhares de opositores, mas também tomaram medidas populares, como o tabelamento de preços.'],
        ['A Inglaterra foi pioneira na Revolução Industrial porque, entre outros fatores:', ['tinha capital acumulado, carvão, ferro e mão de obra disponível', 'não tinha colônias nem comércio exterior', 'era governada por um rei absolutista contrário à burguesia'], 0, 'Capital do comércio, recursos minerais e trabalhadores vindos do campo foram decisivos.'],
        ['Uma consequência das Grandes Navegações foi:', ['o deslocamento do centro do comércio europeu do Mediterrâneo para o Atlântico', 'o fim do comércio de especiarias', 'o isolamento da América'], 0, 'Lisboa, Sevilha e depois Amsterdã e Londres ganharam importância.'],
    ],
}]

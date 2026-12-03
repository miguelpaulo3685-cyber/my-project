# Filosofia, Módulos 6 (Ética) e 7 (Filosofia contemporânea). Ver gerar-aulas.py.
MATERIA = 'Filosofia'
CHAVE = 'filosofia'
ICONE = '🦉'

MODULOS = [{
    'id': 'fil6', 'numero': 6, 'nome': 'Ética', 'sobre': 'Kant e o utilitarismo, Nietzsche e o existencialismo: como devemos agir?',
    'aulas': [
        {
            'id': 'etica-kant-utilitarismo', 'icone': '⚖️',
            'titulo': 'Dever ou consequências? Kant e o utilitarismo',
            'abre': 'Você mentiria para salvar uma vida? Para Kant, a ação certa é a que segue o dever; para os utilitaristas, é a que traz mais felicidade para mais gente. Toque em cada ideia.',
            'cena': {'tipo': 'partes', 'titulo': 'Duas éticas', 'itens': [
                ['kant-dever', '📏', 'Kant: ética do dever', 'Uma ação é moral quando é feita <b>por dever</b>, por respeito à lei moral, e não por interesse ou medo do castigo. O que importa é a <b>intenção</b>.'],
                ['imperativo', '🌍', 'Imperativo categórico', '"Age apenas segundo uma regra que possas querer que se torne <b>lei universal</b>." Se todo mundo mentisse, ninguém confiaria em ninguém: logo, mentir é errado.'],
                ['pessoa-fim', '🧍', 'Pessoa como fim', 'Outra formulação: trate as pessoas sempre como <b>fins</b> em si mesmas, nunca apenas como meios. Por isso a dignidade humana não tem preço.'],
                ['autonomia', '🔓', 'Autonomia', 'A moral vem da própria razão, que dá a lei a si mesma. Agir por medo ou por recompensa é <b>heteronomia</b>.'],
                ['bentham', '😊', 'Utilitarismo: Bentham', 'A ação certa é a que produz a <b>maior felicidade para o maior número</b> de pessoas. O que importa são as <b>consequências</b>.'],
                ['mill', '📚', 'Stuart Mill', 'Aperfeiçoou o utilitarismo: há prazeres superiores (intelectuais, morais) e inferiores. "Melhor ser um Sócrates insatisfeito do que um tolo satisfeito."'],
                ['dilema', '🚃', 'O dilema do bonde', 'Um bonde vai atropelar cinco pessoas; você pode desviá-lo e matar uma. O utilitarista tende a desviar; o kantiano hesita em usar uma pessoa como meio.']]},
            'blocos': [
                ['Ética deontológica: o dever', [
                    'Para <b>Kant</b>, a moral não pode depender das consequências, que nem sempre controlamos. O certo é agir <b>por dever</b>, segundo uma regra que todos poderiam seguir: o <b>imperativo categórico</b>. Daí vem a ideia de que toda pessoa tem <b>dignidade</b> e nunca pode ser usada só como instrumento.']],
                ['Ética consequencialista: o resultado', [
                    'Para os <b>utilitaristas</b> (Jeremy Bentham e John Stuart Mill), uma ação é boa se aumenta a felicidade geral e diminui o sofrimento. É uma ética prática, usada em políticas públicas, mas criticada por poder justificar o sacrifício de minorias em nome da maioria.']],
                ['Na prática', [
                    'Muitas questões do ENEM trazem dilemas: mentir para proteger alguém, testes com animais, uso de recursos de saúde. Identifique se o argumento olha para o <b>dever e a intenção</b> (Kant) ou para as <b>consequências</b> (utilitarismo).']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: o dilema do bonde', 'passos': [
                [2600, 'Um bonde desgovernado vai atingir cinco pessoas.', '🚃', '5 pessoas'],
                [2600, 'Você pode puxar uma alavanca e desviar para outro trilho, onde há uma pessoa.', '🔀', 'alavanca'],
                [2800, 'Utilitarista: salvar cinco e perder uma é o menor mal.', '😊', 'consequência'],
                [2800, 'Kantiano: usar alguém como meio fere a dignidade.', '📏', 'dever']],
                'fecho': 'dever × consequências'},
            'enem': [
                'Kant = <b>dever</b>, intenção, <b>imperativo categórico</b>, pessoa como fim.',
                'Utilitarismo = <b>maior felicidade para o maior número</b>, consequências.',
                '<b>Autonomia</b> (lei da própria razão) × heteronomia (lei de fora).',
                'Saiba aplicar as duas éticas a <b>dilemas</b>.'],
            'perguntas': [
                ['Para Kant, uma ação é moralmente correta quando:', ['é feita por dever, segundo uma regra que poderia valer para todos', 'produz a maior felicidade para o maior número', 'traz vantagem pessoal'], 0, 'É a ética do dever e do imperativo categórico.'],
                ['O utilitarismo de Bentham e Mill avalia as ações:', ['pelas consequências, buscando a maior felicidade para o maior número', 'apenas pela intenção de quem age', 'pela tradição religiosa'], 0, 'É uma ética consequencialista.']],
        },
        {
            'id': 'nietzsche', 'icone': '⚡',
            'titulo': 'Nietzsche: a crítica dos valores',
            'abre': '"Deus está morto." Com frases provocadoras, Friedrich Nietzsche questionou a moral tradicional e propôs criar novos valores. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Com "Deus está morto", Nietzsche quis dizer que a crença em valores absolutos perdeu força na cultura moderna.', True, 'Verdade. Não é um anúncio teológico, mas um diagnóstico: os fundamentos tradicionais da moral desabaram.'],
                ['Nietzsche dizia que a moral cristã é uma "moral de escravos".', True, 'Verdade. Para ele, ela valoriza a fraqueza, a humildade e a culpa e nega a vida e os instintos.'],
                ['Nietzsche foi o criador do nazismo.', False, 'Mito. Ele morreu em 1900 e criticou o antissemitismo e o nacionalismo alemão. Sua irmã distorceu seus textos, que depois foram usados pela propaganda nazista.'],
                ['O niilismo é a sensação de que nada tem valor nem sentido.', True, 'Verdade. Nietzsche via o niilismo como consequência da "morte de Deus" e queria superá-lo criando novos valores.'],
                ['A vontade de potência é, para Nietzsche, a força vital de afirmação e superação.', True, 'Verdade. Não é simplesmente desejo de dominar os outros, mas impulso de crescer e criar.'],
                ['O "além-do-homem" (super-homem) é um ser com poderes sobrenaturais.', False, 'Mito. É o ser humano que supera os valores antigos e cria os próprios, afirmando a vida.']]},
            'blocos': [
                ['O martelo da filosofia', [
                    'Friedrich <b>Nietzsche</b> (1844–1900) dizia filosofar "a marteladas": queria testar e derrubar os valores tradicionais. Em <b>Genealogia da Moral</b>, investiga como surgiram as ideias de bem e mal e conclui que elas não são eternas, mas históricas.']],
                ['Moral de senhores e de escravos', [
                    'Para Nietzsche, os fortes criavam valores afirmando a si mesmos (<b>moral dos senhores</b>). Os fracos, por ressentimento, inverteram isso: chamaram de "bom" a humildade e a obediência, e de "mau" a força e o orgulho (<b>moral de escravos</b>). Ele via a moral cristã como exemplo disso.']],
                ['Criar novos valores', [
                    'Com a "<b>morte de Deus</b>", surge o risco do <b>niilismo</b>. A saída seria o <b>além-do-homem</b>, que cria seus próprios valores e afirma a vida, até a ideia do <b>eterno retorno</b>: viver de modo que você quisesse repetir sua vida infinitas vezes.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: da morte de Deus ao além-do-homem', 'passos': [
                [2600, 'A modernidade abala as certezas religiosas: "Deus está morto".', '⛪', 'morte de Deus'],
                [2600, 'Os valores antigos perdem o fundamento.', '🏚️', 'crise'],
                [2800, 'Surge o niilismo: nada parece ter sentido.', '🌑', 'niilismo'],
                [2800, 'O além-do-homem cria novos valores e afirma a vida.', '⚡', 'criação']],
                'fecho': 'transvaloração dos valores'},
            'enem': [
                '"<b>Deus está morto</b>" = crise dos valores absolutos, não um anúncio teológico.',
                'Moral de <b>senhores</b> × moral de <b>escravos</b> (ressentimento).',
                '<b>Niilismo</b>, <b>vontade de potência</b> e <b>além-do-homem</b>.',
                'Nietzsche <b>não</b> foi nazista: seus textos foram distorcidos.'],
            'perguntas': [
                ['A frase "Deus está morto", de Nietzsche, expressa:', ['a perda de força dos valores absolutos na cultura moderna', 'uma prova científica contra a existência de Deus', 'a defesa da Igreja'], 0, 'É um diagnóstico cultural sobre o colapso dos fundamentos tradicionais da moral.'],
                ['O niilismo, segundo Nietzsche, é:', ['a sensação de que a vida e os valores perderam o sentido', 'a ética do dever', 'a crença na harmonia entre fé e razão'], 0, 'Ele queria superar o niilismo pela criação de novos valores.']],
        },
        {
            'id': 'existencialismo', 'icone': '🚪',
            'titulo': 'Existencialismo: Sartre e Beauvoir',
            'abre': '"Estamos condenados a ser livres." Para os existencialistas, não nascemos com uma essência pronta: nós nos fazemos pelas escolhas. Toque em cada ideia.',
            'cena': {'tipo': 'partes', 'titulo': 'Existir é escolher', 'itens': [
                ['existencia', '🚶', 'A existência precede a essência', 'Uma faca é feita para cortar: sua essência vem antes. O ser humano, não: primeiro existe, depois se define pelo que faz. "O homem não é nada além do que ele faz de si mesmo."'],
                ['liberdade', '🔓', 'Condenados a ser livres', 'Não escolhemos nascer, mas, uma vez no mundo, somos responsáveis por tudo o que fazemos. Até não escolher é uma escolha.'],
                ['responsabilidade', '🌍', 'Responsabilidade', 'Ao escolher, escolho uma imagem do ser humano para todos. Por isso a liberdade traz <b>angústia</b>.'],
                ['ma-fe', '🎭', 'Má-fé', 'Fingir que não somos livres ("não tive escolha", "nasci assim") para fugir da responsabilidade.'],
                ['beauvoir', '♀️', 'Simone de Beauvoir', '"<b>Ninguém nasce mulher: torna-se mulher.</b>" Em <b>O Segundo Sexo</b> (1949), mostra que o "ser mulher" é construído pela sociedade, que coloca a mulher como "o Outro" do homem.'],
                ['outro', '👀', 'O olhar do outro', 'Para Sartre, o olhar dos outros nos define e nos limita. Na peça <b>Entre Quatro Paredes</b>, um personagem diz: "<b>O inferno são os outros</b>."']]},
            'blocos': [
                ['Sem essência pronta', [
                    'Jean-Paul <b>Sartre</b> (1905–1980) resumiu o existencialismo: "<b>a existência precede a essência</b>". Não há uma natureza humana definida de antemão (nem por Deus, nem pela biologia): cada um se constrói pelas próprias escolhas.']],
                ['Liberdade e angústia', [
                    'Se somos livres, somos totalmente <b>responsáveis</b>. Isso gera <b>angústia</b>. Muitos fogem dela pela <b>má-fé</b>, culpando a sociedade, a família ou o "destino". Para Sartre, mesmo em situações difíceis, sempre há escolha sobre o que fazer com o que fizeram de nós.']],
                ['Beauvoir e o feminismo', [
                    'Simone de <b>Beauvoir</b> (1908–1986) aplicou essas ideias à condição feminina. Se não há essência, não existe um "destino" de mulher: os papéis femininos são <b>construções sociais</b>. Sua frase "ninguém nasce mulher: torna-se mulher" apareceu no ENEM e é base dos estudos de gênero.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: a faca e o ser humano', 'passos': [
                [2600, 'Um artesão pensa a faca antes de fazê-la: a essência vem antes.', '🔪', 'objeto'],
                [2600, 'O ser humano nasce sem um projeto pronto.', '👶', 'existência'],
                [2800, 'Pelas escolhas, vai se definindo.', '🛤️', 'escolhas'],
                [2800, 'A existência precede a essência.', '🚶', 'essência depois']],
                'fecho': 'o homem é o que faz de si'},
            'enem': [
                '"<b>A existência precede a essência</b>": não há natureza humana pronta.',
                '"<b>Condenados a ser livres</b>": liberdade traz responsabilidade e angústia.',
                '<b>Má-fé</b>: fingir que não se é livre.',
                'Beauvoir: "<b>Ninguém nasce mulher: torna-se mulher</b>" (gênero como construção social).'],
            'perguntas': [
                ['A frase de Sartre "a existência precede a essência" significa que:', ['o ser humano não tem uma natureza pronta e se define por suas escolhas', 'o ser humano nasce com um destino definido', 'a essência é dada por Deus antes do nascimento'], 0, 'Primeiro existimos; depois nos fazemos pelo que fazemos.'],
                ['A frase de Simone de Beauvoir "Ninguém nasce mulher: torna-se mulher" indica que:', ['os papéis femininos são construídos socialmente', 'as mulheres são definidas apenas pela biologia', 'homens e mulheres têm destinos naturais fixos'], 0, 'Para Beauvoir, a condição feminina é resultado de processos sociais e históricos.']],
        },
    ],
    'teste': [
        ['A ética de Kant é chamada de deontológica porque:', ['se baseia no dever', 'se baseia nas consequências', 'se baseia no prazer'], 0, 'Deontologia vem do grego deon, dever.'],
        ['O imperativo categórico de Kant manda agir:', ['segundo uma regra que se possa querer como lei universal', 'buscando a própria vantagem', 'conforme as ordens do governante'], 0, 'Se a regra não pode valer para todos, a ação não é moral.'],
        ['Para Kant, tratar uma pessoa "apenas como meio" é errado porque:', ['toda pessoa tem dignidade e é um fim em si mesma', 'isso diminui a felicidade geral', 'é proibido pela Igreja'], 0, 'A dignidade humana não tem preço.'],
        ['O princípio "a maior felicidade para o maior número" é do:', ['utilitarismo', 'existencialismo', 'estoicismo'], 0, 'Formulado por Bentham e desenvolvido por Stuart Mill.'],
        ['Uma crítica comum ao utilitarismo é que ele pode:', ['justificar o sacrifício de minorias em nome da felicidade da maioria', 'ignorar as consequências das ações', 'proibir qualquer prazer'], 0, 'Ao somar felicidades, os direitos individuais podem ser deixados de lado.'],
        ['Nietzsche chamou a moral cristã de "moral de escravos" porque, para ele, ela:', ['valoriza a humildade e a culpa e nasce do ressentimento dos fracos', 'foi criada por escravos romanos', 'defende a escravidão'], 0, 'Para Nietzsche, essa moral nega a vida e os instintos.'],
        ['O "além-do-homem", em Nietzsche, é:', ['aquele que supera os valores antigos e cria os próprios valores', 'um ser com poderes sobrenaturais', 'um líder político autoritário'], 0, 'É a figura que afirma a vida e supera o niilismo.'],
        ['Para Sartre, o ser humano está "condenado a ser livre" porque:', ['não pode escapar da responsabilidade por suas escolhas', 'vive numa prisão', 'não tem liberdade nenhuma'], 0, 'Mesmo não escolher é uma escolha.'],
        ['A má-fé, no existencialismo, é:', ['fingir que não se é livre para fugir da responsabilidade', 'mentir para os outros', 'acreditar em Deus'], 0, 'É atribuir as próprias escolhas ao destino ou às circunstâncias.'],
        ['A obra O Segundo Sexo, de Simone de Beauvoir, analisa:', ['a condição da mulher como construção social', 'a teoria da evolução', 'a economia capitalista'], 0, 'Beauvoir mostra como a sociedade coloca a mulher como "o Outro".'],
    ],
}, {
    'id': 'fil7', 'numero': 7, 'nome': 'Filosofia contemporânea', 'sobre': 'Indústria cultural, poder e vigilância, banalidade do mal e filosofia da ciência.',
    'aulas': [
        {
            'id': 'frankfurt', 'icone': '📺',
            'titulo': 'Escola de Frankfurt e a indústria cultural',
            'abre': 'Filmes, músicas e programas fabricados em série, como produtos numa linha de montagem. Para Adorno e Horkheimer, a cultura virou mercadoria. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['O conceito de indústria cultural foi criado por Adorno e Horkheimer.', True, 'Verdade. Está no livro Dialética do Esclarecimento (1947).'],
                ['Para eles, a indústria cultural produz cultura padronizada, como mercadoria, para o consumo em massa.', True, 'Verdade. Os produtos culturais seguem fórmulas repetidas para vender mais.'],
                ['Segundo a Escola de Frankfurt, a indústria cultural estimula sempre o pensamento crítico.', False, 'Mito. Para eles, ela tende a entreter e acomodar o público, diminuindo a capacidade crítica.'],
                ['Razão instrumental é o uso da razão apenas para calcular meios eficientes, sem discutir os fins.', True, 'Verdade. Ela serve à dominação da natureza e das pessoas.'],
                ['Walter Benjamin discutiu a perda da "aura" da obra de arte com a reprodução técnica (fotografia, cinema).', True, 'Verdade. Mas ele via também possibilidades políticas nessa reprodução.'],
                ['Os filósofos de Frankfurt não tinham nenhuma ligação com o marxismo.', False, 'Mito. A chamada Teoria Crítica partia de Marx, mas o atualizava para a sociedade de massas do século XX.']]},
            'blocos': [
                ['A Teoria Crítica', [
                    'A <b>Escola de Frankfurt</b> reuniu, a partir dos anos 1920, pensadores como <b>Theodor Adorno</b>, <b>Max Horkheimer</b>, <b>Herbert Marcuse</b> e <b>Walter Benjamin</b>. Partindo de Marx, queriam entender por que a sociedade de massas não se revoltava e como surgiram o nazismo e o consumismo.']],
                ['Indústria cultural', [
                    'Para Adorno e Horkheimer, o cinema, o rádio e a música comercial funcionam como uma <b>indústria</b>: produtos padronizados, feitos para o lucro, que oferecem diversão fácil e reforçam a ordem existente. O público vira <b>consumidor passivo</b>, e o tempo livre vira extensão do trabalho.']],
                ['Razão instrumental', [
                    'O Iluminismo prometia libertar pela razão, mas a razão virou <b>instrumento</b> de cálculo e dominação, a serviço da técnica e do mercado, e até de horrores como os campos de concentração. Essa é a "dialética do esclarecimento". As questões do ENEM aplicam esses conceitos a redes sociais, publicidade e algoritmos.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a cultura na linha de montagem', 'passos': [
                [2600, 'Uma fórmula de sucesso é descoberta.', '🎬', 'fórmula'],
                [2600, 'É repetida em série, como numa fábrica.', '🏭', 'padronização'],
                [2800, 'O público consome sem pensar muito.', '🍿', 'consumo'],
                [2800, 'A cultura vira mercadoria e a crítica diminui.', '💸', 'mercadoria']],
                'fecho': 'indústria cultural'},
            'enem': [
                '<b>Indústria cultural</b> (Adorno e Horkheimer): cultura padronizada como mercadoria.',
                '<b>Razão instrumental</b>: razão reduzida a cálculo de meios.',
                'Benjamin: a reprodução técnica e a perda da <b>aura</b>.',
                'O ENEM aplica esses conceitos a <b>mídia, publicidade e redes sociais</b>.'],
            'perguntas': [
                ['O conceito de indústria cultural, de Adorno e Horkheimer, critica:', ['a transformação da cultura em mercadoria padronizada para o consumo de massa', 'a falta de produção artística', 'a proibição do cinema'], 0, 'Os produtos culturais seguem a lógica da fábrica e do lucro.'],
                ['A razão instrumental, segundo a Escola de Frankfurt, é aquela que:', ['calcula meios eficientes sem refletir sobre os fins', 'busca a verdade pela maiêutica', 'nega qualquer tipo de cálculo'], 0, 'Ela se torna instrumento de dominação da natureza e das pessoas.']],
        },
        {
            'id': 'foucault', 'icone': '👁️',
            'titulo': 'Foucault: poder e vigilância',
            'abre': 'Escolas com sinal, filas, provas e câmeras. Para Michel Foucault, o poder não está só no governo: está espalhado em instituições que vigiam e disciplinam os corpos. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Como o poder funciona', 'itens': [
                ['microfisica', '🕸️', 'Microfísica do poder', 'O poder não é algo que alguém "tem", mas relações que atravessam toda a sociedade: na família, na escola, no hospital, no trabalho.'],
                ['disciplina', '📏', 'Sociedade disciplinar', 'Desde os séculos XVIII e XIX, instituições como escola, fábrica, quartel e prisão controlam o tempo, o espaço e os gestos para produzir <b>corpos dóceis</b> e úteis.'],
                ['panoptico', '🗼', 'Panóptico', 'Modelo de prisão de Bentham: uma torre central de onde o vigia pode ver todos sem ser visto. Os presos, sem saber se estão sendo observados, passam a se vigiar.'],
                ['vigiar-punir', '⛓️', 'Vigiar e Punir', 'Livro de 1975 que mostra a passagem dos suplícios públicos (castigos no corpo, em praça) para a prisão e a vigilância contínua.'],
                ['saber-poder', '📚', 'Saber e poder', 'O conhecimento (medicina, psiquiatria, pedagogia) define o que é "normal" e "anormal" e, com isso, exerce poder.'],
                ['biopoder', '🧬', 'Biopoder', 'O Estado moderno passa a administrar a <b>vida</b> da população: natalidade, saúde, higiene, estatísticas.'],
                ['hoje', '📱', 'Vigilância hoje', 'Câmeras, dados e algoritmos ampliam a vigilância. O ENEM relaciona o panóptico às redes sociais e ao monitoramento digital.']]},
            'blocos': [
                ['O poder está em toda parte', [
                    'Michel <b>Foucault</b> (1926–1984), filósofo francês, mudou a forma de pensar o poder. Em vez de só olhar o Estado e as leis, ele mostrou como o poder age nas <b>relações cotidianas</b> e nas instituições, produzindo comportamentos e até formas de pensar.']],
                ['Disciplina e panóptico', [
                    'Em <b>Vigiar e Punir</b>, Foucault mostra que a sociedade moderna troca o castigo espetacular pela <b>vigilância</b> constante. O <b>panóptico</b> é o símbolo disso: quem pode ser visto a qualquer momento passa a se controlar sozinho. Escolas, fábricas e hospitais adotaram horários, filas, exames e registros.']],
                ['Saber, norma e vida', [
                    'As ciências humanas e a medicina definem padrões de normalidade, e quem foge deles é corrigido, tratado ou excluído. Com o <b>biopoder</b>, o Estado administra a vida da população. Essas ideias ajudam a analisar prisões, manicômios e a vigilância digital de hoje.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o panóptico', 'passos': [
                [2600, 'Celas em círculo ao redor de uma torre central.', '🗼', 'torre'],
                [2600, 'O vigia vê todos, mas ninguém o vê.', '👁️', 'vigia'],
                [2800, 'Sem saber se está sendo observado, cada preso se comporta.', '😶', 'autocontrole'],
                [2800, 'A vigilância vira disciplina interna.', '📏', 'disciplina']],
                'fecho': 'vigiar para disciplinar'},
            'enem': [
                'Poder como <b>relação</b> espalhada (microfísica), não só no Estado.',
                '<b>Panóptico</b>: ver sem ser visto → autovigilância.',
                '<b>Sociedade disciplinar</b>: escola, fábrica, quartel, prisão.',
                'Questões ligam Foucault a <b>câmeras, dados e redes sociais</b>.'],
            'perguntas': [
                ['O panóptico, analisado por Foucault, é um modelo de:', ['vigilância em que o observado não sabe quando está sendo visto e passa a se autocontrolar', 'prisão com castigos públicos em praça', 'escola sem regras'], 0, 'A possibilidade de ser visto produz disciplina.'],
                ['Para Foucault, o poder:', ['está espalhado nas relações e instituições da sociedade', 'existe apenas no governo central', 'é uma coisa que só o rei possui'], 0, 'É a microfísica do poder.']],
        },
        {
            'id': 'arendt', 'icone': '🕯️',
            'titulo': 'Hannah Arendt: a banalidade do mal',
            'abre': 'Como pessoas comuns participaram do Holocausto? Ao acompanhar o julgamento de um oficial nazista, Hannah Arendt chegou a uma conclusão perturbadora. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Arendt acompanhou o julgamento de Adolf Eichmann, organizador da deportação de judeus, em Jerusalém (1961).', True, 'Verdade. O livro resultante é Eichmann em Jerusalém (1963).'],
                ['Para Arendt, Eichmann era um monstro sádico, muito diferente das pessoas comuns.', False, 'Mito. Ela se impressionou por ele parecer um burocrata comum, que dizia apenas "cumprir ordens".'],
                ['A "banalidade do mal" é o mal praticado por pessoas que não pensam sobre o que fazem.', True, 'Verdade. O perigo está na ausência de pensamento e de julgamento, não necessariamente na maldade profunda.'],
                ['Arendt estudou as origens do totalitarismo.', True, 'Verdade. Em As Origens do Totalitarismo (1951), analisou o nazismo e o stalinismo.'],
                ['Para Arendt, a política é o espaço em que as pessoas agem e discutem juntas, em liberdade.', True, 'Verdade. O totalitarismo destrói esse espaço comum.'],
                ['Obedecer a ordens isenta alguém de responsabilidade moral, segundo Arendt.', False, 'Mito. Para ela, cada um continua responsável: obedecer também é apoiar.']]},
            'blocos': [
                ['Uma pensadora do século XX', [
                    'Hannah <b>Arendt</b> (1906–1975), alemã de origem judaica, fugiu do nazismo e viveu nos EUA. Em <b>As Origens do Totalitarismo</b>, mostrou como regimes como o nazista e o stalinista usaram o terror, a propaganda e o isolamento das pessoas para dominar tudo.']],
                ['A banalidade do mal', [
                    'No julgamento de <b>Eichmann</b>, ela esperava ver um monstro e viu um funcionário que repetia clichês e dizia só cumprir ordens. Daí a ideia de <b>banalidade do mal</b>: grandes crimes podem ser cometidos por pessoas comuns que deixam de <b>pensar</b> e de julgar por si mesmas o que estão fazendo.']],
                ['Pensar como resistência', [
                    'Para Arendt, <b>pensar</b>, isto é, parar e examinar o que fazemos, é uma forma de evitar o mal. A política verdadeira é ação em conjunto, com liberdade e pluralidade. O ENEM usa suas ideias para discutir obediência, burocracia, discursos de ódio e responsabilidade.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: como o mal se torna banal', 'passos': [
                [2600, 'Um funcionário recebe uma ordem.', '📄', 'ordem'],
                [2600, 'Não pergunta o que ela significa: só executa.', '🙈', 'sem pensar'],
                [2800, 'Muitos fazem o mesmo, cada um uma pequena parte.', '⚙️', 'engrenagem'],
                [2800, 'O resultado é um crime enorme, feito por gente comum.', '🕯️', 'banalidade do mal']],
                'fecho': 'a ausência de pensamento'},
            'enem': [
                '<b>Banalidade do mal</b>: o mal cometido por quem deixa de pensar, não por monstros.',
                'Eichmann dizia "cumprir ordens", mas Arendt o considerou <b>responsável</b>.',
                'Totalitarismo destrói o <b>espaço público</b> e a pluralidade.',
                'Pensar e julgar por si é uma forma de <b>resistência</b>.'],
            'perguntas': [
                ['A expressão "banalidade do mal", de Hannah Arendt, refere-se:', ['ao mal praticado por pessoas comuns que deixam de pensar e julgar o que fazem', 'ao mal praticado apenas por monstros sádicos', 'a pequenos erros sem importância'], 0, 'Arendt percebeu que Eichmann parecia um burocrata comum, sem reflexão.'],
                ['Para Arendt, o argumento de "apenas cumprir ordens":', ['não elimina a responsabilidade de quem age', 'isenta totalmente o funcionário', 'é sempre justo numa guerra'], 0, 'Obedecer também é apoiar; cada um responde pelo que faz.']],
        },
        {
            'id': 'filosofia-ciencia', 'icone': '🔬',
            'titulo': 'Filosofia da ciência: Popper e Kuhn',
            'abre': 'O que torna uma teoria científica? Ela pode ser provada para sempre? Karl Popper e Thomas Kuhn deram respostas diferentes. Toque em cada ideia.',
            'cena': {'tipo': 'partes', 'titulo': 'O que é ciência', 'itens': [
                ['problema', '❓', 'O problema da indução', 'Ver mil cisnes brancos não prova que todos são brancos: basta um cisne negro para derrubar a regra. Como, então, a ciência pode ter certezas?'],
                ['popper', '🧪', 'Popper: falseabilidade', 'Uma teoria é científica se pode ser <b>refutada</b> (falseada) por um teste. "Vai chover ou não vai chover amanhã" não é científico, porque nunca pode estar errado.'],
                ['conjecturas', '🔁', 'Conjecturas e refutações', 'A ciência avança propondo hipóteses ousadas e tentando derrubá-las. Uma teoria que resiste aos testes é aceita provisoriamente, nunca de forma definitiva.'],
                ['pseudociencia', '🔮', 'Ciência × pseudociência', 'Astrologia e teorias que explicam qualquer resultado não podem ser refutadas: por isso, para Popper, não são ciência.'],
                ['kuhn', '📖', 'Kuhn: paradigmas', 'Para Thomas <b>Kuhn</b>, a ciência funciona dentro de <b>paradigmas</b>: um conjunto de teorias, métodos e exemplos aceitos pela comunidade científica.'],
                ['normal', '⚙️', 'Ciência normal', 'Na maior parte do tempo, os cientistas resolvem problemas dentro do paradigma, sem questioná-lo.'],
                ['revolucao', '💥', 'Revoluções científicas', 'Quando as anomalias se acumulam, há uma crise e um novo paradigma substitui o antigo, como a passagem do geocentrismo para o heliocentrismo.']]},
            'blocos': [
                ['A ciência não é dona da verdade definitiva', [
                    'Desde Hume, sabemos que a <b>indução</b> não garante certeza absoluta. A filosofia da ciência do século XX tentou responder: o que diferencia a ciência de outras formas de conhecimento, e como ela muda?']],
                ['Popper e a falseabilidade', [
                    'Karl <b>Popper</b> (1902–1994) disse que o critério da ciência é a <b>falseabilidade</b>: uma teoria precisa poder ser testada e, em tese, mostrada falsa. A ciência avança por <b>tentativa e erro</b>, e suas verdades são sempre provisórias. Isso não é fraqueza: é o que torna a ciência confiável e capaz de se corrigir.']],
                ['Kuhn e os paradigmas', [
                    'Thomas <b>Kuhn</b> (1922–1996), em <b>A Estrutura das Revoluções Científicas</b> (1962), mostrou que a ciência tem também uma dimensão <b>histórica e social</b>: a comunidade trabalha dentro de um <b>paradigma</b> até que uma <b>revolução científica</b> o substitua. Essas ideias ajudam a discutir negacionismo, vacinas e fake news: duvidar faz parte da ciência, mas com método e evidências.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: uma revolução científica', 'passos': [
                [2600, 'Paradigma: a Terra no centro do universo.', '🌍', 'geocentrismo'],
                [2600, 'Observações não se encaixam: surgem anomalias.', '🔭', 'anomalias'],
                [2800, 'Crise: o modelo antigo não explica mais.', '⚠️', 'crise'],
                [2800, 'Novo paradigma: o Sol no centro.', '☀️', 'heliocentrismo']],
                'fecho': 'mudança de paradigma'},
            'enem': [
                'Popper: ciência = <b>falseabilidade</b>; verdades <b>provisórias</b>.',
                'Kuhn: <b>paradigma</b>, ciência normal e <b>revoluções científicas</b>.',
                'Saiba diferenciar ciência de <b>pseudociência</b>.',
                'Questões ligam o tema a <b>negacionismo</b> e desinformação.'],
            'perguntas': [
                ['Para Karl Popper, uma teoria é científica quando:', ['pode ser testada e, em princípio, refutada', 'nunca pode estar errada', 'é aceita pela maioria das pessoas'], 0, 'A falseabilidade é o critério de demarcação da ciência.'],
                ['Para Thomas Kuhn, uma revolução científica acontece quando:', ['um novo paradigma substitui o antigo depois de uma crise', 'os cientistas resolvem problemas dentro do paradigma', 'a ciência deixa de existir'], 0, 'O acúmulo de anomalias leva à crise e à troca de paradigma.']],
        },
    ],
    'teste': [
        ['Para a Escola de Frankfurt, a indústria cultural tende a:', ['padronizar a cultura e transformar o público em consumidor passivo', 'estimular sempre o pensamento crítico', 'acabar com o entretenimento'], 0, 'A cultura vira mercadoria produzida em série.'],
        ['Os autores do conceito de indústria cultural são:', ['Adorno e Horkheimer', 'Platão e Aristóteles', 'Hobbes e Locke'], 0, 'O conceito aparece na Dialética do Esclarecimento (1947).'],
        ['Walter Benjamin discutiu, na época da reprodução técnica, a perda:', ['da "aura" da obra de arte', 'da cor nas pinturas', 'do valor do dinheiro'], 0, 'Fotografia e cinema tiram da obra sua presença única.'],
        ['Para Foucault, instituições como escola, fábrica e prisão produzem:', ['corpos dóceis e disciplinados', 'cidadãos totalmente livres', 'filósofos contemplativos'], 0, 'É a sociedade disciplinar.'],
        ['O biopoder, segundo Foucault, é:', ['a gestão da vida da população pelo Estado (saúde, natalidade, higiene)', 'o poder dos animais', 'o poder do rei de matar'], 0, 'O Estado moderno passa a administrar a vida.'],
        ['Hannah Arendt escreveu sobre a banalidade do mal a partir do julgamento de:', ['Adolf Eichmann', 'Sócrates', 'Galileu'], 0, 'O oficial nazista foi julgado em Jerusalém em 1961.'],
        ['Para Arendt, uma forma de evitar o mal é:', ['pensar e julgar por si mesmo o que se faz', 'obedecer sempre às ordens', 'evitar a vida política'], 0, 'A ausência de pensamento torna possível o mal banal.'],
        ['Segundo Popper, a astrologia não é ciência porque:', ['suas afirmações não podem ser refutadas por testes', 'fala sobre estrelas', 'é muito antiga'], 0, 'Teorias que explicam qualquer resultado não são falseáveis.'],
        ['Para Kuhn, a "ciência normal" é o período em que:', ['os cientistas resolvem problemas dentro de um paradigma aceito', 'a ciência é abolida', 'cada cientista segue um método diferente'], 0, 'O paradigma só é questionado em momentos de crise.'],
        ['A ideia de que as teorias científicas são sempre provisórias significa que:', ['a ciência pode ser corrigida diante de novas evidências', 'a ciência não tem nenhum valor', 'qualquer opinião vale o mesmo que uma teoria testada'], 0, 'Revisar teorias com método e evidência é a força da ciência.'],
    ],
}]

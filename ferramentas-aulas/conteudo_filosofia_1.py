# Filosofia, Módulos 1 (Origens), 2 (Platão e Aristóteles) e 3 (Filosofia medieval). Ver gerar-aulas.py.
MATERIA = 'Filosofia'
CHAVE = 'filosofia'
ICONE = '🦉'

MODULOS = [{
    'id': 'fil1', 'numero': 1, 'nome': 'As origens da filosofia', 'sobre': 'Do mito ao logos, os pré-socráticos, Sócrates e os sofistas.',
    'aulas': [
        {
            'id': 'mito-filosofia', 'icone': '⚡',
            'titulo': 'Do mito à filosofia',
            'abre': 'Por que chove? Por que existe o mundo? Antes da filosofia, os gregos respondiam com mitos. A filosofia nasceu quando começaram a buscar respostas pela razão. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['O mito explicava o mundo por meio de deuses e forças sobrenaturais.', True, 'Verdade. Para o mito, um raio podia ser a ira de Zeus, por exemplo.'],
                ['A filosofia nasceu na Grécia, por volta do século VI a.C.', True, 'Verdade. Os primeiros filósofos viviam em colônias gregas, como Mileto, na atual Turquia.'],
                ['Filosofia e mito são exatamente a mesma coisa.', False, 'Mito. A filosofia busca explicações racionais (o logos), que podem ser debatidas e criticadas; o mito se baseia na tradição e na autoridade.'],
                ['A palavra filosofia significa "amor à sabedoria".', True, 'Verdade. Vem do grego philo (amor, amizade) + sophia (sabedoria).'],
                ['Os mitos não têm nenhuma importância para entender uma cultura.', False, 'Mito. Os mitos organizam valores, explicam origens e dão sentido à vida de um povo.'],
                ['O comércio e a vida nas cidades gregas ajudaram no surgimento da filosofia.', True, 'Verdade. O contato com outros povos, a escrita, a moeda e o debate na pólis estimularam o pensamento crítico.']]},
            'blocos': [
                ['O que é o mito', [
                    'O <b>mito</b> é uma narrativa tradicional que explica a origem do mundo e dos costumes por meio de deuses e heróis. Na Grécia, os poemas de <b>Homero</b> (Ilíada e Odisseia) e de <b>Hesíodo</b> (Teogonia) transmitiam esses mitos. O mito não precisa ser provado: ele é aceito pela tradição.']],
                ['O nascimento do logos', [
                    'Por volta do século VI a.C., alguns pensadores começaram a procurar explicações a partir da <b>razão</b> (logos) e da observação da natureza. A filosofia não "derrotou" o mito de uma vez: houve uma passagem gradual, com as duas formas convivendo.']],
                ['Por que na Grécia', [
                    'As cidades gregas tinham comércio intenso, contato com outros povos, escrita alfabética, moeda e, em Atenas, a <b>democracia</b>, em que as ideias eram discutidas em público. Tudo isso favoreceu um pensamento que argumenta, questiona e aceita a crítica.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: do mito ao logos', 'passos': [
                [2600, 'Uma tempestade: o mito diz que é a ira de Zeus.', '⚡', 'mito'],
                [2600, 'Um pensador observa: sempre chove depois do calor e das nuvens.', '👀', 'observação'],
                [2800, 'Propõe uma explicação pela razão, que pode ser debatida.', '🧠', 'logos'],
                [2800, 'Nasce a filosofia: perguntar "por quê?" sem parar.', '🦉', 'filosofia']],
                'fecho': 'explicação racional'},
            'enem': [
                'Mito = <b>tradição e sobrenatural</b>; filosofia = <b>razão (logos) e debate</b>.',
                'A passagem do mito à filosofia foi <b>gradual</b>, não uma ruptura total.',
                'O ENEM traz trechos de mitos e pede para identificar a forma de explicação.',
                'Contexto da pólis: <b>democracia</b>, comércio, escrita e moeda.'],
            'perguntas': [
                ['Uma diferença entre o mito e a filosofia é que a filosofia:', ['busca explicações racionais que podem ser debatidas e criticadas', 'se baseia apenas na autoridade da tradição', 'explica tudo pela vontade dos deuses'], 0, 'A filosofia argumenta com a razão e aceita a crítica; o mito se apoia na tradição.'],
                ['Um fator que favoreceu o surgimento da filosofia na Grécia foi:', ['o debate público nas cidades, a escrita e o contato com outros povos', 'a proibição do comércio', 'a ausência de cidades'], 0, 'A vida na pólis estimulava a argumentação e o questionamento.']],
        },
        {
            'id': 'pre-socraticos', 'icone': '💧',
            'titulo': 'Os pré-socráticos',
            'abre': 'Os primeiros filósofos queriam descobrir a arché: o princípio de que tudo é feito. Água, ar, fogo, números, átomos... Toque em cada pensador para ver a resposta de cada um.',
            'cena': {'tipo': 'partes', 'titulo': 'Qual é o princípio de tudo?', 'itens': [
                ['arche', '❓', 'A pergunta', 'Os pré-socráticos buscavam a <b>arché</b>: o elemento ou princípio que dá origem a todas as coisas e permanece na mudança. Eram filósofos da <b>physis</b> (natureza).'],
                ['tales', '💧', 'Tales de Mileto', 'Considerado o primeiro filósofo. Para ele, a arché era a <b>água</b>: tudo vem dela e tudo precisa dela.'],
                ['anaximenes', '💨', 'Anaxímenes', 'A arché era o <b>ar</b>, que se condensa (vira água, terra) ou se rarefaz (vira fogo).'],
                ['heraclito', '🔥', 'Heráclito', 'Tudo está em <b>mudança</b> constante: "não se pode entrar duas vezes no mesmo rio". O fogo simboliza esse fluxo, e a realidade é luta de opostos.'],
                ['parmenides', '🪨', 'Parmênides', 'O contrário de Heráclito: o <b>ser é imutável</b>, e a mudança que vemos é ilusão dos sentidos. "O ser é, o não ser não é."'],
                ['pitagoras', '🔢', 'Pitágoras', 'A essência de tudo são os <b>números</b> e as proporções matemáticas, presentes até na música.'],
                ['democrito', '⚛️', 'Demócrito', 'Tudo é formado por <b>átomos</b> (partes indivisíveis) se movendo no vazio. Uma ideia que a ciência retomaria muitos séculos depois.']]},
            'blocos': [
                ['Filósofos da natureza', [
                    'Os <b>pré-socráticos</b> recebem esse nome porque vieram antes de Sócrates. Eles queriam explicar a <b>physis</b>, a natureza, sem recorrer aos deuses. A pergunta central era: do que tudo é feito e o que permanece quando tudo muda?']],
                ['Mudança ou permanência?', [
                    'O debate mais famoso é entre <b>Heráclito</b>, para quem tudo flui e muda, e <b>Parmênides</b>, para quem o verdadeiro ser não muda e os sentidos nos enganam. Esse problema, como a mudança é possível, influenciou Platão e toda a filosofia depois.']],
                ['Herança para a ciência', [
                    'As respostas dos pré-socráticos parecem simples hoje, mas o método era revolucionário: observar, raciocinar e propor um princípio geral. O <b>atomismo</b> de Demócrito e a matemática de Pitágoras anteciparam ideias da ciência moderna.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: Heráclito contra Parmênides', 'passos': [
                [2600, 'Heráclito: o rio nunca é o mesmo, tudo muda.', '🌊', 'Heráclito'],
                [2600, 'Parmênides: o ser não muda; a mudança é ilusão.', '🪨', 'Parmênides'],
                [2800, 'Um confia na mudança que vemos; o outro, só na razão.', '⚖️', 'debate'],
                [2800, 'Platão vai tentar unir os dois.', '🏛️', 'Platão']],
                'fecho': 'mudança × permanência'},
            'enem': [
                'Os pré-socráticos buscavam a <b>arché</b>, o princípio da natureza (physis).',
                '<b>Heráclito</b> (tudo muda, fogo, luta de opostos) × <b>Parmênides</b> (o ser é imutável).',
                '<b>Demócrito</b>: átomos e vazio. <b>Pitágoras</b>: números.',
                'O ENEM traz fragmentos curtos, como o do rio, e pede a ideia central.'],
            'perguntas': [
                ['A frase "Não se pode entrar duas vezes no mesmo rio" expressa a ideia de que:', ['tudo está em constante mudança', 'o ser é imutável', 'a água é a origem de tudo'], 0, 'É de Heráclito: o rio e quem entra nele já não são os mesmos.'],
                ['Os filósofos pré-socráticos procuravam principalmente:', ['o princípio (arché) que explica a natureza', 'regras para a política democrática', 'provas da existência de Deus'], 0, 'Eles investigavam a physis, a natureza, e o elemento primordial de tudo.']],
        },
        {
            'id': 'socrates-sofistas', 'icone': '🗣️',
            'titulo': 'Sócrates e os sofistas',
            'abre': 'Em Atenas, os sofistas ensinavam a vencer debates; Sócrates andava pela praça fazendo perguntas incômodas. Ele foi condenado à morte por isso. Toque em cada ideia.',
            'cena': {'tipo': 'partes', 'titulo': 'Na praça de Atenas', 'itens': [
                ['sofistas', '💼', 'Os sofistas', 'Professores que cobravam para ensinar <b>retórica</b> (a arte de convencer) aos jovens que queriam se destacar na política da democracia ateniense.'],
                ['protagoras', '📏', 'Protágoras', 'O sofista mais famoso: "<b>O homem é a medida de todas as coisas</b>". A verdade seria relativa a cada pessoa ou cidade (<b>relativismo</b>).'],
                ['socrates', '🧔', 'Sócrates', 'Não escreveu nada: conhecemos suas ideias pelos diálogos de Platão. Questionava todo mundo na praça para buscar a verdade e a virtude.'],
                ['sei-que-nada-sei', '🤷', '"Só sei que nada sei"', 'Reconhecer a própria ignorância é o primeiro passo para conhecer. O sábio é quem sabe que não sabe.'],
                ['ironia', '😏', 'Ironia', 'A primeira etapa do método: com perguntas, Sócrates mostrava que o outro não sabia o que achava que sabia.'],
                ['maieutica', '👶', 'Maiêutica', 'A segunda etapa, o "parto das ideias": com mais perguntas, ajudava a pessoa a chegar sozinha a um conceito melhor. Sua mãe era parteira.'],
                ['conhece-te', '🔍', '"Conhece-te a ti mesmo"', 'Frase do templo de Delfos adotada por Sócrates: a filosofia começa olhando para si.'],
                ['morte', '⚱️', 'O julgamento', 'Acusado de corromper a juventude e de não respeitar os deuses, foi condenado em 399 a.C. e morreu bebendo <b>cicuta</b>, sem fugir.']]},
            'blocos': [
                ['Da natureza para o ser humano', [
                    'Com os sofistas e Sócrates, a filosofia mudou de foco: em vez da natureza, passou a discutir o <b>ser humano</b>, a ética, a política e o conhecimento. Isso combinava com a democracia ateniense, em que falar bem em público dava poder.']],
                ['Os sofistas', [
                    'Os <b>sofistas</b> ensinavam retórica e defendiam que não há uma verdade absoluta: tudo depende do ponto de vista. Platão e Aristóteles os criticaram por cobrarem pelo ensino e por priorizarem a persuasão em vez da verdade. Daí vem a palavra "sofisma", um argumento enganoso.']],
                ['O método socrático', [
                    'Sócrates acreditava que existe uma <b>verdade</b> que pode ser alcançada pelo diálogo. Seu método tinha duas partes: a <b>ironia</b>, que derruba as certezas falsas, e a <b>maiêutica</b>, que ajuda a pessoa a "dar à luz" o conhecimento. Para ele, quem conhece o bem age bem.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: o método socrático', 'passos': [
                [2600, 'Alguém diz: "Eu sei o que é a justiça."', '🙋', 'certeza'],
                [2600, 'Sócrates pergunta, pergunta... e mostra contradições (ironia).', '❓', 'ironia'],
                [2800, 'A pessoa admite que não sabia: "só sei que nada sei".', '🤷', 'ignorância'],
                [2800, 'Com novas perguntas, chega a um conceito melhor (maiêutica).', '💡', 'maiêutica']],
                'fecho': 'o parto das ideias'},
            'enem': [
                'Sofistas = <b>retórica</b> e <b>relativismo</b> ("o homem é a medida de todas as coisas").',
                'Método socrático = <b>ironia + maiêutica</b>.',
                'Sócrates não deixou textos: suas ideias chegaram por <b>Platão</b>.',
                'Com Sócrates, a filosofia se volta para o <b>ser humano</b> e a ética.'],
            'perguntas': [
                ['A maiêutica socrática consistia em:', ['ajudar o interlocutor, por meio de perguntas, a chegar ao conhecimento por si mesmo', 'cobrar para ensinar a arte de convencer', 'decorar as respostas dos mitos'], 0, 'É o "parto das ideias": as perguntas ajudam a pessoa a formular conceitos.'],
                ['A frase de Protágoras "O homem é a medida de todas as coisas" expressa:', ['o relativismo dos sofistas', 'o método da maiêutica', 'a busca pela arché da natureza'], 0, 'Para os sofistas, a verdade dependia de cada pessoa ou comunidade.']],
        },
    ],
    'teste': [
        ['O mito, como forma de explicar o mundo, se caracteriza por:', ['narrativas tradicionais com deuses e forças sobrenaturais', 'experiências de laboratório', 'argumentos lógicos sujeitos à crítica'], 0, 'O mito se apoia na tradição e no sobrenatural.'],
        ['A palavra logos, associada ao nascimento da filosofia, significa:', ['razão, discurso racional', 'deus da guerra', 'cidade-Estado'], 0, 'A filosofia surge como busca de explicações pelo logos.'],
        ['A passagem do mito à filosofia na Grécia foi:', ['gradual, com as duas formas de pensamento convivendo por muito tempo', 'imediata e total', 'imposta por um rei'], 0, 'Os primeiros filósofos ainda dialogavam com elementos míticos.'],
        ['Para Tales de Mileto, o princípio de todas as coisas era:', ['a água', 'o fogo', 'o número'], 0, 'Tales observou que a água está em tudo o que vive.'],
        ['A ideia de que a realidade é feita de átomos e vazio é de:', ['Demócrito', 'Sócrates', 'Parmênides'], 0, 'O atomismo de Demócrito foi retomado pela ciência moderna.'],
        ['Parmênides defendia que:', ['o ser é imutável e a mudança percebida pelos sentidos é ilusória', 'tudo muda o tempo todo', 'a água é a origem de tudo'], 0, 'Para ele, só a razão alcança o ser verdadeiro, que não muda.'],
        ['Os sofistas eram criticados por Platão porque:', ['cobravam para ensinar e valorizavam a persuasão mais que a verdade', 'não falavam em público', 'defendiam a monarquia absoluta'], 0, 'Para Platão, os sofistas confundiam convencer com conhecer.'],
        ['A frase "Só sei que nada sei", atribuída a Sócrates, significa que:', ['reconhecer a própria ignorância é o começo do conhecimento', 'não existe nenhum conhecimento possível', 'Sócrates se recusava a pensar'], 0, 'Sócrates via na humildade intelectual o ponto de partida da busca pela verdade.'],
        ['Conhecemos as ideias de Sócrates principalmente:', ['pelos diálogos escritos por seu discípulo Platão', 'pelos livros que ele escreveu', 'por inscrições nos templos egípcios'], 0, 'Sócrates não escreveu nada; Platão o colocou como personagem de seus diálogos.'],
        ['Sócrates foi condenado à morte, em 399 a.C., acusado de:', ['corromper a juventude e não respeitar os deuses da cidade', 'trair Atenas na guerra', 'roubar o tesouro público'], 0, 'Ele aceitou a pena e bebeu cicuta.'],
    ],
}, {
    'id': 'fil2', 'numero': 2, 'nome': 'Platão e Aristóteles', 'sobre': 'O mundo das ideias, o meio-termo e as escolas helenísticas.',
    'aulas': [
        {
            'id': 'platao', 'icone': '🕳️',
            'titulo': 'Platão: o mundo das ideias',
            'abre': 'Imagine pessoas presas numa caverna, vendo só sombras na parede e achando que aquilo é a realidade. Para Platão, nós somos assim. Toque em cada parte da sua filosofia.',
            'cena': {'tipo': 'partes', 'titulo': 'A filosofia de Platão', 'itens': [
                ['dois-mundos', '🌗', 'Dois mundos', 'O <b>mundo sensível</b> (o que percebemos pelos sentidos) é mutável e imperfeito. O <b>mundo inteligível</b> (das <b>ideias</b>) é eterno, perfeito e só se alcança pela razão.'],
                ['ideias', '💡', 'As ideias', 'Existe a ideia perfeita de "cavalo", de "justiça", de "beleza". As coisas do mundo sensível são cópias imperfeitas dessas ideias.'],
                ['caverna', '🕳️', 'Alegoria da caverna', 'Prisioneiros veem sombras e pensam que são reais. Um se liberta, sai da caverna, vê o Sol (o Bem, a verdade) e volta para libertar os outros, que o rejeitam.'],
                ['reminiscencia', '🔁', 'Reminiscência', 'Conhecer é <b>lembrar</b>: a alma já contemplou as ideias antes de nascer e as recorda pela razão.'],
                ['alma', '🧠', 'Alma em três partes', 'Racional (cabeça), irascível ou coragem (peito) e concupiscível ou desejos (ventre). A justiça é a razão governando as outras partes.'],
                ['republica', '🏛️', 'A República', 'Na cidade ideal, cada um faz o que sabe: <b>governantes-filósofos</b> (razão), guardiões (coragem) e produtores (desejos). Platão desconfiava da democracia, que condenou Sócrates.'],
                ['academia', '🏫', 'A Academia', 'Escola fundada por Platão em Atenas, por volta de 387 a.C. Aristóteles estudou lá por 20 anos.']]},
            'blocos': [
                ['O sensível e o inteligível', [
                    'Platão tentou resolver o debate entre Heráclito e Parmênides: o mundo que vemos muda o tempo todo (como dizia Heráclito), mas existe um mundo das <b>ideias</b>, eterno e imutável (como queria Parmênides). O verdadeiro conhecimento é das ideias; a opinião (doxa) fica presa às aparências.']],
                ['A alegoria da caverna', [
                    'No livro <b>A República</b>, a caverna representa o mundo sensível, as sombras são as aparências, e a saída para a luz é o caminho da filosofia até o <b>Bem</b>. O prisioneiro que volta e é rejeitado lembra Sócrates, condenado por tentar libertar os atenienses da ignorância.']],
                ['Política e justiça', [
                    'Para Platão, a cidade justa é aquela em que cada classe cumpre sua função, e quem governa são os <b>filósofos</b>, que conhecem o Bem. É uma proposta <b>aristocrática</b> (governo dos melhores), crítica da democracia ateniense.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a alegoria da caverna', 'passos': [
                [2600, 'Prisioneiros acorrentados veem só sombras na parede.', '🕳️', 'sombras'],
                [2600, 'Um deles se liberta e vê o fogo e os objetos reais.', '🔥', 'libertação'],
                [2800, 'Sai da caverna e vê o Sol: a verdade, o Bem.', '☀️', 'o Bem'],
                [2800, 'Volta para libertar os outros, mas é rejeitado.', '🚶', 'retorno']],
                'fecho': 'da aparência à verdade'},
            'enem': [
                '<b>Mundo sensível</b> (aparências, opinião) × <b>mundo inteligível</b> (ideias, conhecimento).',
                'A <b>alegoria da caverna</b> é o texto de Platão mais cobrado: saiba o que cada elemento representa.',
                'Conhecer é <b>lembrar</b> (reminiscência).',
                'Na República, governam os <b>filósofos</b>: crítica à democracia.'],
            'perguntas': [
                ['Na alegoria da caverna, as sombras projetadas na parede representam:', ['as aparências do mundo sensível', 'o mundo das ideias', 'o Sol e o Bem'], 0, 'Os prisioneiros tomam as sombras pela realidade, como nós tomamos as aparências pela verdade.'],
                ['Para Platão, o verdadeiro conhecimento é alcançado:', ['pela razão, que contempla as ideias', 'apenas pelos cinco sentidos', 'pela opinião da maioria'], 0, 'Os sentidos mostram o mundo mutável; a razão alcança as ideias eternas.']],
        },
        {
            'id': 'aristoteles', 'icone': '⚖️',
            'titulo': 'Aristóteles: o meio-termo e a pólis',
            'abre': 'Aluno de Platão, Aristóteles discordou do mestre: para ele, o conhecimento começa pelos sentidos e pela observação deste mundo. Toque em cada ideia.',
            'cena': {'tipo': 'partes', 'titulo': 'A filosofia de Aristóteles', 'itens': [
                ['realismo', '🌱', 'Um só mundo', 'Não há um mundo das ideias separado: a essência (forma) está nas próprias coisas. O conhecimento começa pela <b>experiência</b> dos sentidos.'],
                ['ato-potencia', '🌰', 'Ato e potência', 'A semente é uma árvore em <b>potência</b>; a árvore crescida é a semente em <b>ato</b>. Assim Aristóteles explica a mudança.'],
                ['quatro-causas', '🏺', 'Quatro causas', 'Para entender algo (um vaso, por exemplo): causa <b>material</b> (o barro), <b>formal</b> (o formato), <b>eficiente</b> (o oleiro) e <b>final</b> (para que serve: guardar água).'],
                ['logica', '🔗', 'Lógica e silogismo', 'Criou a lógica formal. Silogismo: "Todo homem é mortal; Sócrates é homem; logo, Sócrates é mortal."'],
                ['felicidade', '😊', 'Felicidade (eudaimonia)', 'O fim último da vida humana é a <b>felicidade</b>, alcançada pela vida virtuosa e pelo uso da razão.'],
                ['meio-termo', '⚖️', 'Virtude como meio-termo', 'A virtude está no <b>equilíbrio</b> entre dois extremos: a coragem fica entre a covardia (falta) e a temeridade (excesso).'],
                ['animal-politico', '🏛️', 'Animal político', 'O ser humano é por natureza um "<b>animal político</b>" (zoon politikon): só se realiza vivendo na pólis, em comunidade.']]},
            'blocos': [
                ['Contra o mestre', [
                    '"Sou amigo de Platão, mas mais amigo da verdade." Aristóteles rejeitou o mundo das ideias separado: a <b>forma</b> (essência) de uma coisa está nela mesma, unida à <b>matéria</b>. Por isso, conhecer exige observar o mundo, classificar e raciocinar. Ele estudou biologia, física, política, poesia e lógica.']],
                ['Ética: o meio-termo', [
                    'Na <b>Ética a Nicômaco</b>, Aristóteles diz que todos buscam a felicidade, e ela vem de uma vida de <b>virtudes</b>. A virtude é um <b>hábito</b> que se aprende praticando, e fica no meio-termo entre dois vícios. Não é uma regra matemática: o meio-termo depende da situação e da prudência.']],
                ['Política', [
                    'Para Aristóteles, o ser humano é um <b>animal político</b>: precisa da cidade para viver bem. Ele classificou os governos em bons (monarquia, aristocracia e politeia) e suas formas corrompidas (tirania, oligarquia e demagogia), conforme governem para o bem comum ou para interesses próprios.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a virtude como meio-termo', 'passos': [
                [2600, 'Falta de coragem: covardia.', '🐔', 'falta'],
                [2600, 'Excesso de coragem: temeridade, imprudência.', '🦁', 'excesso'],
                [2800, 'No meio, a virtude: coragem.', '⚖️', 'meio-termo'],
                [2800, 'A virtude se aprende com a prática: é um hábito.', '🔁', 'hábito']],
                'fecho': 'ética das virtudes'},
            'enem': [
                'Platão: <b>dois mundos</b>. Aristóteles: <b>um só mundo</b>, com a forma nas coisas.',
                'Virtude = <b>meio-termo</b> entre excesso e falta, aprendida pelo <b>hábito</b>.',
                'O ser humano é um <b>animal político</b>.',
                'Felicidade (<b>eudaimonia</b>) é o fim último da vida humana.'],
            'perguntas': [
                ['Para Aristóteles, a virtude da coragem está:', ['no meio-termo entre a covardia e a temeridade', 'no extremo da temeridade', 'na ausência total de medo'], 0, 'A virtude é o equilíbrio entre a falta e o excesso.'],
                ['A expressão "o homem é um animal político", de Aristóteles, significa que:', ['o ser humano só se realiza plenamente vivendo em comunidade, na pólis', 'todos devem ser políticos profissionais', 'os animais também votam'], 0, 'Para ele, a vida na cidade é natural e necessária ao ser humano.']],
        },
        {
            'id': 'helenismo', 'icone': '🧘',
            'titulo': 'Escolas helenísticas: como ser feliz',
            'abre': 'Depois de Alexandre, o Grande, as pólis perderam a independência, e a filosofia passou a perguntar: como viver bem num mundo incerto? Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Para os epicuristas, a felicidade é o prazer, entendido como ausência de dor e de perturbação.', True, 'Verdade. Epicuro defendia prazeres simples e moderados, amizade e tranquilidade (ataraxia), não a festa sem limites.'],
                ['Epicuro recomendava aproveitar todos os excessos, porque a vida é curta.', False, 'Mito. Excessos trazem dor depois. O epicurismo valoriza a moderação e os prazeres do espírito.'],
                ['Os estoicos defendiam aceitar com serenidade aquilo que não depende de nós.', True, 'Verdade. Para eles, devemos controlar nossas reações e viver de acordo com a razão e a natureza.'],
                ['Os céticos afirmavam ter certeza absoluta sobre tudo.', False, 'Mito. Os céticos defendiam suspender o juízo (epoché), porque não podemos ter certeza das coisas.'],
                ['Os cínicos, como Diógenes, desprezavam as convenções sociais e os bens materiais.', True, 'Verdade. Diógenes vivia num barril e dizia ser "cidadão do mundo".'],
                ['O estoicismo influenciou pensadores romanos como Sêneca e o imperador Marco Aurélio.', True, 'Verdade. A ideia de igualdade entre todos os seres humanos, como cidadãos do mundo, também é estoica.']]},
            'blocos': [
                ['Um mundo maior e mais incerto', [
                    'Com as conquistas de <b>Alexandre</b>, a cultura grega se espalhou pelo Oriente: é o período <b>helenístico</b>. As cidades perderam autonomia política, e a filosofia passou a se preocupar menos com a pólis e mais com a <b>felicidade individual</b> e a paz interior.']],
                ['Epicuristas e estoicos', [
                    'Para <b>Epicuro</b>, a felicidade é o prazer, entendido como <b>ausência de dor</b> no corpo e de perturbação na alma (<b>ataraxia</b>). Ele valorizava a amizade e os prazeres simples. Para os <b>estoicos</b> (Zenão, Sêneca, Epiteto, Marco Aurélio), a felicidade vem de viver segundo a <b>razão</b>, aceitando o que não depende de nós e dominando as paixões (<b>apatia</b>, no sentido de não ser escravo das emoções).']],
                ['Céticos e cínicos', [
                    'Os <b>céticos</b>, como Pirro, achavam que não podemos ter certeza de nada e propunham <b>suspender o juízo</b>, o que traria tranquilidade. Os <b>cínicos</b>, como Diógenes, viviam com o mínimo e zombavam das convenções sociais.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a lição estoica', 'passos': [
                [2600, 'Começa a chover no dia do passeio.', '🌧️', 'chuva'],
                [2600, 'A chuva não depende de você.', '🤷', 'fora de controle'],
                [2800, 'Sua reação depende: irritar-se ou aceitar.', '🧠', 'sua escolha'],
                [2800, 'O estoico aceita com serenidade e segue em paz.', '🧘', 'serenidade']],
                'fecho': 'controle o que depende de você'},
            'enem': [
                '<b>Epicurismo</b>: prazer = ausência de dor e de perturbação (ataraxia), com moderação.',
                '<b>Estoicismo</b>: viver segundo a razão e aceitar o que não depende de nós.',
                '<b>Ceticismo</b>: suspender o juízo (epoché).',
                'O foco helenístico é a <b>felicidade individual</b>, não mais a pólis.'],
            'perguntas': [
                ['Para Epicuro, a felicidade consiste:', ['na ausência de dor no corpo e de perturbação na alma', 'em aproveitar todos os excessos', 'em acumular riquezas e poder'], 0, 'O epicurismo valoriza prazeres moderados e a tranquilidade da alma.'],
                ['A ideia de aceitar com serenidade o que não depende de nós é central:', ['no estoicismo', 'no ceticismo', 'na sofística'], 0, 'Os estoicos ensinavam a controlar as próprias reações e viver segundo a razão.']],
        },
    ],
    'teste': [
        ['Para Platão, o mundo inteligível é:', ['o mundo das ideias, eterno e perfeito, alcançado pela razão', 'o mundo que percebemos com os sentidos', 'o mundo dos deuses do Olimpo'], 0, 'As coisas do mundo sensível são cópias imperfeitas das ideias.'],
        ['Na alegoria da caverna, a saída do prisioneiro para a luz do Sol representa:', ['o caminho do conhecimento até a verdade e o Bem', 'a fuga da cidade para o campo', 'a morte de Sócrates'], 0, 'O Sol simboliza o Bem; sair da caverna é o processo da filosofia.'],
        ['A teoria da reminiscência de Platão afirma que conhecer é:', ['lembrar o que a alma já contemplou no mundo das ideias', 'observar a natureza com os sentidos', 'aceitar a opinião da maioria'], 0, 'A alma já conheceu as ideias e as recorda pela razão.'],
        ['Na cidade ideal de Platão, deveriam governar:', ['os filósofos', 'todos os cidadãos por sorteio', 'os comerciantes mais ricos'], 0, 'Os filósofos conhecem o Bem e, por isso, governariam com justiça.'],
        ['Diferentemente de Platão, Aristóteles afirmava que:', ['a forma está nas próprias coisas, e o conhecimento começa pela experiência', 'existe um mundo das ideias separado', 'os sentidos sempre nos enganam'], 0, 'Aristóteles valorizava a observação e rejeitava o mundo das ideias separado.'],
        ['O silogismo "Todo homem é mortal; Sócrates é homem; logo, Sócrates é mortal" é um exemplo de:', ['lógica aristotélica', 'maiêutica socrática', 'relativismo sofista'], 0, 'Aristóteles sistematizou a lógica formal.'],
        ['Para Aristóteles, a semente é uma árvore:', ['em potência', 'em ato', 'no mundo das ideias'], 0, 'Potência é a capacidade de vir a ser; ato é o que já se realizou.'],
        ['Na ética aristotélica, a virtude:', ['é um hábito adquirido pela prática e fica no meio-termo', 'é um dom com que alguns nascem', 'está sempre no extremo'], 0, 'Aprendemos a ser virtuosos praticando ações virtuosas.'],
        ['A ataraxia, buscada pelos epicuristas, é:', ['a tranquilidade da alma, sem perturbações', 'o prazer dos excessos', 'a dúvida sobre tudo'], 0, 'A felicidade epicurista está na paz interior e na ausência de dor.'],
        ['O período helenístico se caracteriza, na filosofia, por:', ['uma preocupação maior com a felicidade individual', 'o foco exclusivo na política da pólis', 'o fim de toda a filosofia'], 0, 'Com o fim da autonomia das cidades, a filosofia voltou-se para o bem viver individual.'],
    ],
}, {
    'id': 'fil3', 'numero': 3, 'nome': 'Filosofia medieval', 'sobre': 'Fé e razão em Santo Agostinho e São Tomás de Aquino.',
    'aulas': [
        {
            'id': 'agostinho', 'icone': '✝️',
            'titulo': 'Santo Agostinho: fé e razão',
            'abre': 'Na Idade Média, a grande pergunta era como conciliar a fé cristã com a filosofia grega. Santo Agostinho fez isso a partir de Platão. Toque em cada ideia.',
            'cena': {'tipo': 'partes', 'titulo': 'O pensamento de Agostinho', 'itens': [
                ['patristica', '📜', 'Patrística', 'Filosofia dos "Padres da Igreja" (séculos I a VIII), que defenderam e organizaram a doutrina cristã. Agostinho (354–430) é o maior nome.'],
                ['platao', '🏛️', 'Platão cristianizado', 'Agostinho adaptou o neoplatonismo: o mundo das ideias passa a ser a <b>mente de Deus</b>.'],
                ['fe-razao', '🤝', '"Crer para compreender"', 'A <b>fé</b> vem antes e ilumina a razão. A razão ajuda a entender aquilo em que já se crê.'],
                ['iluminacao', '💡', 'Iluminação divina', 'Conhecemos as verdades eternas porque Deus ilumina a nossa mente, como o Sol ilumina os objetos.'],
                ['livre-arbitrio', '🔀', 'Livre-arbítrio e o mal', 'Se Deus é bom, por que existe o mal? Para Agostinho, o mal não é uma coisa criada por Deus: é a <b>ausência do bem</b>, fruto do mau uso do <b>livre-arbítrio</b> humano.'],
                ['cidades', '🏙️', 'As duas cidades', 'Em <b>A Cidade de Deus</b>, ele opõe a cidade de Deus (amor a Deus) à cidade dos homens (amor a si e aos bens terrenos).'],
                ['tempo', '⏳', 'O tempo', 'Nas <b>Confissões</b>, reflete: o passado já não existe e o futuro ainda não existe; o tempo existe na alma, como memória, atenção e expectativa.']]},
            'blocos': [
                ['Filosofia a serviço da fé', [
                    'Com o cristianismo como religião oficial do Império Romano, pensadores cristãos usaram a filosofia grega para explicar e defender a fé. Na <b>patrística</b>, Santo Agostinho uniu o cristianismo ao <b>platonismo</b>: as ideias perfeitas estão na mente de Deus.']],
                ['O problema do mal', [
                    'Se Deus é bom e todo-poderoso, de onde vem o mal? Agostinho respondeu que o mal não é uma substância, mas a <b>privação do bem</b>. Deus deu ao ser humano o <b>livre-arbítrio</b>, e o mal moral nasce quando escolhemos nos afastar de Deus.']],
                ['Fé e razão', [
                    'Para Agostinho, é preciso <b>crer para compreender</b>: a fé abre caminho, e a razão aprofunda. A verdade não vem só dos sentidos, mas de uma <b>iluminação</b> interior que vem de Deus. Ele escreveu as <b>Confissões</b>, uma das primeiras autobiografias, e <b>A Cidade de Deus</b>.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: de onde vem o mal', 'passos': [
                [2600, 'Deus criou tudo bom.', '☀️', 'criação'],
                [2600, 'Deu ao ser humano o livre-arbítrio.', '🔀', 'livre-arbítrio'],
                [2800, 'O ser humano pode escolher se afastar do bem.', '↩️', 'escolha'],
                [2800, 'O mal é a ausência do bem, não uma criação de Deus.', '🌑', 'privação']],
                'fecho': 'o mal como ausência do bem'},
            'enem': [
                'Agostinho = <b>patrística</b> + <b>Platão</b>.',
                '"<b>Crer para compreender</b>": a fé vem antes da razão.',
                'O mal é <b>ausência do bem</b>, fruto do livre-arbítrio.',
                'Saiba a ideia das <b>duas cidades</b> e da reflexão sobre o tempo.'],
            'perguntas': [
                ['Para Santo Agostinho, o mal:', ['é a ausência do bem, fruto do mau uso do livre-arbítrio', 'foi criado por Deus para punir os homens', 'é uma força igual e oposta a Deus'], 0, 'O mal não tem existência própria: é privação do bem.'],
                ['A filosofia de Santo Agostinho se inspirou principalmente em:', ['Platão e no neoplatonismo', 'nos sofistas', 'em Demócrito'], 0, 'Agostinho cristianizou o platonismo: as ideias estão na mente de Deus.']],
        },
        {
            'id': 'tomas-aquino', 'icone': '📚',
            'titulo': 'São Tomás de Aquino e a escolástica',
            'abre': 'No século XIII, as obras de Aristóteles voltaram à Europa pelas traduções árabes. São Tomás de Aquino mostrou que fé e razão não se opõem. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Tomás de Aquino se baseou principalmente em Aristóteles.', True, 'Verdade. Ele uniu o pensamento aristotélico à teologia cristã.'],
                ['Para Tomás de Aquino, fé e razão são inimigas e não podem conviver.', False, 'Mito. Para ele, as duas vêm de Deus e não se contradizem: a razão chega a algumas verdades sozinha, e a fé completa o que a razão não alcança.'],
                ['Ele propôs as "cinco vias" para demonstrar racionalmente a existência de Deus.', True, 'Verdade. Uma delas é a do primeiro motor: tudo o que se move é movido por algo, e deve haver um primeiro motor imóvel, que é Deus.'],
                ['A escolástica foi a filosofia ensinada nas universidades medievais.', True, 'Verdade. Usava a lógica de Aristóteles para discutir questões de teologia e filosofia.'],
                ['Filósofos árabes, como Averróis e Avicena, ajudaram a trazer Aristóteles de volta à Europa.', True, 'Verdade. Suas traduções e comentários foram fundamentais.'],
                ['Para Tomás de Aquino, a razão não serve para nada na religião.', False, 'Mito. Ele valorizava muito a razão: por ela, é possível provar que Deus existe, por exemplo.']]},
            'blocos': [
                ['Aristóteles volta à Europa', [
                    'Durante séculos, a Europa ocidental conheceu pouco de Aristóteles. Suas obras foram preservadas e comentadas por filósofos do mundo islâmico, como <b>Avicena</b> e <b>Averróis</b>, e chegaram traduzidas à Europa nos séculos XII e XIII, junto com o crescimento das <b>universidades</b>.']],
                ['A escolástica', [
                    'A <b>escolástica</b> foi o método das escolas e universidades medievais: discutir questões com argumentos a favor e contra, usando a lógica aristotélica. Seu maior nome é <b>São Tomás de Aquino</b> (1225–1274), autor da <b>Suma Teológica</b>.']],
                ['Fé e razão em harmonia', [
                    'Para Tomás, a <b>razão</b> pode chegar sozinha a verdades como a existência de Deus (pelas <b>cinco vias</b>), mas algumas verdades, como a Trindade, só a <b>fé</b> alcança. Como as duas vêm de Deus, não podem se contradizer. A filosofia seria "serva da teologia".']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: a via do primeiro motor', 'passos': [
                [2600, 'Tudo o que se move é movido por outra coisa.', '⚽', 'movimento'],
                [2600, 'Essa outra coisa também foi movida por algo.', '🔗', 'cadeia'],
                [2800, 'A cadeia não pode ir ao infinito.', '♾️', 'sem infinito'],
                [2800, 'Deve haver um primeiro motor imóvel: Deus.', '✨', 'primeiro motor']],
                'fecho': 'prova racional de Deus'},
            'enem': [
                'Tomás de Aquino = <b>escolástica</b> + <b>Aristóteles</b>.',
                'Fé e razão <b>em harmonia</b>: não se contradizem.',
                'As <b>cinco vias</b> são provas racionais da existência de Deus.',
                'O papel dos filósofos <b>árabes</b> na transmissão de Aristóteles.'],
            'perguntas': [
                ['Para São Tomás de Aquino, a relação entre fé e razão é de:', ['harmonia, pois as duas vêm de Deus e não se contradizem', 'oposição total', 'indiferença'], 0, 'A razão alcança algumas verdades, e a fé completa as que a razão não alcança.'],
                ['O pensamento de São Tomás de Aquino se apoiou principalmente em:', ['Aristóteles', 'Heráclito', 'Protágoras'], 0, 'Ele adaptou a filosofia aristotélica à teologia cristã.']],
        },
    ],
    'teste': [
        ['A patrística foi:', ['a filosofia dos primeiros Padres da Igreja, que organizaram a doutrina cristã', 'o método das universidades do século XIII', 'uma escola de filosofia grega anterior a Sócrates'], 0, 'Santo Agostinho é o principal nome da patrística.'],
        ['A expressão "crer para compreender" resume a posição de:', ['Santo Agostinho', 'Demócrito', 'Protágoras'], 0, 'Para Agostinho, a fé vem antes e ilumina a razão.'],
        ['Na obra A Cidade de Deus, Agostinho opõe:', ['a cidade de Deus, guiada pelo amor a Deus, à cidade dos homens, guiada pelo amor a si', 'Atenas e Esparta', 'o campo e a cidade'], 0, 'As duas cidades representam dois tipos de amor e de vida.'],
        ['Para Agostinho, conhecemos as verdades eternas graças:', ['à iluminação divina da mente', 'apenas aos cinco sentidos', 'à opinião da maioria'], 0, 'Deus ilumina a razão humana para que ela alcance a verdade.'],
        ['A escolástica se caracterizava por:', ['usar a lógica aristotélica para discutir questões filosóficas e teológicas', 'rejeitar qualquer uso da razão', 'estudar apenas a natureza, sem religião'], 0, 'Era o método das universidades medievais.'],
        ['As obras de Aristóteles voltaram à Europa ocidental na Idade Média principalmente por meio:', ['de traduções e comentários de filósofos do mundo islâmico', 'de livros impressos por Gutenberg', 'de manuscritos chineses'], 0, 'Averróis e Avicena preservaram e comentaram Aristóteles.'],
        ['As "cinco vias" de São Tomás de Aquino são:', ['argumentos racionais para demonstrar a existência de Deus', 'regras de convivência nos mosteiros', 'os cinco sacramentos'], 0, 'Entre elas está a do primeiro motor imóvel.'],
        ['Para São Tomás, a filosofia em relação à teologia era:', ['serva, auxiliar da teologia', 'inimiga da teologia', 'superior à teologia'], 0, 'A razão ajuda a fé, sem contradizê-la.'],
        ['A principal obra de São Tomás de Aquino é:', ['a Suma Teológica', 'a República', 'o Leviatã'], 0, 'A Suma Teológica organiza toda a teologia com o método escolástico.'],
        ['Uma diferença entre Agostinho e Tomás de Aquino é que:', ['Agostinho se apoiou em Platão, e Tomás, em Aristóteles', 'Agostinho era ateu, e Tomás, cristão', 'os dois rejeitavam a filosofia grega'], 0, 'Agostinho cristianizou Platão; Tomás, Aristóteles.'],
    ],
}]

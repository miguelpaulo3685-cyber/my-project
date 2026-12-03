# Filosofia, Módulos 4 (Conhecimento na modernidade) e 5 (Filosofia política). Ver gerar-aulas.py.
MATERIA = 'Filosofia'
CHAVE = 'filosofia'
ICONE = '🦉'

MODULOS = [{
    'id': 'fil4', 'numero': 4, 'nome': 'O conhecimento na modernidade', 'sobre': 'Racionalismo, empirismo e a síntese de Kant: de onde vem o que sabemos?',
    'aulas': [
        {
            'id': 'racionalismo', 'icone': '🧠',
            'titulo': 'Descartes e o racionalismo',
            'abre': 'E se tudo o que você vê fosse um sonho? Descartes duvidou de tudo para encontrar uma certeza que nada pudesse derrubar. Toque em cada passo do seu caminho.',
            'cena': {'tipo': 'partes', 'titulo': 'O caminho de Descartes', 'itens': [
                ['duvida', '❓', 'Dúvida metódica', 'Descartes decide duvidar de <b>tudo</b> o que possa ser posto em dúvida, não para ser cético, mas para achar uma base segura para o conhecimento.'],
                ['sentidos', '👁️', 'Os sentidos enganam', 'Um bastão parece quebrado dentro da água. Se os sentidos às vezes enganam, não podem ser a base da certeza.'],
                ['sonho', '💤', 'O argumento do sonho', 'Às vezes sonhamos que estamos acordados. Como ter certeza de que agora não é um sonho?'],
                ['genio', '😈', 'O gênio maligno', 'E se um ser poderoso nos enganasse até nas contas de matemática? Descartes leva a dúvida ao extremo.'],
                ['cogito', '💡', '"Penso, logo existo"', 'Mesmo duvidando de tudo, há algo certo: se eu duvido, eu penso; e, se penso, eu existo. É o <b>cogito</b>, a primeira certeza.'],
                ['inatas', '🎁', 'Ideias inatas', 'Algumas ideias já nascem com a razão, como as de Deus, de perfeição e as matemáticas. Não vêm da experiência.'],
                ['dualismo', '🧍', 'Mente e corpo', 'Descartes separa a <b>res cogitans</b> (a mente, que pensa) da <b>res extensa</b> (o corpo e a matéria, que ocupam espaço).']]},
            'blocos': [
                ['Uma nova época, uma nova pergunta', [
                    'No século XVII, com a ciência de Galileu e as dúvidas trazidas pelas Reformas e pelas Grandes Navegações, as velhas certezas caíram. A filosofia passou a perguntar: <b>como podemos conhecer algo com segurança?</b> Esse é o problema do <b>conhecimento</b>.']],
                ['O método da dúvida', [
                    'No <b>Discurso do Método</b> (1637) e nas <b>Meditações</b>, Descartes propõe duvidar de tudo. Depois do argumento dos sentidos, do sonho e do gênio maligno, sobra uma certeza: "<b>penso, logo existo</b>". A partir dela, ele tenta reconstruir o conhecimento com ideias <b>claras e distintas</b>.']],
                ['Racionalismo', [
                    'Para os <b>racionalistas</b> (Descartes, Spinoza, Leibniz), a <b>razão</b> é a principal fonte do conhecimento verdadeiro, e existem <b>ideias inatas</b>. A matemática é o modelo de conhecimento seguro. Descartes é chamado de "pai da filosofia moderna".']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: até o cogito', 'passos': [
                [2600, 'Os sentidos às vezes enganam.', '👁️', 'sentidos'],
                [2600, 'Posso estar sonhando agora.', '💤', 'sonho'],
                [2800, 'Um gênio maligno pode me enganar até na matemática.', '😈', 'gênio'],
                [2800, 'Mas, se duvido, penso; se penso, existo.', '💡', 'cogito']],
                'fecho': 'penso, logo existo'},
            'enem': [
                'A <b>dúvida metódica</b> é um caminho para a certeza, não ceticismo puro.',
                '"<b>Penso, logo existo</b>" (cogito) é a primeira certeza de Descartes.',
                'Racionalismo = <b>razão</b> como fonte principal e <b>ideias inatas</b>.',
                '<b>Dualismo</b>: mente (res cogitans) e corpo (res extensa).'],
            'perguntas': [
                ['Para Descartes, a primeira certeza indubitável é:', ['a existência do sujeito que pensa: "penso, logo existo"', 'a existência do mundo exterior, percebida pelos sentidos', 'a verdade dos sonhos'], 0, 'Mesmo duvidando de tudo, quem duvida está pensando e, portanto, existe.'],
                ['O racionalismo defende que:', ['a razão é a principal fonte do conhecimento verdadeiro', 'todo conhecimento vem da experiência sensível', 'não é possível conhecer nada'], 0, 'Para os racionalistas, há ideias inatas e a razão é o fundamento do conhecimento.']],
        },
        {
            'id': 'empirismo', 'icone': '👁️',
            'titulo': 'O empirismo: Locke e Hume',
            'abre': 'Do outro lado do debate, os empiristas ingleses diziam: nada está na mente que antes não tenha passado pelos sentidos. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Para Locke, a mente ao nascer é como uma "tábula rasa", uma folha em branco.', True, 'Verdade. Todas as ideias viriam da experiência: das sensações e da reflexão sobre elas.'],
                ['Os empiristas acreditavam em ideias inatas, como Descartes.', False, 'Mito. Eles negavam as ideias inatas: todo conhecimento começa pela experiência.'],
                ['Para Hume, a relação de causa e efeito vem do hábito de ver dois fatos sempre juntos.', True, 'Verdade. Vemos o fogo e depois o calor muitas vezes e esperamos que se repita, mas a necessidade da ligação não é observada.'],
                ['Hume dizia que podemos ter certeza absoluta de que o Sol nascerá amanhã.', False, 'Mito. Para ele, é só uma expectativa criada pelo hábito. Não há prova lógica de que o futuro será como o passado.'],
                ['O empirismo valoriza a observação e a experimentação, importantes para a ciência.', True, 'Verdade. Francis Bacon, outro empirista, defendia o método indutivo e a experiência.'],
                ['O ceticismo de Hume acordou Kant do seu "sono dogmático".', True, 'Verdade. Kant disse que a leitura de Hume o fez repensar como o conhecimento é possível.']]},
            'blocos': [
                ['Tudo começa pela experiência', [
                    'Os <b>empiristas</b> ingleses (Francis Bacon, John Locke, George Berkeley e David Hume) defendiam que o conhecimento vem da <b>experiência sensível</b>. Para <b>Locke</b>, a mente nasce como uma <b>tábula rasa</b>, e as ideias simples vêm das sensações; as complexas, da combinação delas.']],
                ['Hume e a causalidade', [
                    '<b>David Hume</b> levou o empirismo às últimas consequências. Ele mostrou que nunca vemos a "conexão necessária" entre causa e efeito: vemos um fato e depois outro, repetidamente, e o <b>hábito</b> nos faz esperar que se repita. Isso coloca em dúvida a <b>indução</b>, base das ciências.']],
                ['Indução × dedução', [
                    'A <b>indução</b> vai de casos particulares para uma regra geral ("todos os cisnes que vi são brancos; logo, todos são brancos"). Pode falhar: existem cisnes negros. A <b>dedução</b> vai do geral ao particular e, se as premissas forem verdadeiras, a conclusão é necessária. Os racionalistas preferiam a dedução; os empiristas, a indução.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o hábito de Hume', 'passos': [
                [2600, 'Você encosta no fogo e sente calor.', '🔥', 'fogo'],
                [2600, 'Isso acontece de novo, muitas vezes.', '🔁', 'repetição'],
                [2800, 'Você passa a esperar o calor quando vê o fogo.', '🧠', 'hábito'],
                [2800, 'Mas a ligação necessária nunca foi vista: é um costume da mente.', '❓', 'causalidade']],
                'fecho': 'a causalidade vem do hábito'},
            'enem': [
                'Empirismo = conhecimento vem da <b>experiência</b>; sem ideias inatas.',
                'Locke: mente como <b>tábula rasa</b>.',
                'Hume: a causalidade vem do <b>hábito</b>, e a indução não é garantida.',
                'Saiba diferenciar <b>indução</b> e <b>dedução</b>.'],
            'perguntas': [
                ['A ideia de que a mente humana ao nascer é uma "tábula rasa" é de:', ['John Locke', 'René Descartes', 'Platão'], 0, 'Para Locke, todas as ideias vêm da experiência.'],
                ['Para David Hume, nossa crença na relação de causa e efeito vem:', ['do hábito de ver fatos se repetirem juntos', 'de ideias inatas dadas por Deus', 'de uma demonstração matemática'], 0, 'A conexão necessária não é observada; é o costume que nos faz esperar o efeito.']],
        },
        {
            'id': 'kant', 'icone': '🔭',
            'titulo': 'Kant: a síntese',
            'abre': 'Racionalistas e empiristas brigavam sobre a origem do conhecimento. Kant disse que os dois tinham parte da razão. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'A revolução de Kant', 'itens': [
                ['sintese', '🤝', 'A síntese', 'O conhecimento <b>começa</b> com a experiência (como diziam os empiristas), mas não <b>vem todo</b> dela: a razão organiza o que os sentidos recebem (como diziam os racionalistas).'],
                ['copernicana', '🔄', 'Revolução copernicana', 'Antes, pensava-se que o sujeito se adapta ao objeto. Kant inverte: os objetos se adaptam às formas do nosso conhecimento, assim como Copérnico inverteu a posição da Terra e do Sol.'],
                ['espaco-tempo', '⏳', 'Espaço e tempo', 'Não são coisas lá fora, mas <b>formas da nossa sensibilidade</b>: tudo o que percebemos já vem organizado em espaço e tempo.'],
                ['fenomeno', '🪞', 'Fenômeno × coisa em si', 'Só conhecemos as coisas como <b>aparecem para nós</b> (fenômenos). A <b>coisa em si</b> (númeno), como ela é independentemente de nós, não pode ser conhecida.'],
                ['a-priori', '📐', 'A priori × a posteriori', '<b>A priori</b>: conhecimento independente da experiência (como a matemática). <b>A posteriori</b>: depende da experiência.'],
                ['esclarecimento', '💡', 'O que é o Esclarecimento?', 'Num texto famoso, Kant define o Iluminismo como a saída do ser humano da <b>menoridade</b>, ou seja, da incapacidade de pensar sem a direção de outro. Lema: "<b>Ouse saber!</b>"']]},
            'blocos': [
                ['Acordado por Hume', [
                    '<b>Immanuel Kant</b> (1724–1804), alemão, disse que a leitura de Hume o acordou do "sono dogmático". Se Hume tinha razão, a ciência não teria certeza. Kant quis mostrar como o conhecimento científico seguro é possível, e escreveu a <b>Crítica da Razão Pura</b> (1781).']],
                ['O sujeito ativo', [
                    'Para Kant, o conhecimento é uma <b>síntese</b>: a experiência dá o conteúdo, e a mente dá a forma (espaço, tempo e categorias como causa e efeito). Por isso, conhecemos o mundo como ele <b>aparece para nós</b> (fenômeno), nunca como é "em si". Essa inversão é sua <b>revolução copernicana</b>.']],
                ['Autonomia', [
                    'No texto "<b>Resposta à pergunta: o que é o Esclarecimento?</b>", Kant convida cada pessoa a sair da menoridade e pensar por si mesma, com coragem. Essa ideia de <b>autonomia</b> também está na sua ética, tema do módulo 6.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: os óculos da mente', 'passos': [
                [2600, 'Os sentidos recebem dados do mundo.', '👁️', 'experiência'],
                [2600, 'A mente organiza tudo em espaço e tempo.', '⏳', 'formas'],
                [2800, 'As categorias, como causa e efeito, dão sentido aos dados.', '🧩', 'categorias'],
                [2800, 'Conhecemos o fenômeno, não a coisa em si.', '🪞', 'fenômeno']],
                'fecho': 'síntese de razão e experiência'},
            'enem': [
                'Kant faz a <b>síntese</b> entre racionalismo e empirismo.',
                '<b>Fenômeno</b> (o que aparece) × <b>coisa em si</b> (incognoscível).',
                '<b>Revolução copernicana</b>: o objeto se adapta ao sujeito.',
                '<b>Esclarecimento</b> = sair da menoridade e pensar por si ("ouse saber").'],
            'perguntas': [
                ['Para Kant, o conhecimento:', ['começa com a experiência, mas a razão organiza o que os sentidos recebem', 'vem apenas da razão, sem experiência', 'vem apenas dos sentidos, sem participação da mente'], 0, 'É a síntese kantiana entre empirismo e racionalismo.'],
                ['No texto sobre o Esclarecimento, Kant defende que as pessoas:', ['saiam da menoridade e tenham coragem de pensar por si mesmas', 'obedeçam sem questionar às autoridades', 'abandonem a razão'], 0, 'O lema é "ouse saber": usar o próprio entendimento sem a tutela de outro.']],
        },
    ],
    'teste': [
        ['A dúvida metódica de Descartes tem como objetivo:', ['encontrar uma certeza indubitável que sirva de base ao conhecimento', 'provar que nada pode ser conhecido', 'defender a fé contra a razão'], 0, 'Descartes duvida para chegar a uma base segura: o cogito.'],
        ['O argumento do gênio maligno serve para:', ['levar a dúvida ao extremo, até sobre a matemática', 'provar a existência do diabo', 'mostrar que os sonhos são verdadeiros'], 0, 'É a hipótese mais radical da dúvida cartesiana.'],
        ['O dualismo cartesiano separa:', ['a mente (res cogitans) e o corpo (res extensa)', 'o Bem e o Mal', 'a fé e a política'], 0, 'Para Descartes, mente e matéria são substâncias diferentes.'],
        ['Para os racionalistas, existem ideias inatas. Os empiristas, ao contrário:', ['negam as ideias inatas e afirmam que todo conhecimento vem da experiência', 'afirmam que todas as ideias são inatas', 'negam a existência da experiência'], 0, 'Esse é o centro do debate entre as duas correntes.'],
        ['A indução é o raciocínio que:', ['parte de casos particulares para chegar a uma regra geral', 'parte de uma regra geral para um caso particular', 'não usa a experiência'], 0, 'Ex.: ver muitos cisnes brancos e concluir que todos são brancos.'],
        ['A crítica de Hume à causalidade mostra que:', ['não observamos a conexão necessária entre causa e efeito, apenas a repetição', 'a causalidade é uma ideia inata', 'o futuro sempre será igual ao passado com certeza'], 0, 'Para Hume, a causalidade é fruto do hábito.'],
        ['Kant chamou de "revolução copernicana" a ideia de que:', ['os objetos se adaptam às formas do conhecimento do sujeito', 'a Terra gira em torno do Sol', 'o sujeito deve se adaptar ao objeto'], 0, 'Kant inverteu a relação tradicional entre sujeito e objeto.'],
        ['Para Kant, espaço e tempo são:', ['formas da sensibilidade humana', 'objetos que existem fora de nós', 'ilusões criadas pelos deuses'], 0, 'Tudo o que percebemos já vem organizado em espaço e tempo pela mente.'],
        ['A "coisa em si", para Kant:', ['não pode ser conhecida, pois só conhecemos os fenômenos', 'é conhecida apenas pelos sentidos', 'é o mesmo que fenômeno'], 0, 'Conhecemos as coisas como aparecem para nós.'],
        ['Kant definiu o Esclarecimento como:', ['a saída do ser humano da menoridade, pela qual ele mesmo é responsável', 'a obediência às autoridades', 'o fim da ciência'], 0, 'Esclarecer-se é pensar por conta própria, com coragem.'],
    ],
}, {
    'id': 'fil5', 'numero': 5, 'nome': 'Filosofia política', 'sobre': 'Maquiavel, os contratualistas e Marx: poder, Estado e sociedade.',
    'aulas': [
        {
            'id': 'maquiavel', 'icone': '🦊',
            'titulo': 'Maquiavel: o poder como ele é',
            'abre': 'É melhor ser amado ou temido? Maquiavel escandalizou a Europa ao separar a política da moral religiosa. Diga se cada frase é mito ou verdade sobre ele.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Maquiavel escreveu a frase "os fins justificam os meios" exatamente assim em O Príncipe.', False, 'Mito. A frase não aparece desse jeito na obra. É uma simplificação da ideia de que o governante deve fazer o necessário para manter o Estado.'],
                ['Para Maquiavel, a política deve ser analisada como ela é, e não como deveria ser.', True, 'Verdade. É o seu realismo político: separa a política da moral cristã.'],
                ['Ele dizia que, se não for possível ser amado e temido ao mesmo tempo, é mais seguro ser temido.', True, 'Verdade. Mas o príncipe deve evitar ser odiado, pois o ódio leva à revolta.'],
                ['Virtù e fortuna são conceitos centrais em Maquiavel.', True, 'Verdade. Fortuna é o acaso; virtù é a habilidade do governante de agir no momento certo e controlar a fortuna.'],
                ['Maquiavel defendia que o governante deve ser sempre bondoso e honesto, aconteça o que acontecer.', False, 'Mito. Para ele, o príncipe deve saber ser bom ou não, conforme a necessidade, para manter o poder e o Estado.'],
                ['O Príncipe foi escrito na Itália dividida do século XVI.', True, 'Verdade. Maquiavel queria um líder capaz de unificar a Itália.']]},
            'blocos': [
                ['O realismo político', [
                    'Nicolau <b>Maquiavel</b> (1469–1527), de Florença, escreveu <b>O Príncipe</b> (1513). Diferente dos medievais, que pensavam o governante ideal segundo a moral cristã, ele analisou a política como <b>ela é</b>: uma luta pelo poder. Por isso é considerado o fundador da <b>ciência política moderna</b>.']],
                ['Virtù e fortuna', [
                    'A <b>fortuna</b> é o acaso, as circunstâncias que ninguém controla. A <b>virtù</b> não é a virtude moral, mas a <b>capacidade</b> do governante de agir com inteligência, força e oportunidade. O bom príncipe usa a virtù para aproveitar ou dominar a fortuna.']],
                ['Amado ou temido', [
                    'Maquiavel diz que o príncipe deve ser ao mesmo tempo "<b>raposa</b>" (esperto para evitar armadilhas) e "<b>leão</b>" (forte para afastar os inimigos). Se precisar escolher, é melhor ser <b>temido</b> do que amado, mas nunca odiado. A palavra "maquiavélico" virou sinônimo de esperteza sem escrúpulos, o que simplifica demais seu pensamento.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: virtù contra fortuna', 'passos': [
                [2600, 'A fortuna é como um rio que pode transbordar.', '🌊', 'fortuna'],
                [2600, 'Ninguém controla o acaso por completo.', '🎲', 'acaso'],
                [2800, 'Mas quem tem virtù constrói diques antes da cheia.', '🧱', 'virtù'],
                [2800, 'O bom governante age no momento certo e mantém o Estado.', '👑', 'poder']],
                'fecho': 'realismo político'},
            'enem': [
                'Maquiavel separa a <b>política</b> da <b>moral religiosa</b>: realismo político.',
                '<b>Virtù</b> (habilidade) × <b>fortuna</b> (acaso).',
                '"É melhor ser temido que amado", mas <b>nunca odiado</b>.',
                'Cuidado: "os fins justificam os meios" é uma <b>simplificação</b> popular.'],
            'perguntas': [
                ['Para Maquiavel, a virtù do governante é:', ['a habilidade de agir com inteligência e oportunidade para manter o poder', 'a bondade cristã em todas as situações', 'a sorte que ele tem na vida'], 0, 'Virtù é capacidade política, não virtude moral.'],
                ['Maquiavel é considerado fundador da ciência política moderna porque:', ['analisou a política como ela é, separada da moral religiosa', 'defendeu a democracia direta', 'criou a teoria dos três poderes'], 0, 'Seu realismo rompeu com a tradição medieval de pensar o governante ideal.']],
        },
        {
            'id': 'contratualistas', 'icone': '📜',
            'titulo': 'Os contratualistas: Hobbes, Locke e Rousseau',
            'abre': 'Por que obedecemos ao Estado? Os contratualistas imaginaram como seria a vida sem governo (o estado de natureza) e por que as pessoas teriam feito um contrato para criá-lo. Toque em cada pensador.',
            'cena': {'tipo': 'partes', 'titulo': 'Estado de natureza e contrato', 'itens': [
                ['ideia', '📜', 'A ideia de contrato', 'O Estado não vem de Deus nem da força pura: nasce de um <b>acordo</b> (contrato social) entre as pessoas, que saem do <b>estado de natureza</b> para a sociedade civil.'],
                ['hobbes-natureza', '🐺', 'Hobbes: guerra de todos', 'No estado de natureza, todos são iguais e livres, mas vivem com medo: é a "<b>guerra de todos contra todos</b>". "O homem é o lobo do homem."'],
                ['hobbes-estado', '🐉', 'Hobbes: o Leviatã', 'Para ter segurança, as pessoas entregam seus direitos a um soberano com <b>poder absoluto</b>, o Leviatã. Hobbes defende o absolutismo pela razão.'],
                ['locke-natureza', '🌳', 'Locke: direitos naturais', 'No estado de natureza já existem direitos naturais: <b>vida, liberdade e propriedade</b>. O problema é que falta um juiz imparcial.'],
                ['locke-estado', '⚖️', 'Locke: governo limitado', 'O Estado existe para <b>proteger</b> esses direitos. Se o governo os violar, o povo tem <b>direito de resistência</b>. É a base do <b>liberalismo</b>.'],
                ['rousseau-natureza', '🌿', 'Rousseau: o bom selvagem', 'O ser humano nasce bom; a sociedade e a <b>propriedade privada</b> o corrompem e criam a desigualdade.'],
                ['rousseau-estado', '🗳️', 'Rousseau: vontade geral', 'O contrato legítimo cria a <b>soberania popular</b>: as leis devem expressar a <b>vontade geral</b>, o bem comum, e não interesses particulares.']]},
            'blocos': [
                ['Por que imaginar um "estado de natureza"', [
                    'Os <b>contratualistas</b> dos séculos XVII e XVIII não diziam que esse momento existiu de fato. O estado de natureza é uma <b>hipótese</b> para pensar o que o Estado deve fazer e por que ele é legítimo.']],
                ['Três visões diferentes', [
                    '<b>Hobbes</b> (Leviatã, 1651) vê o estado de natureza como medo e guerra; por isso aceita um poder absoluto. <b>Locke</b> (1689) vê direitos naturais que o governo deve proteger; por isso defende um poder limitado e o direito de resistir. <b>Rousseau</b> (Contrato Social, 1762) acha que a sociedade corrompeu o ser humano bom e propõe a <b>soberania do povo</b>.']],
                ['Herança', [
                    'As ideias de Locke inspiraram a Independência dos EUA e o liberalismo; as de Rousseau, a Revolução Francesa e a democracia; as de Hobbes ajudam a pensar o papel do Estado na segurança. Muitas questões do ENEM pedem para comparar os três a partir de trechos curtos.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: do estado de natureza ao Estado', 'passos': [
                [2600, 'Sem governo, cada um faz justiça com as próprias mãos.', '🌳', 'estado de natureza'],
                [2600, 'Há insegurança e conflito.', '⚔️', 'conflito'],
                [2800, 'As pessoas fazem um acordo: o contrato social.', '📜', 'contrato'],
                [2800, 'Nasce o Estado: absoluto (Hobbes), limitado (Locke) ou do povo (Rousseau).', '🏛️', 'Estado']],
                'fecho': 'o contrato social'},
            'enem': [
                '<b>Hobbes</b>: guerra de todos contra todos → soberano absoluto (Leviatã).',
                '<b>Locke</b>: vida, liberdade e propriedade → governo limitado e direito de resistência.',
                '<b>Rousseau</b>: bondade natural, propriedade gera desigualdade → vontade geral.',
                'O estado de natureza é uma <b>hipótese</b>, não um fato histórico.'],
            'perguntas': [
                ['Para Thomas Hobbes, no estado de natureza:', ['há uma guerra de todos contra todos, o que justifica um poder soberano forte', 'os homens são bons e vivem em harmonia', 'já existe um governo democrático'], 0, 'Sem um poder comum, o medo e o conflito dominam.'],
                ['A ideia de que o governo existe para proteger a vida, a liberdade e a propriedade, e pode ser derrubado se as violar, é de:', ['John Locke', 'Thomas Hobbes', 'Maquiavel'], 0, 'Locke defendia o governo limitado e o direito de resistência.']],
        },
        {
            'id': 'marx', 'icone': '⚒️',
            'titulo': 'Marx: trabalho, alienação e ideologia',
            'abre': 'Para Karl Marx, a história é a história da luta de classes, e o capitalismo transforma o trabalho em algo estranho ao próprio trabalhador. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Conceitos de Marx', 'itens': [
                ['materialismo', '🏭', 'Materialismo histórico', 'O modo como a sociedade produz sua vida material (a economia) é a base que influencia a política, o direito e as ideias. Não são as ideias que fazem a história, mas as condições materiais.'],
                ['classes', '⚔️', 'Luta de classes', '"A história de toda sociedade até hoje é a história da luta de classes." No capitalismo: <b>burguesia</b> (dona dos meios de produção) × <b>proletariado</b> (vende a força de trabalho).'],
                ['mais-valia', '💰', 'Mais-valia', 'O trabalhador produz mais valor do que recebe de salário. A diferença, apropriada pelo capitalista, é a <b>mais-valia</b>, fonte do lucro.'],
                ['alienacao', '😶', 'Alienação', 'O trabalhador não controla o que produz, nem como produz; o produto não é dele. O trabalho, que deveria realizá-lo, vira algo estranho e opressor.'],
                ['fetichismo', '🛍️', 'Fetichismo da mercadoria', 'As mercadorias parecem ter valor por si mesmas, escondendo as relações de trabalho e de exploração que as produziram.'],
                ['ideologia', '🎭', 'Ideologia', 'Conjunto de ideias que faz a dominação parecer natural. "As ideias da classe dominante são, em cada época, as ideias dominantes."'],
                ['socialismo', '✊', 'Socialismo e comunismo', 'Marx e Engels propuseram (Manifesto Comunista, 1848) que os trabalhadores superassem o capitalismo, rumo a uma sociedade sem classes. "Proletários de todos os países, uni-vos!"']]},
            'blocos': [
                ['Filosofia para transformar', [
                    'Karl <b>Marx</b> (1818–1883) escreveu com Friedrich <b>Engels</b> o <b>Manifesto Comunista</b> (1848) e depois <b>O Capital</b>. Ele viveu a Revolução Industrial e as péssimas condições dos operários. Disse: "Os filósofos apenas interpretaram o mundo; a questão é <b>transformá-lo</b>."']],
                ['Trabalho e alienação', [
                    'Para Marx, o trabalho é o que nos faz humanos: transformamos a natureza e a nós mesmos. No capitalismo, porém, o operário vende sua força de trabalho, não controla o processo nem o produto e recebe menos do que produz (<b>mais-valia</b>). O trabalho vira <b>alienado</b>.']],
                ['Ideologia', [
                    'A classe que domina a economia também domina a produção das ideias: escola, imprensa, leis e religião tendem a apresentar a ordem social como natural e justa. Essa é a noção marxista de <b>ideologia</b>, muito usada em questões do ENEM sobre meios de comunicação e consumo.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: de onde vem o lucro', 'passos': [
                [2600, 'O operário trabalha 8 horas por dia.', '👷', '8 horas'],
                [2600, 'Em 4 horas, ele já produz o valor do seu salário.', '💵', 'salário'],
                [2800, 'As outras 4 horas produzem valor que fica com o patrão.', '💰', 'mais-valia'],
                [2800, 'Essa mais-valia é a fonte do lucro capitalista.', '🏭', 'lucro']],
                'fecho': 'exploração do trabalho'},
            'enem': [
                '<b>Materialismo histórico</b>: a economia é a base da sociedade.',
                '<b>Mais-valia</b>: valor produzido pelo trabalhador e não pago.',
                '<b>Alienação</b>: o trabalhador não se reconhece no que produz.',
                '<b>Ideologia</b>: ideias que naturalizam a dominação.'],
            'perguntas': [
                ['Para Marx, a mais-valia é:', ['o valor produzido pelo trabalhador além do que recebe de salário, apropriado pelo capitalista', 'o imposto pago ao Estado', 'o salário justo do operário'], 0, 'É a fonte do lucro e da exploração no capitalismo.'],
                ['O conceito marxista de alienação do trabalho indica que:', ['o trabalhador não controla o processo nem o produto do seu trabalho', 'o trabalhador é dono da fábrica', 'o trabalho deixa de existir'], 0, 'O trabalho se torna algo estranho e opressor para quem o realiza.']],
        },
    ],
    'teste': [
        ['A obra O Príncipe, de Maquiavel, tem como tema principal:', ['como conquistar e manter o poder político', 'a existência de Deus', 'o funcionamento da democracia ateniense'], 0, 'Maquiavel analisa a política real e a manutenção do Estado.'],
        ['Na metáfora de Maquiavel, o príncipe deve ser:', ['raposa e leão: esperto e forte', 'apenas um cordeiro', 'um filósofo contemplativo'], 0, 'A raposa evita armadilhas; o leão afugenta os lobos.'],
        ['Para Maquiavel, a fortuna é:', ['o acaso, as circunstâncias que fogem ao controle', 'a riqueza do governante', 'a virtude moral cristã'], 0, 'A virtù do governante enfrenta a fortuna.'],
        ['O conceito de estado de natureza, nos contratualistas, é:', ['uma hipótese para pensar a origem e a legitimidade do Estado', 'um período histórico comprovado', 'o nome de um país'], 0, 'Não se trata necessariamente de um fato histórico.'],
        ['A frase "o homem é o lobo do homem" está associada a:', ['Hobbes', 'Rousseau', 'Locke'], 0, 'Hobbes via o estado de natureza como guerra de todos contra todos.'],
        ['Para Rousseau, a origem da desigualdade entre os homens está:', ['no surgimento da propriedade privada e da sociedade', 'na natureza má do ser humano', 'na vontade de Deus'], 0, 'Para ele, o ser humano nasce bom e é corrompido pela sociedade.'],
        ['A vontade geral, em Rousseau, é:', ['a vontade voltada ao bem comum, base da soberania popular', 'a soma dos interesses particulares de cada um', 'a vontade do rei absoluto'], 0, 'As leis legítimas devem expressar o bem comum.'],
        ['O liberalismo político, que defende direitos naturais e governo limitado, tem como um de seus fundadores:', ['John Locke', 'Thomas Hobbes', 'Karl Marx'], 0, 'Locke defendia vida, liberdade e propriedade como direitos naturais.'],
        ['Para Marx, a história das sociedades é marcada:', ['pela luta de classes', 'pela harmonia entre ricos e pobres', 'apenas pela vontade dos grandes líderes'], 0, 'Burguesia e proletariado são as classes opostas no capitalismo.'],
        ['A frase "as ideias da classe dominante são as ideias dominantes" se relaciona ao conceito de:', ['ideologia', 'maiêutica', 'tábula rasa'], 0, 'Para Marx, a classe que domina a economia domina também as ideias.'],
    ],
}]

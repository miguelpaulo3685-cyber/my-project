# Sociologia, Módulos 4 (Desigualdades) e 5 (Política e cidadania). Ver gerar-aulas.py.
MATERIA = 'Sociologia'
CHAVE = 'sociologia'
ICONE = '👥'

MODULOS = [{
    'id': 'soc4', 'numero': 4, 'nome': 'Desigualdades', 'sobre': 'Estratificação, racismo estrutural e desigualdade de gênero.',
    'aulas': [
        {
            'id': 'estratificacao', 'icone': '🪜',
            'titulo': 'Estratificação e mobilidade social',
            'abre': 'Toda sociedade tem desigualdades, mas umas permitem subir de posição e outras quase não. Toque em cada forma de estratificação.',
            'cena': {'tipo': 'partes', 'titulo': 'Como as sociedades se dividem', 'itens': [
                ['estratificacao', '🪜', 'Estratificação social', 'A divisão da sociedade em camadas (estratos) hierarquizadas, com acesso desigual a riqueza, poder e prestígio.'],
                ['castas', '🕉️', 'Castas', 'Posição definida pelo <b>nascimento</b>, com mobilidade praticamente nula e casamentos dentro do grupo. Exemplo histórico: a Índia (as castas são proibidas por lei desde 1950, mas a discriminação persiste).'],
                ['estamentos', '🏰', 'Estamentos', 'Ordens com direitos e deveres definidos pela tradição e pela lei, como na sociedade feudal (clero, nobreza e servos). Mobilidade muito pequena.'],
                ['classes', '💼', 'Classes sociais', 'Típicas do capitalismo: a posição depende sobretudo da <b>renda</b> e da relação com a produção. Em tese, há mobilidade.'],
                ['mobilidade', '↕️', 'Mobilidade social', 'A mudança de posição na hierarquia. <b>Vertical</b> (subir ou descer) ou <b>horizontal</b> (mudar de ocupação sem mudar de nível). <b>Intergeracional</b>: filhos em posição diferente dos pais.'],
                ['meritocracia', '🏃', 'Meritocracia', 'A ideia de que o sucesso depende só do esforço individual. Sociólogos criticam porque as pessoas não partem do <b>mesmo ponto</b>: herança, escola e contatos pesam muito.'],
                ['brasil', '🇧🇷', 'E no Brasil?', 'O Brasil tem baixa mobilidade social: a posição dos pais influencia muito a dos filhos. É um dos países mais desiguais do mundo.']]},
            'blocos': [
                ['Desigualdade organizada', [
                    'A <b>estratificação social</b> é o modo como a sociedade organiza as desigualdades em camadas. Ela pode ser mais rígida (<b>castas</b> e <b>estamentos</b>, em que o nascimento define quase tudo) ou mais aberta (<b>classes</b>, em que a mobilidade é possível, mas não igual para todos).']],
                ['O mito do ponto de partida igual', [
                    'A <b>meritocracia</b> diz que quem se esforça vence. O esforço importa, mas as pessoas partem de lugares muito diferentes: uma criança de família rica tem escola boa, alimentação, livros, cursos e contatos. Por isso, a origem social ainda pesa muito no destino das pessoas, e o mérito, sozinho, não explica as desigualdades.']],
                ['Políticas para reduzir a desigualdade', [
                    'Educação pública de qualidade, transferência de renda (como o Bolsa Família), salário mínimo e <b>cotas</b> nas universidades são políticas que tentam ampliar a mobilidade e corrigir desigualdades históricas.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a corrida desigual', 'passos': [
                [2600, 'Dois jovens disputam a mesma vaga.', '🏃', 'corrida'],
                [2600, 'Um estudou em escola boa e teve cursinho.', '📚', 'vantagens'],
                [2800, 'O outro trabalhou desde cedo e estudou à noite.', '🌙', 'obstáculos'],
                [2800, 'Os dois se esforçaram, mas não largaram do mesmo ponto.', '⚖️', 'desigualdade']],
                'fecho': 'mérito e origem social'},
            'enem': [
                '<b>Castas</b> (nascimento, sem mobilidade) × <b>estamentos</b> (ordens feudais) × <b>classes</b> (renda, com mobilidade).',
                'Mobilidade <b>vertical</b>, <b>horizontal</b> e <b>intergeracional</b>.',
                'Crítica à <b>meritocracia</b>: pontos de partida desiguais.',
                'Políticas como <b>cotas</b> e transferência de renda.'],
            'perguntas': [
                ['Na sociedade de castas, a posição social é definida:', ['pelo nascimento, com mobilidade praticamente nula', 'pelo mérito individual', 'pela renda do mês'], 0, 'A casta é herdada e quase não permite mudança.'],
                ['Uma crítica sociológica à meritocracia é que ela:', ['ignora que as pessoas partem de condições sociais muito diferentes', 'valoriza demais a origem social', 'proíbe o esforço individual'], 0, 'A origem familiar, a escola e os contatos influenciam muito as oportunidades.']],
        },
        {
            'id': 'racismo-estrutural', 'icone': '✊🏿',
            'titulo': 'Racismo estrutural',
            'abre': 'O racismo não é só a ofensa de uma pessoa contra outra: ele está nas estruturas da sociedade, como no mercado de trabalho, na polícia e na escola. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Racismo estrutural é quando a desigualdade racial está nas instituições e nas relações sociais, e não só em atitudes individuais.', True, 'Verdade. Mesmo sem "intenção", as estruturas produzem desvantagens para pessoas negras.'],
                ['Pretos e pardos são a maioria da população brasileira.', True, 'Verdade. Juntos, são mais da metade da população, segundo o IBGE.'],
                ['As raças humanas existem do ponto de vista biológico e explicam diferenças de inteligência.', False, 'Mito. A genética mostra que não há raças biológicas na espécie humana. A raça é uma construção social, usada para hierarquizar pessoas.'],
                ['No Brasil, o racismo é crime inafiançável e imprescritível.', True, 'Verdade. Está na Constituição de 1988. Em 2023, a injúria racial foi equiparada ao racismo.'],
                ['Jovens negros são as maiores vítimas de homicídio no Brasil.', True, 'Verdade. Os dados do Atlas da Violência mostram que a maioria das vítimas de homicídio é negra.'],
                ['As cotas raciais tiram vagas de quem merece e não têm justificativa.', False, 'Mito. As cotas buscam corrigir desigualdades históricas. Estudos mostram que cotistas têm desempenho semelhante aos demais. O STF as considerou constitucionais em 2012.']]},
            'blocos': [
                ['Raça como construção social', [
                    'Do ponto de vista biológico, não há raças humanas. Mas a ideia de <b>raça</b> foi construída historicamente, sobretudo para justificar a escravidão e o colonialismo, e continua produzindo desigualdades. Por isso a Sociologia fala em raça como <b>categoria social</b>.']],
                ['O que é racismo estrutural', [
                    'O filósofo e jurista <b>Silvio Almeida</b> explica que o racismo é <b>estrutural</b>: faz parte do funcionamento normal da sociedade. Ele aparece nos salários menores, na baixa presença de negros em cargos de poder, na abordagem policial seletiva e na violência. Não depende só de pessoas "más": está nas instituições e nas práticas.']],
                ['Combater o racismo', [
                    'O Brasil criminalizou o racismo, criou as <b>cotas raciais</b> (Lei de Cotas, 2012) e tornou obrigatório o ensino de história africana e afro-brasileira. Para os movimentos negros, é preciso ir além de não ser racista: é preciso ser <b>antirracista</b>, agindo para mudar as estruturas.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: como a desigualdade se reproduz', 'passos': [
                [2600, 'A escravidão acaba sem terra nem escola para os libertos.', '⛓️', 'pós-abolição'],
                [2600, 'Gerações de famílias negras começam com desvantagem.', '🏚️', 'desvantagem'],
                [2800, 'Menos acesso a boas escolas e empregos.', '🏫', 'oportunidades'],
                [2800, 'A desigualdade se reproduz nas instituições até hoje.', '📊', 'estrutural']],
                'fecho': 'racismo estrutural'},
            'enem': [
                '<b>Raça</b> não existe biologicamente: é construção social.',
                '<b>Racismo estrutural</b> (Silvio Almeida): está nas instituições, não só nos indivíduos.',
                'Racismo é crime <b>inafiançável e imprescritível</b> (Constituição de 1988).',
                '<b>Cotas raciais</b>: reparação histórica, constitucionais segundo o STF.'],
            'perguntas': [
                ['O conceito de racismo estrutural indica que:', ['as desigualdades raciais estão presentes nas instituições e no funcionamento da sociedade', 'o racismo é apenas uma atitude individual isolada', 'o racismo acabou com a Lei Áurea'], 0, 'O racismo se reproduz pelas estruturas sociais, mesmo sem intenção individual.'],
                ['Do ponto de vista da genética:', ['não existem raças biológicas na espécie humana', 'as raças explicam diferenças de inteligência', 'cada raça é uma espécie diferente'], 0, 'A raça é uma construção social usada para hierarquizar pessoas.']],
        },
        {
            'id': 'genero', 'icone': '♀️',
            'titulo': 'Gênero e desigualdade',
            'abre': 'Brinquedo de menino, profissão de mulher, quem cuida da casa: muito do que parece "natural" é aprendido. Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Gênero na sociedade', 'itens': [
                ['sexo-genero', '🧬', 'Sexo × gênero', '<b>Sexo</b> se refere a características biológicas. <b>Gênero</b> são os papéis, comportamentos e expectativas que a sociedade associa ao masculino e ao feminino. O gênero é construído socialmente.'],
                ['patriarcado', '👨‍⚖️', 'Patriarcado', 'Organização social em que os homens concentram poder e privilégios, na família, na política e no trabalho.'],
                ['divisao-sexual', '🧹', 'Divisão sexual do trabalho', 'A separação entre trabalho "de homem" (produtivo, pago, fora de casa) e "de mulher" (doméstico, de cuidado, muitas vezes não pago).'],
                ['salarios', '💰', 'Desigualdade salarial', 'No Brasil, as mulheres ganham, em média, cerca de 20% menos que os homens, e ocupam menos cargos de chefia.'],
                ['violencia', '🚨', 'Violência contra a mulher', 'A <b>Lei Maria da Penha</b> (2006) combate a violência doméstica. O <b>feminicídio</b> (assassinato de mulher por ser mulher) é crime específico desde 2015.'],
                ['politica', '🗳️', 'Mulheres na política', 'As mulheres são mais da metade do eleitorado, mas ocupam bem menos cadeiras no Congresso. Há cotas para candidaturas femininas.'],
                ['feminismo', '✊', 'Feminismo', 'Movimento por igualdade de direitos entre homens e mulheres. Conquistou o voto feminino (1932 no Brasil), direitos no trabalho e leis contra a violência.']]},
            'blocos': [
                ['Gênero se aprende', [
                    'Desde a infância, meninos e meninas recebem brinquedos, cores e regras diferentes. A Sociologia mostra que muitas diferenças entre homens e mulheres são <b>construídas socialmente</b>, e não determinadas pela biologia. A frase de Simone de Beauvoir "ninguém nasce mulher: torna-se mulher" resume essa ideia.']],
                ['Desigualdades que persistem', [
                    'Mesmo estudando mais, as mulheres ganham menos, chegam menos a cargos de chefia e fazem a maior parte do <b>trabalho doméstico e de cuidado</b>, que não é pago (a <b>dupla jornada</b>). Mulheres negras enfrentam ao mesmo tempo o racismo e o machismo: é a <b>interseccionalidade</b>.']],
                ['Leis e lutas', [
                    'O movimento <b>feminista</b> conquistou o voto, o direito ao trabalho e ao estudo e leis como a <b>Maria da Penha</b> e a do <b>feminicídio</b>. A violência contra a mulher foi tema da redação do ENEM de 2015, e o trabalho de cuidado, da de 2023.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a dupla jornada', 'passos': [
                [2600, 'Ela trabalha 8 horas fora de casa.', '💼', 'trabalho pago'],
                [2600, 'Volta e cuida da casa e dos filhos.', '🧹', 'trabalho doméstico'],
                [2800, 'Esse trabalho não é pago nem contado como trabalho.', '🙈', 'invisível'],
                [2800, 'Resultado: menos tempo, menos renda, menos descanso.', '⏰', 'dupla jornada']],
                'fecho': 'divisão sexual do trabalho'},
            'enem': [
                '<b>Sexo</b> (biológico) × <b>gênero</b> (construção social).',
                '<b>Divisão sexual do trabalho</b> e <b>dupla jornada</b> (redação 2023).',
                '<b>Lei Maria da Penha</b> (2006) e <b>feminicídio</b> (2015); violência contra a mulher (redação 2015).',
                '<b>Interseccionalidade</b>: gênero + raça + classe.'],
            'perguntas': [
                ['O conceito de gênero, nas Ciências Sociais, refere-se:', ['aos papéis e expectativas construídos socialmente para homens e mulheres', 'apenas às características biológicas', 'a uma classe gramatical'], 0, 'Gênero é construção social; sexo, característica biológica.'],
                ['A Lei Maria da Penha (2006) tem como objetivo:', ['combater a violência doméstica e familiar contra a mulher', 'garantir o voto feminino', 'criar cotas em universidades'], 0, 'A lei criou mecanismos de proteção às mulheres vítimas de violência.']],
        },
    ],
    'teste': [
        ['A sociedade feudal, dividida em clero, nobreza e servos, é um exemplo de estratificação por:', ['estamentos', 'castas', 'classes'], 0, 'Cada ordem tinha direitos e deveres definidos pela tradição.'],
        ['A mobilidade social intergeracional ocorre quando:', ['os filhos ocupam uma posição social diferente da dos pais', 'uma pessoa muda de cidade', 'alguém troca de emprego no mesmo nível'], 0, 'É a comparação entre gerações.'],
        ['O Brasil é considerado um país de baixa mobilidade social porque:', ['a posição social dos pais influencia muito a dos filhos', 'todos têm as mesmas oportunidades', 'não existem classes sociais'], 0, 'A origem familiar pesa muito no destino das pessoas.'],
        ['Para a Sociologia, a raça é:', ['uma construção social usada para hierarquizar pessoas', 'uma divisão biológica comprovada da espécie humana', 'uma escolha individual'], 0, 'Biologicamente não há raças humanas.'],
        ['Segundo a Constituição de 1988, o racismo é crime:', ['inafiançável e imprescritível', 'leve, punido apenas com multa', 'que não existe no Brasil'], 0, 'A Constituição deu tratamento rigoroso ao crime de racismo.'],
        ['A Lei de Cotas (2012) reserva vagas em universidades federais para:', ['estudantes de escola pública, com recortes de renda, raça e deficiência', 'apenas estudantes estrangeiros', 'apenas filhos de professores'], 0, 'É uma política de ação afirmativa.'],
        ['A divisão sexual do trabalho se refere:', ['à separação histórica entre trabalhos considerados masculinos e femininos', 'à divisão do trabalho entre máquinas', 'à divisão entre campo e cidade'], 0, 'As mulheres ficaram associadas ao trabalho doméstico e de cuidado.'],
        ['O feminicídio é:', ['o assassinato de uma mulher por razões ligadas à condição de ser mulher', 'qualquer crime contra a propriedade', 'um tipo de cota política'], 0, 'É crime específico no Código Penal desde 2015.'],
        ['A interseccionalidade é o conceito que analisa:', ['como diferentes opressões, como de raça, gênero e classe, se combinam', 'a divisão das cidades em bairros', 'a história das castas na Índia'], 0, 'Mulheres negras, por exemplo, enfrentam racismo e machismo ao mesmo tempo.'],
        ['Mesmo com mais escolaridade, as mulheres no Brasil ainda:', ['ganham em média menos que os homens', 'ganham sempre mais que os homens', 'são maioria no Congresso'], 0, 'A desigualdade salarial de gênero persiste.'],
    ],
}, {
    'id': 'soc5', 'numero': 5, 'nome': 'Política e cidadania', 'sobre': 'Estado e poder, cidadania e direitos, democracia e movimentos sociais.',
    'aulas': [
        {
            'id': 'estado-poder', 'icone': '🏛️',
            'titulo': 'Estado, poder e democracia',
            'abre': 'O que é o Estado? Por que ele pode cobrar impostos e prender pessoas? E como funciona a democracia? Toque em cada conceito.',
            'cena': {'tipo': 'partes', 'titulo': 'Conceitos de política', 'itens': [
                ['estado', '🏛️', 'Estado', 'Para Weber, é a instituição que detém o <b>monopólio do uso legítimo da força</b> num território. Tem povo, território e governo soberano.'],
                ['governo', '👔', 'Governo × Estado', 'O <b>Estado</b> é permanente; o <b>governo</b> é o grupo que administra o Estado por um período e muda com as eleições.'],
                ['poder', '💪', 'Poder', 'A capacidade de fazer os outros agirem de certo modo, mesmo contra a vontade deles. Pode ser exercido pela força, pela persuasão ou pela autoridade.'],
                ['tres-poderes', '⚖️', 'Três poderes', 'No Brasil: <b>Executivo</b> (governa), <b>Legislativo</b> (faz leis e fiscaliza) e <b>Judiciário</b> (julga). Inspirados em Montesquieu.'],
                ['democracia', '🗳️', 'Democracia representativa', 'O povo elege representantes. Ao lado dela, há mecanismos de <b>democracia direta</b>: plebiscito, referendo e projetos de lei de iniciativa popular.'],
                ['regimes', '🚫', 'Regimes autoritários', 'Concentram poder, limitam liberdades e eleições, censuram e perseguem opositores. Ex.: a ditadura militar brasileira (1964–1985).'],
                ['estado-bem-estar', '🩺', 'Estado de bem-estar social', 'Modelo em que o Estado garante saúde, educação, previdência e proteção social, forte na Europa depois de 1945. O SUS é uma política desse tipo.']]},
            'blocos': [
                ['O que é o Estado', [
                    'O <b>Estado</b> é a organização política que governa um território. Para Max Weber, sua marca é o <b>monopólio da violência legítima</b>: só ele pode usar a força de forma autorizada, por meio da polícia e do Exército. Isso não significa que tudo o que o Estado faz seja justo: a legitimidade depende de leis e de aceitação.']],
                ['Formas de democracia', [
                    'Na <b>democracia representativa</b>, elegemos quem decide por nós. Mas a Constituição de 1988 também prevê formas de participação direta: <b>plebiscito</b> (consulta antes de uma decisão), <b>referendo</b> (consulta depois de uma lei, para aprovar ou não) e leis de <b>iniciativa popular</b>, como a Ficha Limpa (2010).']],
                ['Democracia é mais que votar', [
                    'Uma democracia de verdade exige liberdade de expressão, imprensa livre, alternância no poder, respeito às minorias e participação da sociedade em conselhos, audiências e movimentos. Por isso se fala em <b>democracia participativa</b>.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: plebiscito e referendo', 'passos': [
                [2600, 'Plebiscito: o povo é consultado antes da decisão.', '❓', 'antes'],
                [2600, 'Ex.: em 1993, o Brasil escolheu república e presidencialismo.', '🗳️', '1993'],
                [2800, 'Referendo: o povo aprova ou rejeita uma lei já feita.', '✅', 'depois'],
                [2800, 'Ex.: em 2005, o referendo sobre a venda de armas.', '🔫', '2005']],
                'fecho': 'democracia direta'},
            'enem': [
                'Weber: Estado = <b>monopólio do uso legítimo da força</b>.',
                '<b>Estado</b> (permanente) × <b>governo</b> (temporário).',
                '<b>Plebiscito</b> (antes) × <b>referendo</b> (depois) × <b>iniciativa popular</b>.',
                'Democracia exige direitos, liberdade e participação, não só eleições.'],
            'perguntas': [
                ['Para Max Weber, o Estado moderno se caracteriza:', ['pelo monopólio do uso legítimo da força em um território', 'pela ausência de leis', 'pelo poder absoluto do rei por direito divino'], 0, 'Só o Estado pode usar a força de modo autorizado.'],
                ['Uma consulta popular feita depois da aprovação de uma lei, para que o povo a confirme ou rejeite, é um:', ['referendo', 'plebiscito', 'decreto'], 0, 'O plebiscito acontece antes; o referendo, depois.']],
        },
        {
            'id': 'cidadania-direitos', 'icone': '🪪',
            'titulo': 'Cidadania e direitos',
            'abre': 'Ser cidadão é só votar? O sociólogo T. H. Marshall mostrou que a cidadania é feita de direitos conquistados em etapas. No Brasil, a ordem foi diferente. Arraste a linha do tempo.',
            'cena': {'tipo': 'tempo', 'titulo': 'Direitos no Brasil', 'itens': [
                ['1824', 'Voto censitário', '📜', 'A primeira Constituição só dava voto a homens com renda mínima. A maioria, inclusive os escravizados, não tinha direitos políticos.'],
                ['1888', 'Abolição', '🕊️', 'O fim da escravidão garante a liberdade civil básica, mas sem terra nem políticas para os libertos.'],
                ['1932', 'Voto feminino', '🗳️', 'O Código Eleitoral cria o voto secreto e o voto feminino.'],
                ['1943', 'Direitos sociais (CLT)', '👷', 'A CLT garante direitos trabalhistas, em pleno Estado Novo, uma ditadura: direitos sociais vieram antes de direitos políticos plenos.'],
                ['1964–1985', 'Direitos suspensos', '🚫', 'A ditadura suspende direitos políticos e civis: censura, prisões e fim das eleições diretas para presidente.'],
                ['1988', 'Constituição Cidadã', '📕', 'A Constituição amplia direitos civis, políticos e sociais: voto dos analfabetos, SUS, educação, direitos de indígenas e quilombolas.']]},
            'blocos': [
                ['As três dimensões da cidadania', [
                    'Para o inglês <b>T. H. Marshall</b>, a cidadania tem <b>direitos civis</b> (liberdade, propriedade, ir e vir, igualdade perante a lei), <b>políticos</b> (votar e ser votado) e <b>sociais</b> (saúde, educação, trabalho, previdência). Na Inglaterra, eles vieram nessa ordem: civis (século XVIII), políticos (XIX) e sociais (XX).']],
                ['A "estadania" brasileira', [
                    'O historiador <b>José Murilo de Carvalho</b> mostrou que, no Brasil, a ordem foi <b>invertida</b>: os direitos <b>sociais</b> vieram primeiro, com Vargas e numa ditadura, antes dos direitos políticos e civis plenos. Isso fortaleceu a ideia de que direitos são "dados" pelo Estado, e não conquistados: a "estadania".']],
                ['Cidadania hoje', [
                    'A <b>Constituição de 1988</b> ampliou muito os direitos, mas muitos ainda não chegam a todos: saúde, segurança, moradia e acesso à justiça são desiguais. A cidadania é um processo contínuo, que depende de <b>participação</b> e de cobrança.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a ordem dos direitos', 'passos': [
                [2600, 'Inglaterra (Marshall): primeiro os direitos civis.', '🇬🇧', 'civis'],
                [2600, 'Depois, os políticos; por último, os sociais.', '🗳️', 'políticos → sociais'],
                [2800, 'Brasil: os direitos sociais vêm primeiro, com Vargas.', '🇧🇷', 'sociais primeiro'],
                [2800, 'Os políticos e civis plenos só se firmam em 1988.', '📕', '1988']],
                'fecho': 'cidadania invertida'},
            'enem': [
                'Marshall: direitos <b>civis</b>, <b>políticos</b> e <b>sociais</b>.',
                'No Brasil, a ordem foi <b>invertida</b> (José Murilo de Carvalho).',
                'A <b>CLT</b> veio numa ditadura: direitos sociais antes dos políticos.',
                'A <b>Constituição de 1988</b> como marco da cidadania.'],
            'perguntas': [
                ['Segundo T. H. Marshall, o direito ao voto é um direito:', ['político', 'civil', 'social'], 0, 'Direitos políticos são os de votar e ser votado.'],
                ['Para José Murilo de Carvalho, no Brasil os direitos sociais:', ['vieram antes dos direitos políticos e civis plenos', 'vieram por último, depois de 1988', 'nunca existiram'], 0, 'A CLT, por exemplo, surgiu durante o Estado Novo, uma ditadura.']],
        },
        {
            'id': 'movimentos-sociais', 'icone': '📣',
            'titulo': 'Movimentos sociais',
            'abre': 'Muitos direitos que temos hoje vieram de pessoas organizadas cobrando mudanças. Diga se cada frase é mito ou verdade sobre os movimentos sociais.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Movimentos sociais são ações coletivas organizadas para defender interesses ou mudar a sociedade.', True, 'Verdade. Têm objetivos, identidade e certa continuidade, diferente de um protesto isolado.'],
                ['Movimentos sociais só existem para atrapalhar o trânsito e não conquistam nada.', False, 'Mito. Muitos direitos, como o voto feminino, a abolição e leis ambientais, vieram de pressão dos movimentos.'],
                ['O MST luta pela reforma agrária.', True, 'Verdade. O Movimento dos Trabalhadores Rurais Sem Terra surgiu em 1984.'],
                ['Os "novos movimentos sociais" se organizam em torno de identidades e temas como gênero, raça, meio ambiente e diversidade sexual.', True, 'Verdade. Diferem dos movimentos "clássicos", centrados no trabalho e na classe.'],
                ['As Jornadas de Junho de 2013 começaram com protestos contra o aumento das passagens de ônibus.', True, 'Verdade. Organizadas pelo Movimento Passe Livre, depois se ampliaram para muitas pautas.'],
                ['A internet não tem nenhuma influência sobre os movimentos sociais atuais.', False, 'Mito. As redes sociais ajudam a mobilizar e divulgar causas, mas também espalham desinformação.']]},
            'blocos': [
                ['O que são', [
                    '<b>Movimentos sociais</b> são ações coletivas organizadas que buscam mudanças (ou resistem a elas). Eles reúnem pessoas com uma identidade ou causa comum, cobram o Estado e disputam a opinião pública com passeatas, ocupações, abaixo-assinados e campanhas.']],
                ['Clássicos e novos', [
                    'Os movimentos <b>clássicos</b> giravam em torno do <b>trabalho</b> e das classes (sindicatos, movimento operário, camponeses). Os <b>novos movimentos sociais</b>, desde os anos 1960 e 1970, se organizam por <b>identidade</b> e temas: feminismo, movimento negro, ambientalismo, LGBTQIA+, indígenas.']],
                ['No Brasil', [
                    'Nos anos 1970 e 1980, movimentos de bairro, sindicatos, estudantes e a Igreja ajudaram na redemocratização. Depois, vieram o MST, o movimento negro, os movimentos de moradia (como o MTST) e as manifestações de 2013. As <b>redes sociais</b> mudaram a forma de mobilizar.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: de um problema a uma lei', 'passos': [
                [2600, 'Um grupo enfrenta um problema em comum.', '😟', 'problema'],
                [2600, 'Se organiza e cria uma identidade coletiva.', '🤝', 'organização'],
                [2800, 'Faz protestos, campanhas e pressiona o governo.', '📣', 'pressão'],
                [2800, 'Conquista mudanças, às vezes uma nova lei.', '📜', 'conquista']],
                'fecho': 'ação coletiva'},
            'enem': [
                'Movimentos sociais = <b>ação coletiva organizada</b> por mudanças.',
                '<b>Clássicos</b> (trabalho, classe) × <b>novos</b> (identidade, meio ambiente, gênero, raça).',
                'MST (reforma agrária), MTST (moradia), movimento negro, feminismo.',
                'As <b>Jornadas de Junho de 2013</b> e o papel das redes sociais.'],
            'perguntas': [
                ['Os chamados "novos movimentos sociais" se caracterizam por:', ['organizar-se em torno de identidades e temas como gênero, raça e meio ambiente', 'lutar apenas por salários nas fábricas', 'não ter nenhuma organização'], 0, 'Eles ampliaram as pautas para além do mundo do trabalho.'],
                ['O MST é um movimento social que luta principalmente:', ['pela reforma agrária', 'pela privatização de empresas', 'pelo fim das eleições'], 0, 'O Movimento dos Trabalhadores Rurais Sem Terra surgiu em 1984.']],
        },
    ],
    'teste': [
        ['A diferença entre Estado e governo é que:', ['o Estado é permanente, e o governo é o grupo que o administra por um período', 'os dois são a mesma coisa', 'o governo é permanente, e o Estado muda a cada eleição'], 0, 'Os governos passam; o Estado permanece.'],
        ['No Brasil, o Poder Legislativo tem como função principal:', ['fazer leis e fiscalizar o Executivo', 'julgar os crimes', 'comandar o Exército'], 0, 'O Legislativo é formado pela Câmara e pelo Senado no nível federal.'],
        ['O plebiscito de 1993, em que os brasileiros escolheram a república e o presidencialismo, é um exemplo de:', ['democracia direta', 'ditadura', 'direito social'], 0, 'O povo decidiu diretamente a forma e o sistema de governo.'],
        ['A Lei da Ficha Limpa (2010) surgiu de:', ['um projeto de lei de iniciativa popular', 'um decreto militar', 'uma decisão do papa'], 0, 'Foi proposta com mais de 1,3 milhão de assinaturas.'],
        ['Para T. H. Marshall, o direito à saúde e à educação é um direito:', ['social', 'civil', 'político'], 0, 'Direitos sociais garantem bem-estar básico.'],
        ['O conceito de "estadania", de José Murilo de Carvalho, se refere:', ['à ideia de que os direitos foram concedidos pelo Estado, e não conquistados', 'à cidadania plena de todos os brasileiros', 'a um tipo de Estado europeu'], 0, 'No Brasil, os direitos sociais vieram "de cima", numa ditadura.'],
        ['A Constituição de 1988 é considerada um marco porque:', ['ampliou os direitos civis, políticos e sociais', 'restringiu o voto aos alfabetizados', 'manteve a censura'], 0, 'Ela incluiu o voto dos analfabetos, o SUS e direitos de minorias.'],
        ['Os movimentos sociais podem ser definidos como:', ['ações coletivas organizadas em busca de mudanças sociais', 'partidos políticos no governo', 'empresas privadas'], 0, 'Eles reúnem pessoas em torno de causas e identidades.'],
        ['As Jornadas de Junho de 2013 começaram com protestos:', ['contra o aumento das tarifas de transporte público', 'a favor da ditadura', 'contra o voto feminino'], 0, 'O Movimento Passe Livre organizou os primeiros atos.'],
        ['O movimento operário e os sindicatos são exemplos de movimentos sociais:', ['clássicos, ligados ao trabalho', 'novos, ligados à identidade', 'que não existem mais'], 0, 'Os movimentos clássicos se organizam em torno da classe e do trabalho.'],
    ],
}]

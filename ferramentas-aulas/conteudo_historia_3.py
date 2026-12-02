# História, Módulos 3 (República) e 4 (Ditadura e redemocratização). Ver gerar-aulas.py.
MATERIA = 'História'

MODULOS = [{
    'id': 'his3', 'numero': 3, 'nome': 'República',
    'aulas': [
        {
            'id': 'republica-velha',
            'titulo': 'Primeira República: coronelismo e revoltas',
            'abre': 'A República chegou em 1889 por um golpe militar, sem participação popular. Nas décadas seguintes, quem mandava eram as oligarquias do café e do leite, e o povo respondia com revoltas. Toque em cada peça para entender como o sistema funcionava e quem o enfrentou.',
            'cena': {'tipo': 'partes', 'titulo': 'A República Velha (1889–1930)', 'itens': [
                ['proclamacao', '🎖️', 'Proclamação (1889)', 'Um <b>golpe militar</b> liderado pelo marechal <b>Deodoro da Fonseca</b> derrubou D. Pedro II em 15 de novembro. O povo assistiu "bestializado", como escreveu um jornalista da época.'],
                ['constituicao', '📜', 'Constituição de 1891', 'Criou o <b>presidencialismo</b> e o <b>federalismo</b> (estados com autonomia) e separou Igreja e Estado. O voto era <b>aberto</b>; mulheres, analfabetos e mendigos não votavam.'],
                ['coronelismo', '🤠', 'Coronelismo', 'No interior, o <b>coronel</b> (grande fazendeiro) controlava empregos, terras e a polícia local, e trocava favores por votos.'],
                ['cabresto', '🐴', 'Voto de cabresto', 'Como o voto era aberto, o eleitor votava em quem o coronel mandava, com medo de perder o trabalho ou sofrer violência. Havia também fraudes: o "voto de defunto" e as atas falsas.'],
                ['governadores', '🤝', 'Política dos governadores', 'Criada por Campos Sales: o presidente apoiava os governadores, e os governadores garantiam deputados aliados ao presidente. Uma rede de favores de cima a baixo.'],
                ['cafe-leite', '☕', 'Café com leite', '<b>São Paulo</b> (café) e <b>Minas Gerais</b> (leite e café) revezavam na Presidência na maior parte do período. A política econômica favorecia os cafeicultores.'],
                ['canudos', '⛪', 'Canudos (BA, 1896–1897)', 'Comunidade de sertanejos pobres liderada por <b>Antônio Conselheiro</b>. Acusada de ser monarquista, foi destruída pelo Exército em quatro expedições. Euclides da Cunha narrou a guerra em <b>Os Sertões</b>.'],
                ['contestado', '🌲', 'Contestado (PR/SC, 1912–1916)', 'Camponeses expulsos para a construção de uma ferrovia e pela exploração da madeira se reuniram em torno de líderes religiosos. Também foram massacrados.'],
                ['vacina', '💉', 'Revolta da Vacina (RJ, 1904)', 'A população reagiu à <b>vacinação obrigatória</b> contra a varíola, feita à força, e às demolições de cortiços na reforma urbana do Rio (o "bota-abaixo").'],
                ['chibata', '⚓', 'Revolta da Chibata (RJ, 1910)', 'Marinheiros, em sua maioria negros, liderados por <b>João Cândido</b>, tomaram navios contra os <b>castigos físicos</b> na Marinha, 22 anos depois da abolição.'],
                ['tenentismo', '🪖', 'Tenentismo (anos 1920)', 'Jovens oficiais do Exército se rebelaram contra as oligarquias (Revolta dos 18 do Forte, 1922; <b>Coluna Prestes</b>, 1925–1927), pedindo voto secreto e moralização política.']]},
            'blocos': [
                ['Da espada às oligarquias', [
                    'Os primeiros presidentes foram militares, Deodoro e Floriano Peixoto: a <b>República da Espada</b>. A partir de 1894, assumiram civis ligados aos cafeicultores: começava a <b>República Oligárquica</b>, controlada pelas elites agrárias.']],
                ['Como o poder se mantinha', [
                    'O sistema funcionava como uma escada: o <b>coronel</b> garantia os votos no município, o <b>governador</b> garantia os deputados no estado e o <b>presidente</b> retribuía com verbas e cargos. Com voto aberto e fraudes, a oposição quase nunca vencia.']],
                ['O povo não ficou parado', [
                    'No campo, movimentos como <b>Canudos</b> e o <b>Contestado</b> misturavam religiosidade popular e luta por terra. Nas cidades, houve a Revolta da Vacina, a Revolta da Chibata e as <b>greves operárias</b>, como a greve geral de 1917, organizada por anarquistas e imigrantes.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: a escada de favores da República Velha', 'passos': [
                [2600, 'O coronel garante os votos da sua região, no voto aberto.', '🤠', 'coronel'],
                [2600, 'O governador reúne os votos dos coronéis e elege deputados aliados.', '🏛️', 'governador'],
                [2600, 'O presidente recebe apoio no Congresso e devolve verbas e cargos.', '🤝', 'presidente'],
                [2800, 'São Paulo e Minas revezam na Presidência: a política do café com leite.', '☕', 'café com leite']],
                'fecho': 'poder das oligarquias'},
            'enem': [
                'O voto era <b>aberto</b>, e é isso que torna possível o voto de cabresto. O voto secreto só veio em 1932.',
                'O ENEM gosta de <b>Canudos</b>: o governo e a imprensa viam a comunidade como ameaça monarquista, mas era uma reação à miséria do sertão.',
                'Na <b>Revolta da Vacina</b>, o problema não era só a vacina, mas a forma autoritária da campanha e as demolições que expulsaram os pobres do centro.',
                'A <b>Revolta da Chibata</b> mostra a permanência do tratamento herdado da escravidão.'],
            'perguntas': [
                ['O voto de cabresto, na Primeira República, era possível principalmente porque:', ['o voto era aberto e os coronéis controlavam o trabalho e a segurança local', 'o voto era secreto e eletrônico', 'as mulheres eram obrigadas a votar'], 0, 'Com o voto aberto, o coronel sabia em quem cada um votava e podia punir quem desobedecesse.'],
                ['O movimento de Canudos (1896–1897) foi:', ['uma revolta de marinheiros contra castigos físicos', 'uma comunidade de sertanejos pobres liderada por Antônio Conselheiro e destruída pelo Exército', 'uma greve de operários imigrantes em São Paulo'], 1, 'Canudos reuniu milhares de sertanejos no interior da Bahia e foi arrasado pelo Exército em 1897.']],
        },
        {
            'id': 'era-vargas',
            'titulo': 'Era Vargas',
            'abre': 'Getúlio Vargas governou o Brasil por 15 anos seguidos, entre 1930 e 1945: primeiro em governo provisório, depois eleito pelo Congresso e por fim como ditador. Arraste a linha do tempo e veja como ele criou leis trabalhistas e indústrias ao mesmo tempo em que censurava e perseguia opositores.',
            'cena': {'tipo': 'tempo', 'titulo': 'De 1930 a 1945', 'itens': [
                ['1930', 'Revolução de 1930', '🔫', 'São Paulo rompe o café com leite e indica Júlio Prestes. Minas, Rio Grande do Sul e Paraíba formam a <b>Aliança Liberal</b>, com Vargas. Depois da derrota nas urnas e do assassinato de João Pessoa, um movimento armado leva Vargas ao poder.'],
                ['1932', 'Voto feminino e secreto', '🗳️', 'O novo <b>Código Eleitoral</b> cria o voto <b>secreto</b> e o voto <b>feminino</b>. No mesmo ano, São Paulo se rebela na <b>Revolução Constitucionalista</b>, pedindo uma Constituição, e é derrotado.'],
                ['1934', 'Constituição de 1934', '📜', 'Uma nova Constituição incorpora direitos trabalhistas e o voto feminino. Vargas é eleito presidente pelo Congresso.'],
                ['1935', 'Intentona Comunista', '⭐', 'Militares ligados à <b>Aliança Nacional Libertadora</b> e aos comunistas tentam um levante. A revolta fracassa e serve de pretexto para endurecer o governo.'],
                ['1937', 'Estado Novo', '🚫', 'Usando um plano falso de golpe comunista (o <b>Plano Cohen</b>), Vargas fecha o Congresso e impõe uma ditadura. O <b>DIP</b> controla a imprensa e faz a propaganda do governo.'],
                ['1943', 'CLT', '👷', 'A <b>Consolidação das Leis do Trabalho</b> reúne as leis trabalhistas: carteira assinada, jornada de 8 horas, férias e salário mínimo (criado em 1940).'],
                ['1945', 'Fim do Estado Novo', '🔚', 'Com o fim da Segunda Guerra e a vitória das democracias, cresce a pressão por eleições. Vargas é deposto pelos militares em outubro.']]},
            'blocos': [
                ['O "pai dos pobres"', [
                    'Vargas criou o <b>Ministério do Trabalho</b>, o salário mínimo e a <b>CLT</b>. Os trabalhadores ganharam direitos, mas os <b>sindicatos</b> passaram a depender do Estado: só funcionavam com autorização e sob controle do governo. Esse jeito de governar, com um líder carismático falando direto às massas, é chamado de <b>populismo</b>.']],
                ['A indústria nasce pelas mãos do Estado', [
                    'Depois da <b>crise de 1929</b>, o café despencou e o governo passou a incentivar a indústria. Foram criadas a <b>Companhia Siderúrgica Nacional</b> (Volta Redonda) e a <b>Vale do Rio Doce</b>, e o Estado investiu em aço, energia e minérios.']],
                ['Uma ditadura que lutou contra o fascismo', [
                    'O Estado Novo tinha censura, polícia política, prisões e tortura de opositores, e lembrava os regimes fascistas da Europa. Mesmo assim, em <b>1942</b> o Brasil entrou na Segunda Guerra ao lado dos <b>Aliados</b> e mandou a <b>FEB</b> lutar na Itália. Essa contradição, uma ditadura combatendo ditaduras, ajudou a derrubar Vargas em 1945.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: da crise de 1929 ao Estado Novo', 'passos': [
                [2600, 'A crise de 1929 derruba o preço do café.', '📉', '1929'],
                [2600, 'As oligarquias rompem entre si, e a Revolução de 1930 leva Vargas ao poder.', '🔫', '1930'],
                [2800, 'O governo investe na indústria e cria leis trabalhistas.', '🏭', 'indústria'],
                [2800, 'Em 1937, Vargas fecha o Congresso e governa como ditador.', '🚫', 'Estado Novo']],
                'fecho': 'direitos + controle'},
            'enem': [
                'A contradição mais cobrada: <b>direitos trabalhistas</b> com <b>controle dos sindicatos</b> pelo Estado.',
                'O <b>voto feminino</b> e o <b>voto secreto</b> são de 1932.',
                'O <b>DIP</b> (Departamento de Imprensa e Propaganda) aparece em questões sobre propaganda, rádio e censura.',
                'A <b>Revolução Constitucionalista de 1932</b> foi de São Paulo contra o governo provisório de Vargas.'],
            'perguntas': [
                ['A Consolidação das Leis do Trabalho (CLT), de 1943:', ['reuniu as leis trabalhistas, como carteira assinada e férias', 'acabou com o salário mínimo', 'deu liberdade total aos sindicatos, sem controle do Estado'], 0, 'A CLT juntou as leis trabalhistas criadas desde 1930. Os sindicatos, porém, ficaram atrelados ao Estado.'],
                ['O Estado Novo (1937–1945) se caracterizou por:', ['eleições livres e imprensa sem censura', 'centralização do poder, censura e perseguição a opositores', 'um governo parlamentarista'], 1, 'Vargas fechou o Congresso, governou por decretos e usou o DIP para censurar e fazer propaganda.']],
        },
        {
            'id': 'republica-1945-1964',
            'titulo': 'Democracia de 1945 a 1964',
            'abre': 'Entre o fim do Estado Novo e o golpe de 1964, o Brasil viveu quase 20 anos de democracia, com eleições, crescimento e muita instabilidade. Toque em cada presidente para ver o que marcou cada governo.',
            'cena': {'tipo': 'partes', 'titulo': 'Os presidentes de 1946 a 1964', 'itens': [
                ['dutra', '🎖️', 'Dutra (1946–1951)', 'Eleito após a queda de Vargas. Promulgou a <b>Constituição de 1946</b>, democrática, colocou o Partido Comunista na ilegalidade e alinhou o Brasil aos <b>EUA</b> no começo da Guerra Fria.'],
                ['vargas', '🛢️', 'Vargas eleito (1951–1954)', 'Voltou pelo voto, com discurso <b>nacionalista</b>. Criou a <b>Petrobras</b> (1953), depois da campanha "<b>O petróleo é nosso</b>". Sob forte oposição e com uma crise política, suicidou-se em agosto de 1954, deixando a carta-testamento.'],
                ['jk', '🏗️', 'Juscelino Kubitschek (1956–1961)', 'Plano de Metas, "<b>50 anos em 5</b>": estradas, energia e indústria automobilística, com muito <b>capital estrangeiro</b>. Construiu <b>Brasília</b> (1960). Deixou inflação e dívida externa altas.'],
                ['janio', '🧹', 'Jânio Quadros (1961)', 'Eleito com a vassoura como símbolo ("varrer a corrupção"). Ficou só sete meses e <b>renunciou</b> em agosto de 1961, abrindo uma crise.'],
                ['jango', '🌾', 'João Goulart (1961–1964)', 'O vice Jango assumiu sob desconfiança dos militares. Primeiro com <b>parlamentarismo</b> (1961–1963) e depois com poderes plenos, defendeu as <b>reformas de base</b>, como a reforma agrária. Foi derrubado pelo golpe de 1964.']]},
            'blocos': [
                ['Uma democracia com limites', [
                    'A Constituição de 1946 garantiu eleições diretas para presidente, mas os <b>analfabetos</b> (boa parte da população) não votavam, e o Partido Comunista foi proibido em 1947. Os grandes partidos eram o PSD e o PTB, herdeiros de Vargas, e a UDN, de oposição.']],
                ['Crescer a qualquer custo', [
                    'O período foi de <b>nacional-desenvolvimentismo</b>: industrializar o país com o Estado à frente. Vargas apostou em empresas estatais (Petrobras); JK abriu as portas às <b>multinacionais</b>, sobretudo montadoras de carros. O país cresceu e se urbanizou rápido, mas a inflação e a dívida também.']],
                ['A crise que levou ao golpe', [
                    'A renúncia de Jânio deixou o poder com Jango, visto pelos militares e pela direita como próximo dos comunistas. A <b>Campanha da Legalidade</b>, liderada por Leonel Brizola, garantiu a posse, mas com parlamentarismo. Em 1963, um plebiscito devolveu o presidencialismo. As <b>reformas de base</b> e a polarização da Guerra Fria levaram ao golpe de 1964.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: o Plano de Metas de JK', 'passos': [
                [2600, 'JK lança o Plano de Metas: 50 anos de progresso em 5.', '🏗️', 'Plano de Metas'],
                [2600, 'Chegam montadoras estrangeiras e são abertas estradas.', '🚗', 'indústria'],
                [2600, 'Brasília é inaugurada em 1960, no Planalto Central.', '🏛️', 'Brasília'],
                [2800, 'A conta vem depois: inflação alta e dívida externa.', '💸', 'inflação']],
                'fecho': 'crescimento com endividamento'},
            'enem': [
                '<b>Vargas</b> (estatais, nacionalismo) e <b>JK</b> (capital estrangeiro) desenvolveram o país de jeitos diferentes. O ENEM compara os dois.',
                'A campanha "<b>O petróleo é nosso</b>" e a criação da <b>Petrobras</b> (1953) são do segundo governo Vargas.',
                'Lembre do <b>parlamentarismo</b> de 1961 a 1963: foi a saída negociada para Jango tomar posse.',
                '<b>Reformas de base</b>: agrária, urbana, educacional e eleitoral, como o voto dos analfabetos.'],
            'perguntas': [
                ['A Petrobras foi criada em 1953, no governo de:', ['Juscelino Kubitschek, com capital estrangeiro', 'Getúlio Vargas, depois da campanha "O petróleo é nosso"', 'Eurico Gaspar Dutra, alinhado ao Partido Comunista'], 1, 'A Petrobras nasceu do nacionalismo do segundo governo Vargas e da mobilização popular "O petróleo é nosso".'],
                ['O Plano de Metas de Juscelino Kubitschek é associado a:', ['crescimento industrial com capital estrangeiro, inflação e aumento da dívida', 'reforma agrária ampla e distribuição de terras', 'fechamento da economia a empresas estrangeiras'], 0, 'JK acelerou a industrialização abrindo espaço às multinacionais, mas deixou inflação e dívida externa altas.']],
        },
    ],
    'teste': [
        ['A Proclamação da República, em 1889, foi:', ['resultado de uma grande revolta popular', 'um golpe militar liderado por Deodoro da Fonseca, com pouca participação popular', 'uma decisão tomada em plebiscito'], 1, 'Foi um golpe militar. Um jornalista escreveu que o povo assistiu "bestializado".'],
        ['A política do café com leite consistia:', ['no revezamento entre São Paulo e Minas Gerais na Presidência', 'na exportação de café e leite para a Europa', 'na aliança entre operários e camponeses'], 0, 'As oligarquias paulista e mineira se alternavam no poder federal na maior parte da Primeira República.'],
        ['A Revolta da Chibata (1910) foi um protesto de:', ['marinheiros contra os castigos físicos na Marinha', 'sertanejos contra a construção de uma ferrovia', 'cafeicultores contra os impostos'], 0, 'Liderados por João Cândido, os marinheiros tomaram navios no Rio de Janeiro para acabar com as chibatadas.'],
        ['A Revolta da Vacina (1904) foi motivada, entre outros fatores:', ['pela proibição de vacinas no Brasil', 'pela vacinação obrigatória feita de forma autoritária e pelas demolições de cortiços', 'pela abolição da escravidão'], 1, 'A campanha de Oswaldo Cruz invadia casas para vacinar à força, junto com a reforma urbana que expulsou os pobres do centro.'],
        ['A Revolução de 1930:', ['manteve o café com leite', 'pôs fim à Primeira República e levou Getúlio Vargas ao poder', 'restaurou a monarquia'], 1, 'O movimento armado da Aliança Liberal derrubou o governo e colocou Vargas na Presidência.'],
        ['O voto feminino foi garantido no Brasil em:', ['1889', '1932', '1988'], 1, 'O Código Eleitoral de 1932 criou o voto secreto e o voto feminino.'],
        ['Uma contradição da política trabalhista de Vargas é que:', ['os trabalhadores ganharam direitos, mas os sindicatos ficaram sob controle do Estado', 'os direitos só valiam para os fazendeiros', 'o salário mínimo foi extinto'], 0, 'Vargas concedeu direitos como a CLT, mas exigia que os sindicatos fossem autorizados e controlados pelo governo.'],
        ['O Departamento de Imprensa e Propaganda (DIP), no Estado Novo, servia para:', ['garantir a liberdade de imprensa', 'censurar meios de comunicação e fazer propaganda do governo', 'organizar as eleições'], 1, 'O DIP controlava jornais, rádio e cinema e construía a imagem de Vargas como "pai dos pobres".'],
        ['O governo de Juscelino Kubitschek é lembrado pelo slogan:', ['"O petróleo é nosso"', '"50 anos em 5"', '"Brasil, ame-o ou deixe-o"'], 1, 'O Plano de Metas prometia 50 anos de progresso em 5 de governo.'],
        ['As reformas de base defendidas por João Goulart incluíam:', ['a reforma agrária', 'o fim do voto feminino', 'a volta da monarquia'], 0, 'Jango defendia reforma agrária, urbana, educacional e eleitoral, o que assustou proprietários e militares.'],
    ],
}, {
    'id': 'his4', 'numero': 4, 'nome': 'Ditadura e redemocratização',
    'aulas': [
        {
            'id': 'golpe-64',
            'titulo': 'O golpe de 1964',
            'abre': 'Em 1º de abril de 1964, um presidente eleito foi derrubado pelos militares, com apoio de setores civis e dos Estados Unidos. Arraste a linha do tempo e acompanhe as semanas que levaram à ditadura que duraria 21 anos.',
            'cena': {'tipo': 'tempo', 'titulo': 'Rumo ao golpe', 'itens': [
                ['1959', 'Revolução Cubana', '🇨🇺', 'Em plena Guerra Fria, Cuba vira socialista. O medo de "outra Cuba" na América Latina cresce entre militares, empresários e o governo dos EUA.'],
                ['1961', 'Renúncia e Legalidade', '📻', 'Jânio renuncia. Militares tentam impedir a posse do vice, Jango. A <b>Campanha da Legalidade</b> garante a posse, mas com parlamentarismo.'],
                ['1963', 'Volta do presidencialismo', '🗳️', 'Um plebiscito devolve o presidencialismo. Jango passa a defender as <b>reformas de base</b>, e a polarização aumenta.'],
                ['13/03/1964', 'Comício da Central', '🎤', 'Em um grande comício no Rio, Jango anuncia desapropriações de terras e a nacionalização de refinarias.'],
                ['19/03/1964', 'Marcha da Família', '✝️', 'A <b>Marcha da Família com Deus pela Liberdade</b> reúne milhares em São Paulo contra o governo e o "perigo comunista".'],
                ['31/03/1964', 'O golpe', '🪖', 'Tropas saem de Minas Gerais rumo ao Rio. Em 1º de abril, Jango perde o apoio militar e deixa Brasília. O Congresso declara vaga a Presidência.'],
                ['09/04/1964', 'AI-1', '📕', 'O primeiro <b>Ato Institucional</b> dá poderes ao novo regime para cassar mandatos e suspender direitos políticos. O marechal <b>Castelo Branco</b> é escolhido presidente.']]},
            'blocos': [
                ['O contexto da Guerra Fria', [
                    'O mundo estava dividido entre EUA e URSS. Para os militares brasileiros, formados na <b>Doutrina de Segurança Nacional</b>, o inimigo era interno: o "comunismo". As reformas de Jango, como a reforma agrária, foram vistas por muitos como ameaça.']],
                ['Quem apoiou', [
                    'O golpe foi <b>civil-militar</b>: além das Forças Armadas, teve apoio de grandes empresários, de parte da classe média, de setores da Igreja, de governadores (como os de Minas, São Paulo e Guanabara) e de grandes jornais. Os <b>EUA</b> apoiaram e chegaram a deixar navios de prontidão (a operação Brother Sam).']],
                ['Golpe ou "revolução"?', [
                    'Os militares chamavam o movimento de "Revolução de 1964". Hoje os historiadores falam em <b>golpe</b>, porque um presidente eleito foi derrubado à força, rompendo a ordem constitucional. Essa disputa de memória aparece bastante no ENEM.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: do medo do comunismo ao golpe', 'passos': [
                [2600, 'Guerra Fria: o medo de "outra Cuba" se espalha.', '🌎', 'Guerra Fria'],
                [2600, 'Jango defende as reformas de base, como a reforma agrária.', '🌾', 'reformas'],
                [2800, 'Militares, empresários, parte da classe média e os EUA se unem contra o governo.', '🤝', 'oposição'],
                [2800, 'Em 1º de abril de 1964, Jango é derrubado.', '🪖', 'golpe']],
                'fecho': 'golpe civil-militar'},
            'enem': [
                'Use a expressão <b>golpe civil-militar</b>: o ENEM destaca a participação de setores civis.',
                'Os <b>Atos Institucionais</b> (AI) eram decretos acima da Constituição. O AI-1 permitiu as primeiras cassações.',
                'Questões trazem textos de jornais de 1964 que apoiavam o golpe: identifique o ponto de vista de quem escreve.',
                'O golpe se insere no contexto das <b>ditaduras latino-americanas</b> apoiadas pelos EUA (Chile, Argentina, Uruguai).'],
            'perguntas': [
                ['O golpe de 1964 é chamado de civil-militar porque:', ['foi decidido em uma eleição', 'teve apoio de setores civis, como empresários, parte da imprensa e da classe média', 'foi liderado apenas por civis, sem militares'], 1, 'As Forças Armadas lideraram, mas empresários, políticos, parte da Igreja e da imprensa apoiaram a derrubada de Jango.'],
                ['As reformas de base defendidas por João Goulart foram vistas por seus opositores como:', ['uma ameaça ligada ao "perigo comunista"', 'uma proposta para aumentar o poder dos latifundiários', 'uma forma de restaurar a monarquia'], 0, 'No clima da Guerra Fria, propostas como a reforma agrária eram associadas ao comunismo por militares e conservadores.']],
        },
        {
            'id': 'ditadura-repressao',
            'titulo': 'Repressão, censura e resistência',
            'abre': 'De 1964 a 1985, os presidentes foram generais, escolhidos sem voto popular. Houve censura, tortura e mortes, mas também resistência, nas ruas, nas universidades e nas músicas. Toque em cada peça para entender os chamados "anos de chumbo".',
            'cena': {'tipo': 'partes', 'titulo': 'Por dentro da ditadura', 'itens': [
                ['bipartidarismo', '⚖️', 'Bipartidarismo (1965)', 'O <b>AI-2</b> extinguiu os partidos. Só podiam existir a <b>ARENA</b>, do governo, e o <b>MDB</b>, de oposição permitida. As eleições para presidente passaram a ser indiretas.'],
                ['ai5', '📕', 'AI-5 (1968)', 'O mais duro dos Atos Institucionais: permitiu <b>fechar o Congresso</b>, cassar mandatos e <b>suspender o habeas corpus</b> para crimes políticos. Abriu os anos de chumbo.'],
                ['censura', '✂️', 'Censura', 'Jornais, livros, peças, filmes e músicas eram vigiados. Alguns jornais publicavam receitas de bolo ou poemas no lugar das notícias cortadas.'],
                ['tortura', '⛓️', 'DOI-CODI e tortura', 'Órgãos de repressão prenderam, torturaram e mataram opositores. A <b>Comissão Nacional da Verdade</b> (2014) reconheceu 434 mortos e desaparecidos políticos.'],
                ['estudantes', '🎓', 'Movimento estudantil', 'A morte do estudante <b>Edson Luís</b> pela polícia, em 1968, gerou protestos como a <b>Passeata dos Cem Mil</b>, no Rio.'],
                ['musica', '🎸', 'MPB e festivais', 'Artistas usavam <b>metáforas</b> para driblar a censura: "Cálice", de Chico Buarque e Milton Nascimento; "Pra não dizer que não falei das flores", de Geraldo Vandré. Caetano e Gil foram presos e exilados.'],
                ['luta-armada', '🌳', 'Luta armada', 'Alguns grupos de esquerda optaram pela guerrilha, com sequestros de embaixadores e a <b>Guerrilha do Araguaia</b>. Foram duramente reprimidos.'],
                ['milagre', '📈', 'Milagre econômico (1968–1973)', 'A economia cresceu mais de 10% ao ano, com grandes obras (Transamazônica, Ponte Rio–Niterói), mas com <b>concentração de renda</b> e aumento da <b>dívida externa</b>.'],
                ['ufanismo', '🏆', 'Propaganda e ufanismo', 'Slogans como "<b>Brasil, ame-o ou deixe-o</b>" e o uso da Copa de 1970 criavam um clima de otimismo e escondiam a repressão.']]},
            'blocos': [
                ['O regime endurece', [
                    'Os militares governaram por meio de <b>Atos Institucionais</b>, decretos acima da Constituição. Em 1968, com protestos estudantis e greves, veio o <b>AI-5</b>. Os anos seguintes, sobretudo no governo Médici (1969–1974), foram os de maior repressão.']],
                ['O "bolo" que não foi dividido', [
                    'O <b>milagre econômico</b> foi financiado com empréstimos externos. O ministro Delfim Netto dizia que era preciso "fazer o bolo crescer para depois dividir". O bolo cresceu, mas a desigualdade aumentou, e a dívida explodiu quando os juros subiram no fim dos anos 1970.']],
                ['Resistir de muitos jeitos', [
                    'Houve resistência nas universidades, na imprensa alternativa (como O Pasquim), na Igreja ligada aos direitos humanos, nos sindicatos e na arte. As canções com duplo sentido são uma das fontes favoritas do ENEM para falar do período.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: do AI-5 à resistência artística', 'passos': [
                [2600, 'Dezembro de 1968: o AI-5 fecha o Congresso e suspende o habeas corpus.', '📕', 'AI-5'],
                [2600, 'A censura corta notícias, peças e canções.', '✂️', 'censura'],
                [2800, 'Artistas escrevem com metáforas para dizer o que não podia ser dito.', '🎸', 'metáforas'],
                [2800, 'Canções como "Cálice" viram símbolos da resistência.', '🎤', 'resistência']],
                'fecho': 'arte contra a censura'},
            'enem': [
                'Leia as letras de música com atenção: "Cálice" soa como "<b>cale-se</b>". O ENEM adora esse tipo de duplo sentido.',
                'O <b>AI-5</b> é o marco do endurecimento. Saiba o que ele permitia: fechar o Congresso e suspender o habeas corpus para crimes políticos.',
                'O <b>milagre econômico</b> teve crescimento alto com concentração de renda e endividamento.',
                'A <b>Comissão Nacional da Verdade</b> e o direito à memória aparecem em questões atuais.'],
            'perguntas': [
                ['O Ato Institucional nº 5 (AI-5), de 1968, permitiu ao governo:', ['convocar eleições diretas para presidente', 'fechar o Congresso e suspender o habeas corpus para crimes políticos', 'acabar com a censura'], 1, 'O AI-5 deu poderes quase ilimitados ao presidente e marcou o período mais repressivo da ditadura.'],
                ['O chamado milagre econômico (1968–1973) se caracterizou por:', ['crescimento alto, concentração de renda e aumento da dívida externa', 'redução da desigualdade e fim da dívida', 'estagnação da economia e queda da indústria'], 0, 'A economia cresceu muito, mas os ganhos ficaram concentrados e o país se endividou.']],
            'nota': 'O número de 434 mortos e desaparecidos é o reconhecido pela Comissão Nacional da Verdade (2014); estudos sobre camponeses e indígenas apontam vítimas a mais.',
        },
        {
            'id': 'redemocratizacao',
            'titulo': 'Diretas Já e a Constituição de 1988',
            'abre': 'A volta da democracia foi lenta: começou com uma abertura controlada pelos próprios militares e terminou com milhões nas ruas e uma nova Constituição. Arraste a linha do tempo de 1974 a 1988.',
            'cena': {'tipo': 'tempo', 'titulo': 'A volta da democracia', 'itens': [
                ['1974', 'Abertura de Geisel', '🔓', 'O general <b>Geisel</b> anuncia uma abertura "<b>lenta, gradual e segura</b>". No mesmo ano, o MDB tem uma grande vitória nas eleições para o Senado.'],
                ['1975', 'Morte de Herzog', '🕯️', 'O jornalista <b>Vladimir Herzog</b> é morto sob tortura no DOI-CODI de São Paulo. O culto ecumênico em sua memória vira um ato contra a ditadura.'],
                ['1978', 'Greves do ABC', '🔧', 'Metalúrgicos do ABC paulista, liderados por <b>Lula</b>, fazem greves que desafiam o regime. O AI-5 deixa de valer no fim do ano.'],
                ['1979', 'Anistia', '🕊️', 'A <b>Lei da Anistia</b> permite a volta dos exilados e liberta presos políticos, mas também perdoa os agentes do Estado que torturaram. O bipartidarismo acaba.'],
                ['1984', 'Diretas Já', '📣', 'Milhões vão às ruas pela eleição direta para presidente. A emenda <b>Dante de Oliveira</b> é <b>rejeitada</b> no Congresso por falta de votos.'],
                ['1985', 'Tancredo e Sarney', '🏛️', 'O Colégio Eleitoral elege <b>Tancredo Neves</b>, o primeiro civil desde 1964. Ele adoece e morre antes da posse, e assume o vice, <b>José Sarney</b>.'],
                ['1988', 'Constituição Cidadã', '📜', 'Em 5 de outubro, é promulgada a nova Constituição, chamada por Ulysses Guimarães de "<b>Constituição Cidadã</b>".']]},
            'blocos': [
                ['Por que o regime abriu', [
                    'Os <b>choques do petróleo</b> (1973 e 1979) acabaram com o milagre: vieram inflação alta e uma <b>dívida externa</b> enorme. Com a economia em crise, a oposição cresceu, e os militares preferiram uma saída controlada, que os protegesse.']],
                ['A sociedade se reorganiza', [
                    'OAB, CNBB (a conferência dos bispos), a UNE, os novos sindicatos e os movimentos de bairro e de mulheres ganharam força. As <b>Diretas Já</b> reuniram partidos de oposição, artistas e multidões. A emenda foi derrotada, mas o regime estava sem apoio.']],
                ['O que a Constituição de 1988 garantiu', [
                    'Voto direto, voto facultativo para <b>analfabetos</b> e para jovens de <b>16 e 17 anos</b>, o <b>SUS</b>, direitos trabalhistas e sociais, o <b>racismo</b> como crime inafiançável e imprescritível, a <b>demarcação de terras indígenas</b> e o direito às terras dos <b>quilombolas</b>. É a base da democracia brasileira atual.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: da crise do milagre à Constituição', 'passos': [
                [2600, 'Os choques do petróleo acabam com o milagre: inflação e dívida.', '🛢️', 'crise'],
                [2600, 'Geisel começa uma abertura lenta e controlada.', '🔓', 'abertura'],
                [2800, 'Milhões vão às ruas pelas Diretas Já.', '📣', 'Diretas Já'],
                [2800, 'Em 1988, a Constituição Cidadã é promulgada.', '📜', '1988']],
                'fecho': 'redemocratização'},
            'enem': [
                'As <b>Diretas Já</b> foram derrotadas no Congresso: o primeiro presidente civil foi eleito <b>indiretamente</b>. A primeira eleição direta foi em 1989.',
                'A <b>Lei da Anistia</b> (1979) é polêmica porque também beneficiou torturadores.',
                'A Constituição de 1988 aparece muito em questões sobre <b>direitos</b>: saúde, educação, indígenas, quilombolas e combate ao racismo.',
                'A abertura foi "<b>lenta, gradual e segura</b>": controlada pelos próprios militares.'],
            'perguntas': [
                ['O movimento das Diretas Já (1984) defendia:', ['a volta da monarquia', 'eleições diretas para presidente', 'a continuidade do bipartidarismo'], 1, 'As Diretas Já pediam a aprovação da emenda Dante de Oliveira, que foi rejeitada no Congresso.'],
                ['Entre as conquistas da Constituição de 1988 está:', ['a criação do SUS e a definição do racismo como crime inafiançável', 'o fim do voto feminino', 'a volta do voto aberto'], 0, 'A Constituição Cidadã ampliou direitos sociais, criou o SUS e tornou o racismo crime inafiançável e imprescritível.']],
        },
    ],
    'teste': [
        ['O golpe de 1964 ocorreu no contexto:', ['da Guerra Fria e do medo do comunismo na América Latina', 'da Primeira Guerra Mundial', 'da Independência do Brasil'], 0, 'A Revolução Cubana e a polarização entre EUA e URSS alimentaram o medo do comunismo entre militares e conservadores.'],
        ['A Marcha da Família com Deus pela Liberdade (março de 1964) foi:', ['um protesto a favor de Jango e das reformas', 'uma manifestação contra o governo de Jango e o "perigo comunista"', 'uma campanha pelas Diretas Já'], 1, 'A marcha reuniu setores conservadores e da classe média em São Paulo, dias antes do golpe.'],
        ['Os Atos Institucionais da ditadura eram:', ['leis aprovadas por plebiscito', 'decretos do governo militar colocados acima da Constituição', 'acordos internacionais de comércio'], 1, 'Os AIs permitiam cassações, eleições indiretas e o fechamento do Congresso, sem passar pelo Legislativo.'],
        ['O bipartidarismo, criado pelo AI-2, permitia a existência de:', ['ARENA e MDB', 'PT e PSDB', 'PSD e PTB'], 0, 'Os partidos antigos foram extintos. Só existiam a ARENA (governo) e o MDB (oposição consentida).'],
        ['A canção "Cálice", de Chico Buarque e Milton Nascimento, é um exemplo de:', ['propaganda oficial da ditadura', 'uso de metáforas e duplo sentido para driblar a censura', 'hino da Copa de 1970'], 1, 'O título soa como "cale-se", uma crítica à censura escondida em linguagem religiosa.'],
        ['O slogan "Brasil, ame-o ou deixe-o" fazia parte:', ['da propaganda ufanista da ditadura', 'da campanha das Diretas Já', 'do movimento estudantil de 1968'], 0, 'O regime usava propaganda patriótica, inclusive a Copa de 1970, para criar apoio e calar críticas.'],
        ['A morte do jornalista Vladimir Herzog (1975) teve como consequência:', ['o fortalecimento do apoio ao regime', 'protestos e maior desgaste da ditadura', 'a criação do AI-5'], 1, 'Herzog foi morto sob tortura, e o regime alegou suicídio. O culto em sua memória virou um grande ato contra a ditadura.'],
        ['A Lei da Anistia (1979) é considerada polêmica porque:', ['também beneficiou agentes do Estado que cometeram tortura', 'proibiu a volta dos exilados', 'criou a censura prévia'], 0, 'A lei libertou presos políticos e permitiu a volta dos exilados, mas perdoou também os crimes de agentes da repressão.'],
        ['O primeiro presidente civil depois da ditadura, Tancredo Neves, foi eleito:', ['pelo voto direto da população', 'pelo Colégio Eleitoral, de forma indireta', 'por sorteio no Congresso'], 1, 'A emenda das Diretas Já foi derrotada, e Tancredo foi escolhido pelo Colégio Eleitoral em 1985.'],
        ['A Constituição de 1988 ficou conhecida como "Constituição Cidadã" porque:', ['ampliou direitos civis, políticos e sociais', 'manteve o AI-5', 'restringiu o voto aos alfabetizados'], 0, 'Ela garantiu voto aos analfabetos e aos jovens de 16 anos, criou o SUS e ampliou direitos sociais.'],
    ],
}]

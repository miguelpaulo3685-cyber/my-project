# História, Módulo 2: Brasil Império. Conteúdo das aulas e do teste (ver gerar-aulas.py).
MATERIA = 'História'

MODULOS = [{
    'id': 'his2', 'numero': 2, 'nome': 'Brasil Império',
    'aulas': [
        {
            'id': 'independencia',
            'titulo': 'A vinda da Corte e a Independência',
            'abre': 'Em 1808, a família real portuguesa atravessou o Atlântico e o Rio de Janeiro virou a capital de um império. Arraste a linha do tempo e veja como, em 14 anos, a colônia passou a reino e depois a país independente, sem deixar de ser monarquia nem de ter escravidão.',
            'cena': {'tipo': 'tempo', 'titulo': 'De colônia a país', 'itens': [
                ['1808', 'A Corte chega', '👑', 'Fugindo das tropas de <b>Napoleão</b>, a família real chega ao Brasil escoltada pela Inglaterra. Em Salvador, D. João decreta a <b>Abertura dos Portos às nações amigas</b>: na prática, o fim do pacto colonial.'],
                ['1810', 'Tratados com a Inglaterra', '🇬🇧', 'Os produtos ingleses passam a pagar só <b>15%</b> de imposto, menos que os de Portugal (16%). A Inglaterra domina o comércio brasileiro.'],
                ['1815', 'Reino Unido', '🏛️', 'O Brasil é elevado a <b>Reino Unido a Portugal e Algarves</b>. Deixa de ser colônia no papel.'],
                ['1817', 'Revolução Pernambucana', '🔥', 'Em Pernambuco, um movimento <b>republicano</b> protesta contra os impostos que sustentavam a Corte no Rio. É reprimido com violência.'],
                ['1820', 'Revolução do Porto', '⚓', 'Liberais portugueses exigem a volta do rei e querem que o Brasil volte a ser <b>colônia</b> (a "recolonização").'],
                ['1821', 'D. João volta', '🚢', 'D. João VI retorna a Portugal e deixa o filho, <b>D. Pedro</b>, como príncipe regente no Brasil.'],
                ['1822', 'Fico e Independência', '🇧🇷', 'Em janeiro, D. Pedro decide ficar (<b>Dia do Fico</b>). Em <b>7 de setembro</b>, proclama a Independência. Em dezembro, é coroado imperador.']]},
            'blocos': [
                ['Por que a Corte veio', [
                    'Napoleão decretou o <b>Bloqueio Continental</b> (1806): nenhum país europeu podia comerciar com a Inglaterra. Portugal, aliado dos ingleses, não obedeceu e foi invadido. Com a ajuda da marinha inglesa, a Corte fugiu para o Brasil, com milhares de pessoas.']],
                ['O Rio vira capital de um império', [
                    'Em poucos anos surgiram o <b>Banco do Brasil</b>, a <b>Imprensa Régia</b> (o primeiro jornal impresso aqui), o Jardim Botânico, a Biblioteca Real e escolas de medicina. A <b>Missão Artística Francesa</b> (1816) trouxe pintores como Debret, cujos desenhos aparecem muito no ENEM.',
                    'Para sustentar tudo isso, os impostos subiram, principalmente nas outras províncias. Daí a revolta de Pernambuco em 1817.']],
                ['Uma independência sem ruptura', [
                    'A Independência foi conduzida pela <b>elite</b>: manteve a <b>monarquia</b>, a <b>escravidão</b>, os latifúndios e a unidade do território. Não houve participação popular ampla na decisão.',
                    'Mas ela não foi pacífica: houve <b>guerras de independência</b> na Bahia (que comemora o <b>2 de Julho</b>, de 1823), no Pará, no Maranhão e na Cisplatina. Portugal só reconheceu o novo país em <b>1825</b>, em troca de uma indenização de 2 milhões de libras, emprestadas pela Inglaterra.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: do Bloqueio Continental à Independência', 'passos': [
                [2600, 'Napoleão bloqueia o comércio com a Inglaterra e invade Portugal.', '⚔️', 'Bloqueio'],
                [2600, 'A Corte foge para o Brasil e abre os portos: acabou o monopólio português.', '⛵', '1808'],
                [2800, 'Em 1820, Portugal quer o Brasil de volta como colônia. A elite daqui não aceita perder a liberdade de comércio.', '⚓', 'recolonizar?'],
                [3000, 'Com apoio da elite, D. Pedro proclama a Independência, mas mantém monarquia e escravidão.', '🇧🇷', '1822']],
                'fecho': 'independência sem ruptura social'},
            'enem': [
                'A <b>Abertura dos Portos</b> (1808) é o marco do fim do pacto colonial: o Brasil passou a comerciar direto com outras nações, sobretudo a Inglaterra.',
                'A Independência é um <b>processo</b> (1808–1825), não um dia. O ENEM pergunta o que mudou e o que <b>continuou</b>: monarquia, escravidão e latifúndio.',
                'Fique atento à <b>Bahia</b>: a independência lá só se consolidou em 2 de julho de 1823, com luta armada e participação popular.',
                'As gravuras de <b>Debret</b> e <b>Rugendas</b> são fontes muito usadas para mostrar o cotidiano e a escravidão no Rio do século XIX.'],
            'perguntas': [
                ['A Abertura dos Portos às nações amigas, decretada em 1808, significou:', ['a abolição imediata da escravidão no Brasil', 'o fim do monopólio comercial de Portugal sobre o Brasil', 'a proclamação da República'], 1, 'Com a Abertura dos Portos, o Brasil passou a comerciar diretamente com outros países, principalmente a Inglaterra: era o fim do pacto colonial.'],
                ['Uma característica da Independência do Brasil (1822) é que ela:', ['manteve a monarquia, a escravidão e o latifúndio', 'instalou uma república federalista', 'fez uma ampla reforma agrária'], 0, 'A Independência foi conduzida pela elite e preservou a ordem social: monarquia, escravidão e grandes propriedades.']],
            'nota': 'Os valores da indenização paga a Portugal (2 milhões de libras) são os mais citados pelos historiadores.',
        },
        {
            'id': 'primeiro-reinado-regencias',
            'titulo': 'Primeiro Reinado e Regências',
            'abre': 'D. Pedro I governou só nove anos e saiu do trono sob pressão. Depois dele, o Brasil ficou quase dez anos sem imperador adulto, e explodiram revoltas de norte a sul. Toque em cada momento e em cada revolta para ver quem lutava e por quê.',
            'cena': {'tipo': 'partes', 'titulo': 'De 1824 a 1840', 'itens': [
                ['constituicao', '📜', 'Constituição de 1824', '<b>Outorgada</b> (imposta) por D. Pedro I. Criou quatro poderes, com o <b>Poder Moderador</b> nas mãos do imperador, e o <b>voto censitário</b>: só votava quem tinha renda mínima.'],
                ['equador', '☀️', 'Confederação do Equador (1824)', 'Revolta em <b>Pernambuco</b> e províncias vizinhas contra o autoritarismo da Constituição. Queria uma república. Frei Caneca, um dos líderes, foi executado.'],
                ['abdicacao', '👑', 'Abdicação (1831)', 'Com a derrota na <b>Guerra da Cisplatina</b> (o Uruguai ficou independente), a crise econômica e conflitos de rua no Rio, D. Pedro I <b>abdicou</b> em favor do filho, que tinha só 5 anos.'],
                ['regencias', '⚖️', 'Período Regencial (1831–1840)', 'O país foi governado por <b>regentes</b>. O <b>Ato Adicional</b> (1834) deu mais poder às províncias, e a <b>Guarda Nacional</b> armou os grandes proprietários.'],
                ['cabanagem', '🛶', 'Cabanagem (PA, 1835–1840)', 'Revolta <b>popular</b>: indígenas, mestiços e pobres que viviam em cabanas à beira dos rios tomaram Belém. Foi uma das mais violentas: dezenas de milhares de mortos.'],
                ['farroupilha', '🐎', 'Farroupilha (RS, 1835–1845)', 'Revolta da <b>elite</b> de estancieiros gaúchos contra os impostos sobre o <b>charque</b>. Proclamou a República Rio-Grandense e durou dez anos.'],
                ['males', '📿', 'Revolta dos Malês (BA, 1835)', 'Levante de africanos <b>muçulmanos</b> escravizados e libertos em Salvador. Muitos sabiam ler e escrever em <b>árabe</b>. Foi reprimida em poucas horas.'],
                ['sabinada', '🏙️', 'Sabinada (BA, 1837–1838)', 'Movimento de camadas médias de Salvador, liderado pelo médico Francisco Sabino, que proclamou uma república temporária.'],
                ['balaiada', '🧺', 'Balaiada (MA, 1838–1841)', 'Revolta <b>popular</b> de sertanejos pobres e escravizados no Maranhão. O nome vem de um líder que fazia balaios (cestos).'],
                ['maioridade', '🎂', 'Golpe da Maioridade (1840)', 'Para acabar com a instabilidade, políticos anteciparam a maioridade de <b>D. Pedro II</b>, que assumiu o trono aos <b>14 anos</b>.']]},
            'blocos': [
                ['Uma Constituição feita pelo imperador', [
                    'Em 1823, D. Pedro I dissolveu a Assembleia Constituinte, que queria limitar seus poderes, e em 1824 <b>outorgou</b> a Constituição. Além do Executivo, do Legislativo e do Judiciário, havia o <b>Poder Moderador</b>, que permitia ao imperador dissolver a Câmara e nomear e demitir ministros.',
                    'O voto era <b>censitário</b> (por renda) e indireto, e o catolicismo era a religião oficial.']],
                ['A queda de D. Pedro I', [
                    'O imperador perdeu apoio por vários motivos: a guerra perdida da Cisplatina, a crise econômica, o autoritarismo e a desconfiança de que ele se importava mais com Portugal. Em <b>7 de abril de 1831</b>, abdicou.']],
                ['Regências: o país quase se partiu', [
                    'Sem imperador adulto, as disputas entre grupos políticos e entre províncias explodiram. Algumas revoltas eram da <b>elite</b> regional (como a Farroupilha); outras eram <b>populares</b>, com pobres, indígenas e escravizados (como a Cabanagem e a Balaiada).',
                    'O governo reprimiu todas, e a solução das elites foi colocar no trono um imperador de 14 anos: o <b>Golpe da Maioridade</b>, em 1840.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: do Primeiro Reinado à Maioridade', 'passos': [
                [2600, 'D. Pedro I impõe a Constituição de 1824, com o Poder Moderador.', '📜', '1824'],
                [2600, 'Crise, guerra perdida e autoritarismo: ele abdica em 1831.', '👑', '1831'],
                [2800, 'Sem imperador adulto, revoltas estouram em várias províncias.', '🔥', 'Regências'],
                [2800, 'As elites antecipam a maioridade de D. Pedro II para devolver a "ordem".', '🎂', '1840']],
                'fecho': 'centralização para manter a unidade'},
            'enem': [
                'O <b>Poder Moderador</b> é a marca da Constituição de 1824: concentrava poder nas mãos do imperador.',
                '<b>Voto censitário</b> = voto por renda. A maioria da população ficava de fora.',
                'Saiba separar revoltas de <b>elite</b> (Farroupilha) das <b>populares</b> (Cabanagem, Balaiada). O ENEM costuma perguntar quem participava.',
                'A <b>Revolta dos Malês</b> aparece ligada à resistência africana e à religião islâmica, com documentos em árabe.'],
            'perguntas': [
                ['O Poder Moderador, criado pela Constituição de 1824, permitia ao imperador:', ['dissolver a Câmara e nomear ou demitir ministros', 'ser eleito pelo voto direto da população', 'abolir a escravidão sem consultar ninguém'], 0, 'O Poder Moderador colocava o imperador acima dos outros poderes: ele podia dissolver a Câmara e escolher os ministros.'],
                ['A Revolução Farroupilha (1835–1845) foi liderada principalmente por:', ['indígenas e ribeirinhos do Pará', 'estancieiros gaúchos insatisfeitos com os impostos sobre o charque', 'africanos muçulmanos de Salvador'], 1, 'A Farroupilha foi uma revolta da elite pecuarista do Rio Grande do Sul, que reclamava dos impostos e da concorrência do charque estrangeiro.']],
        },
        {
            'id': 'segundo-reinado',
            'titulo': 'Segundo Reinado: café e Guerra do Paraguai',
            'abre': 'Com D. Pedro II, o Império viveu quase 50 anos de estabilidade, puxado pelo café. Mas foi também o tempo da maior guerra da América do Sul. Diga se cada frase é mito ou verdade e descubra o que o ENEM mais cobra sobre esse período.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['O café foi o principal produto de exportação do Brasil no Segundo Reinado.', True, 'Verdade. O café passou o açúcar e sustentou a economia e a política do Império.'],
                ['O café começou no Oeste Paulista e só depois foi para o Vale do Paraíba.', False, 'Mito. Foi o contrário: começou no Vale do Paraíba (RJ e SP), com escravizados, e depois avançou para o Oeste Paulista, de terra roxa.'],
                ['A Lei de Terras (1850) facilitou que pobres e libertos ganhassem um pedaço de chão.', False, 'Mito. Ela determinou que terra só se conseguia comprando, o que dificultou o acesso de pobres, ex-escravizados e imigrantes.'],
                ['Os imigrantes europeus vieram, em parte, para substituir a mão de obra escravizada nas fazendas.', True, 'Verdade. Com o fim do tráfico, os fazendeiros do Oeste Paulista trouxeram imigrantes, principalmente italianos.'],
                ['Na Guerra do Paraguai, Brasil, Argentina e Uruguai formaram a Tríplice Aliança.', True, 'Verdade. Os três aliados lutaram contra o Paraguai de Solano López de 1864 a 1870.'],
                ['O Exército saiu da Guerra do Paraguai mais fraco e sem influência política.', False, 'Mito. Saiu fortalecido, mais organizado e com muitos oficiais abolicionistas e republicanos, o que pesou na queda do Império.']]},
            'blocos': [
                ['Um parlamentarismo diferente', [
                    'Liberais e conservadores revezavam no governo. Desde 1847 havia o cargo de presidente do Conselho de Ministros, mas quem escolhia era o imperador, usando o Poder Moderador. Por isso o sistema ficou conhecido como <b>parlamentarismo às avessas</b>.']],
                ['O ouro verde', [
                    'O café se espalhou primeiro pelo <b>Vale do Paraíba</b>, com mão de obra escravizada. Depois avançou para o <b>Oeste Paulista</b>, de terra roxa, onde os fazendeiros investiram em <b>ferrovias</b> e passaram a usar <b>imigrantes</b>, primeiro no sistema de parceria e depois no <b>colonato</b>.',
                    'Em <b>1850</b>, duas leis mudaram tudo: a <b>Lei Eusébio de Queirós</b> proibiu o tráfico de africanos, e a <b>Lei de Terras</b> determinou que terra só se obtinha por compra.']],
                ['A Guerra do Paraguai (1864–1870)', [
                    'O conflito começou com disputas na região do Rio da Prata. O Paraguai de <b>Solano López</b> enfrentou a <b>Tríplice Aliança</b> (Brasil, Argentina e Uruguai). O Paraguai foi devastado e perdeu grande parte da população.',
                    'Para o Brasil, a guerra trouxe <b>dívidas</b> com a Inglaterra e um <b>Exército</b> fortalecido. Muitos soldados eram escravizados prometidos à liberdade, e os oficiais voltaram críticos à escravidão e à monarquia.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: do fim do tráfico aos imigrantes', 'passos': [
                [2600, '1850: o tráfico de africanos é proibido (Lei Eusébio de Queirós).', '⛓️', 'fim do tráfico'],
                [2600, 'O dinheiro que ia para o tráfico passa a ser investido em café, ferrovias e indústrias.', '☕', 'café'],
                [2800, 'Faltam braços nas fazendas novas do Oeste Paulista.', '🚂', 'Oeste Paulista'],
                [2800, 'Os fazendeiros trazem imigrantes europeus, principalmente italianos.', '🧳', 'imigrantes']],
                'fecho': 'da escravidão ao trabalho livre'},
            'enem': [
                '<b>Parlamentarismo às avessas</b>: o imperador escolhia o chefe do governo, e não o Parlamento.',
                'Lembre do ano <b>1850</b>: fim do tráfico (Eusébio de Queirós) e Lei de Terras. As duas juntas mantiveram a terra concentrada.',
                '<b>Colonato</b>: o imigrante cuidava dos pés de café em troca de pagamento e do direito de plantar para si.',
                'A Guerra do Paraguai fortaleceu o <b>Exército</b>, que depois teve papel central na <b>Proclamação da República</b> (1889).'],
            'perguntas': [
                ['A Lei de Terras, de 1850, determinou que:', ['a terra só podia ser adquirida por compra', 'todo liberto receberia um lote de terra', 'os imigrantes ganhariam terras de graça ao chegar'], 0, 'Com a Lei de Terras, a terra virou mercadoria: só por compra. Isso dificultou o acesso de pobres, libertos e imigrantes.'],
                ['Uma consequência da Guerra do Paraguai para o Brasil foi:', ['o enfraquecimento do Exército', 'o fortalecimento do Exército, com oficiais abolicionistas e republicanos', 'a anexação de todo o território paraguaio'], 1, 'O Exército saiu da guerra mais forte e politizado, e passou a criticar a escravidão e a monarquia.']],
        },
        {
            'id': 'abolicao',
            'titulo': 'Abolição e o pós-abolição',
            'abre': 'A escravidão durou mais de 300 anos no Brasil, e o fim dela foi lento, com leis que protegiam os proprietários. Arraste a linha do tempo e veja como a pressão de fora e a luta de dentro levaram à Lei Áurea, e o que faltou depois dela.',
            'cena': {'tipo': 'tempo', 'titulo': 'O caminho até 1888', 'itens': [
                ['1831', 'Lei "para inglês ver"', '📃', 'Por pressão da Inglaterra, uma lei declara livres os africanos trazidos dali em diante. Ninguém cumpre: o tráfico continua, ilegal. Daí a expressão "para inglês ver".'],
                ['1845', 'Bill Aberdeen', '🚢', 'A Inglaterra aprova uma lei que autoriza sua marinha a <b>apreender navios negreiros</b>, até em águas brasileiras.'],
                ['1850', 'Lei Eusébio de Queirós', '⛓️', 'O tráfico de africanos para o Brasil é proibido de fato. A escravidão continua, mas sem novos africanos chegando.'],
                ['1871', 'Lei do Ventre Livre', '👶', 'Filhos de escravizadas nascem livres, mas podiam ficar sob o poder do senhor até os <b>21 anos</b>, em troca de "criação".'],
                ['1884', 'Ceará e Amazonas', '🌊', 'O <b>Ceará</b> abole a escravidão. Os jangadeiros, liderados por Francisco José do Nascimento, o <b>Dragão do Mar</b>, se recusaram a levar escravizados para os navios.'],
                ['1885', 'Lei dos Sexagenários', '👴', 'Liberta escravizados com mais de <b>60 anos</b>, que eram poucos e ainda tinham de trabalhar mais alguns anos como "indenização".'],
                ['1888', 'Lei Áurea', '🕊️', 'Em <b>13 de maio</b>, a princesa Isabel assina a Lei Áurea: dois artigos, abolição imediata, <b>sem indenização</b> aos senhores e <b>sem nenhuma política</b> para os libertos.']]},
            'blocos': [
                ['Pressão de fora e de dentro', [
                    'A <b>Inglaterra</b>, já industrializada, pressionava pelo fim do tráfico: queria ampliar mercados e combater a concorrência de produtos feitos com trabalho escravizado.',
                    'Aqui, o <b>movimento abolicionista</b> cresceu nas cidades a partir de 1870, com nomes como <b>Joaquim Nabuco</b>, <b>José do Patrocínio</b>, <b>André Rebouças</b> e <b>Luiz Gama</b>, ex-escravizado que libertou centenas de pessoas nos tribunais. Mas os próprios escravizados foram decisivos: as <b>fugas em massa</b> dos anos 1880 desorganizaram as fazendas.']],
                ['Leis feitas para ir devagar', [
                    'As leis do Ventre Livre e dos Sexagenários foram aprovadas para fazer uma abolição <b>lenta e gradual</b>, que protegesse os interesses dos proprietários. A Lei Áurea, em 1888, veio quando a escravidão já estava se desfazendo pela luta dos escravizados e dos abolicionistas.']],
                ['Livres, mas sem nada', [
                    'Depois de 13 de maio, os libertos não receberam <b>terra</b>, indenização, escola ou trabalho garantido. Muitos continuaram nas fazendas em condições parecidas; outros foram para as cidades, para os cortiços e as primeiras favelas.',
                    'Ao mesmo tempo, o governo estimulava a <b>imigração europeia</b>, influenciado por teorias racistas que defendiam o "branqueamento" da população. Esse processo está na raiz das desigualdades raciais que o Brasil tem até hoje.']],
            ],
            'filme': {'no_bloco': 2, 'rotulo': 'Animação: da pressão inglesa ao pós-abolição', 'passos': [
                [2600, 'A Inglaterra pressiona e o tráfico acaba em 1850.', '🚢', 'fim do tráfico'],
                [2600, 'Leis graduais (1871 e 1885) adiam o fim da escravidão.', '📃', 'leis lentas'],
                [2800, 'Fugas em massa e abolicionistas desmontam o sistema.', '🏃🏿', 'luta'],
                [3000, 'A Lei Áurea liberta, mas não dá terra, escola nem trabalho.', '🕊️', '1888']],
                'fecho': 'abolição sem inclusão'},
            'enem': [
                'O ENEM valoriza a abolição como <b>conquista</b> da luta dos escravizados e dos abolicionistas, e não como um "presente" da princesa Isabel.',
                'As leis do <b>Ventre Livre</b> e dos <b>Sexagenários</b> tinham pouco efeito prático e protegiam os proprietários.',
                'O <b>pós-abolição</b> é tema frequente: falta de políticas para os libertos, marginalização e racismo.',
                '<b>13 de maio</b> (Lei Áurea) e <b>20 de novembro</b> (Zumbi, Consciência Negra) são datas que o movimento negro discute de formas diferentes.'],
            'perguntas': [
                ['A Lei do Ventre Livre (1871) determinava que:', ['todos os escravizados ficavam livres', 'os filhos de escravizadas nasciam livres, mas podiam ficar sob o senhor até os 21 anos', 'os escravizados com mais de 60 anos ficavam livres'], 1, 'Os filhos nasciam livres, mas o senhor podia usar o trabalho deles até os 21 anos. Por isso o efeito foi pequeno no curto prazo.'],
                ['Sobre o período logo depois da Lei Áurea (1888), é correto afirmar que:', ['os libertos receberam terras e escolas do governo', 'não houve políticas de integração dos libertos à sociedade', 'os ex-senhores foram obrigados a pagar salários dobrados'], 1, 'A abolição não veio acompanhada de terra, educação ou trabalho para os libertos, o que aprofundou as desigualdades raciais.']],
            'nota': 'O número de africanos trazidos ao Brasil (cerca de 4,8 milhões) é uma estimativa de bancos de dados do tráfico atlântico.',
        },
    ],
    'teste': [
        ['A transferência da Corte portuguesa para o Brasil, em 1808, foi provocada principalmente:', ['pela invasão de Portugal pelas tropas de Napoleão', 'por uma revolta de escravizados em Lisboa', 'pela descoberta de ouro em Minas Gerais'], 0, 'Portugal não aderiu ao Bloqueio Continental e foi invadido pela França. A Corte fugiu com a escolta da marinha inglesa.'],
        ['A elevação do Brasil a Reino Unido a Portugal e Algarves, em 1815, significou que o Brasil:', ['deixava oficialmente a condição de colônia', 'passava a ser uma república', 'ficava proibido de comerciar com outros países'], 0, 'Em 1815 o Brasil deixou de ser colônia no papel e passou a ter o mesmo status de Portugal dentro do reino.'],
        ['A Independência do Brasil é frequentemente descrita como conservadora porque:', ['manteve a monarquia, a escravidão e a concentração de terras', 'foi feita por uma revolta de escravizados', 'acabou com o poder dos grandes proprietários'], 0, 'A Independência foi conduzida pela elite e mudou o status político sem mudar a estrutura social.'],
        ['Na Bahia, a independência se consolidou em:', ['7 de setembro de 1822, sem conflitos', '2 de julho de 1823, depois de luta armada', '13 de maio de 1888'], 1, 'Tropas portuguesas resistiram na Bahia, e a vitória brasileira só veio em 2 de julho de 1823, data até hoje comemorada.'],
        ['O voto censitário, previsto na Constituição de 1824, era aquele em que:', ['todos os homens adultos podiam votar', 'só votava quem tinha uma renda mínima', 'as mulheres eram obrigadas a votar'], 1, 'Censitário vem de censo, renda: só votava quem comprovasse uma renda mínima.'],
        ['Entre as revoltas do Período Regencial, uma de caráter popular, com indígenas e ribeirinhos, foi:', ['a Cabanagem, no Pará', 'a Farroupilha, no Rio Grande do Sul', 'a Inconfidência Mineira'], 0, 'A Cabanagem reuniu indígenas, mestiços e pobres que viviam em cabanas à beira dos rios, e chegou a tomar Belém.'],
        ['O chamado parlamentarismo às avessas do Segundo Reinado tinha essa característica porque:', ['o presidente do Conselho de Ministros era escolhido pelo imperador', 'o povo elegia diretamente o primeiro-ministro', 'não existia Parlamento no Brasil'], 0, 'No modelo inglês, o Parlamento define o governo. Aqui, o imperador escolhia o chefe do gabinete pelo Poder Moderador.'],
        ['A expansão do café para o Oeste Paulista, na segunda metade do século XIX, veio acompanhada:', ['da volta do tráfico de africanos', 'da construção de ferrovias e da chegada de imigrantes europeus', 'do fim das grandes propriedades'], 1, 'Os fazendeiros do Oeste Paulista investiram em ferrovias e passaram a usar imigrantes, principalmente italianos.'],
        ['A expressão "para inglês ver" surgiu de:', ['uma lei de 1831 contra o tráfico que não foi cumprida', 'um tratado de comércio de 1810', 'a Lei Áurea de 1888'], 0, 'A lei de 1831 declarava livres os africanos trazidos dali em diante, mas foi ignorada: era só para agradar à Inglaterra.'],
        ['Sobre a Lei Áurea (1888), é correto afirmar que:', ['previa terras e indenização para os libertos', 'aboliu a escravidão sem prever políticas de integração para os libertos', 'só libertou os escravizados com mais de 60 anos'], 1, 'A lei tinha dois artigos: declarava extinta a escravidão e revogava as disposições em contrário. Nada sobre terra, educação ou trabalho.'],
    ],
}]

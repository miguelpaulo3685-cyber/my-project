# Geografia, Módulo 7: Mundo globalizado. Ver gerar-aulas.py.
MATERIA = 'Geografia'
CHAVE = 'geografia'
ICONE = '🌎'

MODULOS = [{
    'id': 'geo7', 'numero': 7, 'nome': 'Mundo globalizado', 'sobre': 'Globalização, blocos econômicos, geopolítica e desigualdades entre países.',
    'aulas': [
        {
            'id': 'globalizacao', 'icone': '🌐',
            'titulo': 'Globalização e redes',
            'abre': 'Um celular desenhado nos EUA, montado na China, com minerais da África, vendido no Brasil: isso é a globalização. Toque em cada peça para entender como o mundo ficou conectado, e desigual.',
            'cena': {'tipo': 'partes', 'titulo': 'Um mundo em rede', 'itens': [
                ['definicao', '🌐', 'O que é', 'A integração econômica, cultural e política do mundo, acelerada desde os anos 1980 e 1990, com fluxos de mercadorias, dinheiro, informação e pessoas.'],
                ['tecnologia', '📡', 'Meio técnico-científico-informacional', 'Expressão do geógrafo <b>Milton Santos</b>: o espaço é cada vez mais cheio de técnica, ciência e informação (satélites, internet, redes de transporte).'],
                ['multinacionais', '🏢', 'Empresas transnacionais', 'Empresas com sede num país e fábricas em vários. Espalham a produção para onde é mais barato produzir.'],
                ['producao', '🔩', 'Produção fragmentada', 'Cada parte de um produto é feita num lugar, nas chamadas <b>cadeias globais de valor</b>.'],
                ['financeiro', '💹', 'Fluxos financeiros', 'Bilhões de dólares circulam por segundo entre as bolsas. Crises em um país se espalham rápido, como a de 2008.'],
                ['cultura', '🎬', 'Cultura global', 'Filmes, músicas e marcas se espalham pelo mundo. Isso pode gerar <b>homogeneização</b> cultural, mas também misturas e resistência das culturas locais.'],
                ['desigualdade', '⚖️', 'Globalização desigual', 'Os benefícios não chegam a todos: há lugares e pessoas "conectados" e outros excluídos. Milton Santos chamou a globalização de "<b>fábula</b>" e de "<b>perversidade</b>" para alguns.']]},
            'blocos': [
                ['Um mundo menor', [
                    'Aviões, contêineres, cabos submarinos e a internet encurtaram o tempo e o custo de circulação. A sensação de que o mundo ficou "menor" é a <b>compressão do espaço-tempo</b>.']],
                ['Neoliberalismo', [
                    'A globalização dos anos 1990 veio junto com políticas <b>neoliberais</b>: privatizações, abertura comercial, menos regulação do Estado e livre circulação do capital. Os defensores falam em eficiência; os críticos, em aumento das desigualdades e perda de empregos.']],
                ['As três globalizações de Milton Santos', [
                    'Para Milton Santos, há a globalização como <b>fábula</b> (a promessa de um mundo igual para todos), como <b>perversidade</b> (desemprego, pobreza, exclusão) e como <b>possibilidade</b> (usar a técnica para um mundo mais solidário). Ele é o geógrafo brasileiro mais cobrado no ENEM.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: a viagem de um celular', 'passos': [
                [2600, 'O projeto é feito nos EUA.', '💻', 'projeto'],
                [2600, 'Minerais como o cobalto vêm da África.', '⛏️', 'minerais'],
                [2800, 'As peças são montadas na Ásia, com mão de obra barata.', '🏭', 'montagem'],
                [2800, 'O aparelho é vendido no mundo todo.', '📱', 'venda']],
                'fecho': 'cadeia global de produção'},
            'enem': [
                '<b>Milton Santos</b>: meio técnico-científico-informacional e as três globalizações.',
                'A globalização é <b>desigual</b>: integra uns e exclui outros.',
                'Empresas transnacionais espalham a produção em busca de <b>custos menores</b>.',
                'Questões sobre <b>homogeneização cultural</b> e resistência das culturas locais.'],
            'perguntas': [
                ['A produção de um mesmo produto em vários países, aproveitando as vantagens de cada lugar, é característica:', ['da globalização e das cadeias globais de produção', 'do feudalismo', 'da economia colonial do açúcar'], 0, 'As transnacionais fragmentam a produção pelo mundo.'],
                ['Para Milton Santos, a globalização como "perversidade" se refere:', ['ao desemprego, à pobreza e à exclusão que ela provoca para muitos', 'à promessa de um mundo igual para todos', 'ao uso da técnica para um mundo mais solidário'], 0, 'A perversidade é o lado excludente da globalização.']],
        },
        {
            'id': 'blocos-economicos', 'icone': '🤝',
            'titulo': 'Blocos econômicos',
            'abre': 'Países se juntam para comerciar mais e ter mais força nas negociações. Mas há blocos e blocos: alguns só reduzem impostos, outros têm até moeda comum. Toque em cada um.',
            'cena': {'tipo': 'partes', 'titulo': 'Níveis de integração e blocos', 'itens': [
                ['zona', '🛃', 'Zona de livre comércio', 'Os países reduzem ou eliminam as tarifas entre si, mas cada um mantém suas regras com o resto do mundo.'],
                ['uniao-aduaneira', '🧾', 'União aduaneira', 'Além do livre comércio, os países adotam a mesma tarifa para produtos de fora: a <b>Tarifa Externa Comum</b> (TEC).'],
                ['mercado-comum', '🚶', 'Mercado comum', 'Livre circulação de mercadorias, serviços, capitais e <b>pessoas</b>.'],
                ['uniao-economica', '💶', 'União econômica e monetária', 'O nível mais avançado: moeda única e políticas econômicas comuns, como o <b>euro</b> na União Europeia.'],
                ['ue', '🇪🇺', 'União Europeia', 'O bloco mais integrado do mundo, com Parlamento, moeda (euro, em parte dos países) e livre circulação de pessoas. O Reino Unido saiu em 2020 (<b>Brexit</b>).'],
                ['mercosul', '🧉', 'Mercosul', 'Criado em <b>1991</b> por Brasil, Argentina, Paraguai e Uruguai. É uma <b>união aduaneira imperfeita</b>, com tarifa externa comum, mas muitas exceções.'],
                ['usmca', '🇺🇸', 'USMCA (antigo Nafta)', 'Zona de livre comércio entre EUA, México e Canadá. O México recebeu muitas fábricas (as <b>maquiladoras</b>) por causa da mão de obra barata.'],
                ['brics', '🌏', 'BRICS', 'Não é um bloco econômico formal, mas um grupo político de grandes economias emergentes: Brasil, Rússia, Índia, China e África do Sul, ampliado em 2024.']]},
            'blocos': [
                ['Por que se juntar', [
                    'Juntos, os países ampliam mercados, atraem investimentos e negociam com mais força. Em troca, abrem mão de parte da autonomia: um país do bloco não pode, sozinho, mudar a tarifa comum, por exemplo.']],
                ['Do mais simples ao mais integrado', [
                    'A integração tem etapas: <b>zona de livre comércio</b> → <b>união aduaneira</b> → <b>mercado comum</b> → <b>união econômica e monetária</b>. A União Europeia chegou ao último nível; o Mercosul está na união aduaneira, com falhas.']],
                ['Tensões atuais', [
                    'Crises econômicas, imigração e nacionalismos colocaram os blocos em xeque. O <b>Brexit</b> mostrou que um país pode sair. Disputas comerciais entre EUA e China e o protecionismo também desafiam o livre comércio.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: as etapas da integração', 'passos': [
                [2600, 'Zona de livre comércio: menos impostos entre os sócios.', '🛃', 'livre comércio'],
                [2600, 'União aduaneira: mesma tarifa para quem é de fora.', '🧾', 'TEC'],
                [2800, 'Mercado comum: pessoas e capitais circulam livremente.', '🚶', 'mercado comum'],
                [2800, 'União monetária: moeda única, como o euro.', '💶', 'moeda única']],
                'fecho': 'níveis de integração'},
            'enem': [
                'Saiba as etapas: <b>livre comércio → união aduaneira → mercado comum → união monetária</b>.',
                'O <b>Mercosul</b> é uma união aduaneira imperfeita.',
                'A <b>UE</b> é o bloco mais integrado; o <b>Brexit</b> foi a saída do Reino Unido.',
                'O <b>BRICS</b> não é um bloco econômico formal.'],
            'perguntas': [
                ['A Tarifa Externa Comum (TEC) é característica de:', ['uma união aduaneira', 'uma simples zona de livre comércio', 'um país isolado do comércio mundial'], 0, 'Na união aduaneira, os membros cobram a mesma tarifa de produtos vindos de fora.'],
                ['O bloco econômico com maior grau de integração, com moeda comum em parte dos países, é:', ['a União Europeia', 'o Mercosul', 'o BRICS'], 0, 'A UE tem livre circulação de pessoas e o euro.']],
        },
        {
            'id': 'geopolitica', 'icone': '🗺️',
            'titulo': 'Geopolítica e conflitos atuais',
            'abre': 'Depois da Guerra Fria, o mundo deixou de ser bipolar. Hoje, várias potências disputam poder, e conflitos por território, recursos e identidade continuam. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Depois do fim da URSS, o mundo passou a ter vários centros de poder: é chamado de multipolar.', True, 'Verdade. Os EUA seguem como maior potência militar, mas China, União Europeia, Rússia e outros disputam influência.'],
                ['A China é hoje a segunda maior economia do mundo e o principal parceiro comercial do Brasil.', True, 'Verdade. A China compra principalmente soja, minério e petróleo do Brasil.'],
                ['O conflito entre Israel e Palestina envolve disputas por território e pelo reconhecimento de Estados.', True, 'Verdade. A questão vem desde a criação de Israel, em 1948, e envolve terras, refugiados e Jerusalém.'],
                ['A guerra na Ucrânia começou sem nenhuma relação com a expansão da OTAN e com interesses russos.', False, 'Mito. A Rússia justifica a invasão (2022) citando a aproximação da Ucrânia com a OTAN e a UE, além de disputas territoriais, como a Crimeia, anexada em 2014.'],
                ['Os curdos são o maior povo do mundo sem um Estado próprio.', True, 'Verdade. Vivem divididos entre Turquia, Iraque, Irã e Síria.'],
                ['Muitos conflitos na África têm relação com fronteiras traçadas pelos colonizadores europeus.', True, 'Verdade. Na Conferência de Berlim (1884–1885), as potências dividiram o continente sem considerar os povos que viviam ali.']]},
            'blocos': [
                ['Uma nova ordem mundial', [
                    'Com o fim da Guerra Fria (1991), os EUA ficaram como única superpotência. Desde os anos 2000, a ascensão da <b>China</b>, o retorno da <b>Rússia</b> e o peso de países emergentes deram ao mundo uma configuração <b>multipolar</b>, com disputas econômicas, tecnológicas e militares.']],
                ['Conflitos de hoje', [
                    'Há conflitos por <b>território</b> (Israel e Palestina, Ucrânia), por <b>recursos</b> (petróleo, água, minerais), por <b>identidade</b> (povos sem Estado, como curdos) e guerras civis com interferência externa (Síria). Muitos geram milhões de <b>refugiados</b>.']],
                ['O papel da ONU', [
                    'A <b>ONU</b> tenta mediar conflitos e enviar missões de paz. Mas o <b>Conselho de Segurança</b> tem cinco membros permanentes com poder de veto (EUA, Rússia, China, Reino Unido e França), o que muitas vezes trava decisões. O Brasil defende a reforma do Conselho.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: de bipolar a multipolar', 'passos': [
                [2600, 'Guerra Fria: dois polos, EUA e URSS.', '🌐', 'bipolar'],
                [2600, '1991: a URSS acaba; os EUA ficam sozinhos no topo.', '🇺🇸', 'unipolar'],
                [2800, 'A China cresce e vira grande potência econômica.', '🇨🇳', 'China'],
                [2800, 'Hoje, vários centros disputam poder.', '🗺️', 'multipolar']],
                'fecho': 'mundo multipolar'},
            'enem': [
                'Ordem mundial atual: <b>multipolar</b> (com os EUA ainda como maior potência militar).',
                'Os <b>curdos</b> são o maior povo sem Estado.',
                'Fronteiras africanas artificiais vêm da <b>Conferência de Berlim</b>.',
                'O <b>veto</b> no Conselho de Segurança limita a ação da ONU.'],
            'perguntas': [
                ['A ordem mundial atual é frequentemente descrita como multipolar porque:', ['há vários centros de poder disputando influência', 'só os EUA têm poder', 'o mundo está dividido apenas entre EUA e URSS'], 0, 'China, Rússia, União Europeia e outros emergentes disputam espaço com os EUA.'],
                ['Muitos conflitos atuais na África estão relacionados:', ['às fronteiras traçadas pelas potências europeias sem considerar os povos locais', 'à Guerra do Paraguai', 'à falta total de recursos naturais'], 0, 'A partilha colonial juntou povos rivais e separou povos aparentados.']],
        },
        {
            'id': 'desigualdade-mundial', 'icone': '📊',
            'titulo': 'Desigualdades entre países',
            'abre': 'Como comparar o desenvolvimento de países? O PIB conta uma parte da história; o IDH e o índice de Gini contam outras. Toque em cada indicador.',
            'cena': {'tipo': 'partes', 'titulo': 'Medindo o desenvolvimento', 'itens': [
                ['pib', '💰', 'PIB', 'A soma de tudo o que um país produz em um ano. Mostra o tamanho da economia, mas não como a riqueza é dividida.'],
                ['pib-per-capita', '➗', 'PIB per capita', 'O PIB dividido pela população. É uma média: esconde a desigualdade entre ricos e pobres.'],
                ['idh', '📈', 'IDH', 'O Índice de Desenvolvimento Humano, da ONU, combina <b>renda</b>, <b>educação</b> e <b>expectativa de vida</b>. Vai de 0 a 1.'],
                ['gini', '⚖️', 'Índice de Gini', 'Mede a <b>desigualdade de renda</b>: de 0 (todos ganham igual) a 1 (um só tem tudo). O Brasil está entre os países mais desiguais do mundo.'],
                ['norte-sul', '🧭', 'Norte × Sul', 'A divisão entre países <b>desenvolvidos</b> (Norte) e <b>subdesenvolvidos ou emergentes</b> (Sul). É uma divisão econômica, não exatamente geográfica: a Austrália, por exemplo, é "Norte".'],
                ['divida', '🏦', 'Dependência', 'Muitos países do Sul exportam produtos primários baratos e importam industrializados caros, além de terem dívidas externas.'],
                ['fome', '🍽️', 'Fome e insegurança alimentar', 'O mundo produz comida suficiente, mas milhões passam fome: o problema é de <b>acesso</b> e renda, não só de produção.']]},
            'blocos': [
                ['Crescer não é o mesmo que desenvolver', [
                    'Um país pode ter um PIB enorme e muita pobreza, como o Brasil. Por isso a ONU criou o <b>IDH</b>, que inclui educação e saúde. Para ver a desigualdade interna, usa-se o <b>índice de Gini</b>.']],
                ['Raízes da desigualdade mundial', [
                    'O <b>colonialismo</b> e o imperialismo organizaram muitos países para exportar matérias-primas. Essa divisão internacional do trabalho continuou depois das independências: o Sul exporta commodities, o Norte vende tecnologia e produtos industrializados, com mais valor agregado.']],
                ['O Brasil no mapa da desigualdade', [
                    'O Brasil tem uma das maiores economias do mundo e IDH considerado alto, mas um <b>Gini</b> elevado: a renda é muito concentrada. Programas de transferência de renda e a valorização do salário mínimo reduziram a pobreza em alguns períodos, mas a desigualdade segue alta.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: por que o PIB per capita engana', 'passos': [
                [2600, 'Um país tem 10 pessoas e produz 100 moedas.', '🪙', 'PIB 100'],
                [2600, 'O PIB per capita é 10 moedas por pessoa.', '➗', 'média 10'],
                [2800, 'Mas uma pessoa fica com 91 e as outras dividem 9.', '⚖️', 'concentração'],
                [2800, 'A média esconde a desigualdade: é preciso olhar o Gini.', '📊', 'Gini']],
                'fecho': 'média não é distribuição'},
            'enem': [
                '<b>IDH</b> = renda + educação + expectativa de vida.',
                '<b>Gini</b> mede desigualdade: quanto mais perto de 1, mais desigual.',
                'PIB per capita é uma <b>média</b> e pode esconder a concentração de renda.',
                'A fome é problema de <b>acesso</b>, não de falta de produção mundial.'],
            'perguntas': [
                ['O Índice de Desenvolvimento Humano (IDH) considera:', ['renda, educação e expectativa de vida', 'apenas o PIB', 'apenas a produção industrial'], 0, 'O IDH foi criado para ir além do PIB, incluindo saúde e educação.'],
                ['O índice de Gini é usado para medir:', ['a desigualdade na distribuição de renda', 'o tamanho da população', 'a produção agrícola'], 0, 'Varia de 0 (igualdade total) a 1 (desigualdade máxima).']],
        },
    ],
    'teste': [
        ['O conceito de meio técnico-científico-informacional foi proposto pelo geógrafo:', ['Milton Santos', 'Karl Marx', 'Alfred Wegener'], 0, 'Milton Santos descreveu o espaço geográfico cada vez mais cheio de técnica, ciência e informação.'],
        ['As empresas transnacionais espalham suas fábricas pelo mundo principalmente em busca de:', ['custos menores, como mão de obra e impostos', 'clima frio', 'proibição de exportações'], 0, 'Elas se instalam onde é mais vantajoso produzir.'],
        ['A crise financeira de 2008 se espalhou rapidamente pelo mundo por causa:', ['da integração dos mercados financeiros globais', 'do fim da internet', 'da proibição do comércio'], 0, 'Com os fluxos financeiros integrados, uma crise nos EUA atingiu o mundo todo.'],
        ['O Mercosul foi criado em 1991 por:', ['Brasil, Argentina, Paraguai e Uruguai', 'EUA, México e Canadá', 'Brasil, Rússia, Índia e China'], 0, 'O Tratado de Assunção criou o bloco.'],
        ['O Brexit foi:', ['a saída do Reino Unido da União Europeia', 'a entrada do Brasil na OTAN', 'a criação do euro'], 0, 'O Reino Unido deixou oficialmente a UE em 2020.'],
        ['No mercado comum, além das mercadorias, circulam livremente:', ['pessoas, serviços e capitais', 'apenas produtos agrícolas', 'somente turistas'], 0, 'É um estágio acima da união aduaneira.'],
        ['Os membros permanentes do Conselho de Segurança da ONU têm:', ['poder de veto sobre as decisões', 'mandato de dois anos', 'nenhum poder especial'], 0, 'EUA, Rússia, China, Reino Unido e França podem vetar resoluções.'],
        ['O povo curdo é conhecido por:', ['ser o maior povo sem Estado próprio', 'viver apenas no Brasil', 'ter fundado a União Europeia'], 0, 'Os curdos estão divididos entre Turquia, Iraque, Irã e Síria.'],
        ['Um país com PIB per capita alto pode ter muita pobreza porque:', ['o PIB per capita é uma média e não mostra a concentração de renda', 'o PIB não mede nada', 'a pobreza não existe em países ricos'], 0, 'A média esconde a desigualdade; por isso se usa o índice de Gini.'],
        ['A divisão Norte-Sul no mundo se refere:', ['à diferença de desenvolvimento econômico entre países', 'apenas à posição em relação ao Equador', 'à divisão entre Ocidente e Oriente'], 0, 'É uma divisão econômica: a Austrália, no hemisfério sul, faz parte do "Norte".'],
    ],
}]

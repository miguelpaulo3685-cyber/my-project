MATERIA = 'Linguagens'
CHAVE = 'linguagens'
ICONE = '📖'
TREINAR = ('linguagens', 'Linguagens')

MODULOS = [{
    'id': 'lin1', 'numero': 1, 'nome': 'Língua e comunicação', 'sobre': 'Funções da linguagem, variação linguística, gêneros textuais e tecnologias da informação.',
    'aulas': [
        {
            'id': 'funcoes-linguagem', 'icone': '📡',
            'titulo': 'Funções da linguagem',
            'abre': 'Todo texto tem um objetivo principal: informar, emocionar, convencer, explicar a própria língua... O linguista Roman Jakobson organizou isso em seis funções. Toque em cada uma.',
            'cena': {'tipo': 'partes', 'titulo': 'As seis funções', 'itens': [
                ['referencial', '📰', 'Referencial (denotativa)', 'Foco no <b>assunto</b> (referente). Informa de forma objetiva, em 3ª pessoa. Ex.: notícias, textos científicos, verbetes.'],
                ['emotiva', '💖', 'Emotiva (expressiva)', 'Foco no <b>emissor</b>. Mostra sentimentos e opiniões, em 1ª pessoa, com exclamações. Ex.: diários, cartas pessoais, poemas líricos.'],
                ['conativa', '👉', 'Conativa (apelativa)', 'Foco no <b>receptor</b>. Quer convencer ou dar ordem: verbos no imperativo, vocativo, "você". Ex.: propagandas, discursos.'],
                ['poetica', '🎨', 'Poética', 'Foco na <b>mensagem</b>: na forma, no som, no ritmo, na escolha das palavras. Ex.: poemas, slogans criativos, letras de música.'],
                ['fatica', '📞', 'Fática', 'Foco no <b>canal</b>: testar ou manter o contato. Ex.: "Alô?", "Tá me ouvindo?", "Né?", cumprimentos.'],
                ['metalinguistica', '🔁', 'Metalinguística', 'Foco no <b>código</b>: a linguagem falando dela mesma. Ex.: dicionário, gramática, poema sobre fazer poemas, filme sobre cinema.'],
                ['predominio', '⚖️', 'Predominância', 'Um texto pode ter várias funções, mas o ENEM pergunta qual <b>predomina</b>: qual é o objetivo principal.']]},
            'blocos': [
                ['Os elementos da comunicação', [
                    'Toda comunicação tem um <b>emissor</b> (quem fala), um <b>receptor</b> (quem recebe), uma <b>mensagem</b>, um <b>código</b> (a língua), um <b>canal</b> (o meio) e um <b>referente</b> (o assunto). Cada função da linguagem coloca o foco em um desses elementos.']],
                ['Como identificar', [
                    'Pergunte: "<b>qual é a intenção principal do texto?</b>". Informar é referencial; expressar sentimentos é emotiva; convencer o leitor é conativa; brincar com a forma é poética; manter contato é fática; explicar a própria linguagem é metalinguística.']],
                ['Pistas na gramática', [
                    'Imperativo e "você" indicam a <b>conativa</b>. 1ª pessoa e exclamações indicam a <b>emotiva</b>. Rimas, trocadilhos e sonoridade indicam a <b>poética</b>. Definições de palavras indicam a <b>metalinguística</b>.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: um anúncio por dentro', 'passos': [
                [2600, 'Anúncio: "Você merece o melhor. Experimente!"', '📺', 'anúncio'],
                [2600, '"Você" e o imperativo "experimente" falam com o leitor.', '👉', 'receptor'],
                [2800, 'A intenção é convencer a comprar.', '🛒', 'convencer'],
                [2800, 'Função predominante: conativa.', '✅', 'conativa']],
                'fecho': 'função conativa'},
            'enem': [
                'Cada função foca um elemento: emissor, receptor, mensagem, código, canal, referente.',
                '<b>Conativa</b>: imperativo e "você" (propaganda).',
                '<b>Metalinguística</b>: a linguagem falando de si mesma.',
                'O ENEM pede a função <b>predominante</b>.'],
            'perguntas': [
                ['Um verbete de dicionário que explica o significado da palavra "saudade" tem predomínio da função:', ['metalinguística', 'fática', 'conativa'], 0, 'Usa a língua para explicar a própria língua.'],
                ['O cartaz "Vacine-se! Proteja quem você ama." apresenta predomínio da função:', ['conativa', 'emotiva', 'referencial'], 0, 'Imperativo e apelo ao leitor.']],
        },
        {
            'id': 'variacao-linguistica', 'icone': '🗣️',
            'titulo': 'Variação linguística',
            'abre': '"Biscoito" ou "bolacha"? "Mandioca", "aipim" ou "macaxeira"? A língua muda conforme o lugar, o grupo e a situação. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['Quem fala diferente da norma-padrão está falando "errado".', False, 'Mito. Toda variedade tem regras próprias. O que existe é adequação ou inadequação à situação. Julgar alguém pela fala é <b>preconceito linguístico</b>.'],
                ['O português falado no Nordeste é diferente do falado no Sul, e os dois são legítimos.', True, 'Verdade. Essa é a variação <b>regional</b> (diatópica).'],
                ['Gírias de um grupo de jovens são um exemplo de variação social.', True, 'Verdade. Grupos sociais, profissões e faixas etárias têm suas próprias formas de falar.'],
                ['A língua de hoje é igual à de 200 anos atrás.', False, 'Mito. A língua muda com o tempo: "vossa mercê" virou "vosmecê", que virou "você". É a variação <b>histórica</b>.'],
                ['Num documento oficial, o mais adequado é usar a norma-padrão.', True, 'Verdade. A situação formal pede a linguagem formal. Isso é variação <b>situacional</b>.'],
                ['O preconceito linguístico afeta principalmente falantes de regiões e grupos sociais menos prestigiados.', True, 'Verdade. Por isso o ENEM valoriza o respeito às variedades e critica esse preconceito.']]},
            'blocos': [
                ['Uma língua, muitas formas', [
                    'A língua portuguesa não é uma só coisa: ela varia. A <b>variação regional</b> depende do lugar; a <b>social</b>, do grupo (idade, profissão, escolaridade); a <b>histórica</b>, da época; a <b>situacional</b>, do contexto (formal ou informal).']],
                ['Norma-padrão e adequação', [
                    'A <b>norma-padrão</b> é o modelo ensinado na escola e usado em textos formais, como a redação do ENEM. Ela não é a única correta: é a mais <b>adequada</b> a certas situações. Numa conversa entre amigos, falar de forma muito formal também seria inadequado.']],
                ['Preconceito linguístico', [
                    'Rir do sotaque ou do jeito de falar de alguém é <b>preconceito linguístico</b>, como mostrou o linguista Marcos Bagno. O ENEM costuma trazer textos (tirinhas, letras de música, poemas) com marcas de oralidade e pedir que o aluno reconheça a variedade e seu valor.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: falar de acordo com a situação', 'passos': [
                [2600, 'Com os amigos: "E aí, beleza? Bora no rolê?"', '😎', 'informal'],
                [2600, 'Na entrevista de emprego: "Bom dia, é um prazer."', '👔', 'formal'],
                [2800, 'A mesma pessoa usa variedades diferentes.', '🔄', 'adequação'],
                [2800, 'Nenhuma é errada: cada uma serve a uma situação.', '✅', 'situação']],
                'fecho': 'variação situacional'},
            'enem': [
                'Tipos: <b>regional</b>, <b>social</b>, <b>histórica</b>, <b>situacional</b>.',
                'Não há "certo e errado", há <b>adequação</b> à situação.',
                '<b>Preconceito linguístico</b> é criticado.',
                'Marcas de oralidade em poemas e músicas são recursos expressivos.'],
            'perguntas': [
                ['O uso de "mandioca", "aipim" ou "macaxeira" para o mesmo alimento é um exemplo de variação:', ['regional', 'histórica', 'situacional'], 0, 'Depende do lugar onde a pessoa vive.'],
                ['Segundo a visão da linguística, o preconceito linguístico consiste em:', ['discriminar alguém pelo seu modo de falar', 'usar a norma-padrão em textos formais', 'aprender uma língua estrangeira'], 0, 'Toda variedade é legítima.']],
        },
        {
            'id': 'generos-textuais', 'icone': '📝',
            'titulo': 'Gêneros e tipos textuais',
            'abre': 'Receita, notícia, crônica, meme, carta aberta: cada gênero tem uma função e uma forma. Toque em cada um para ver como ele funciona.',
            'cena': {'tipo': 'partes', 'titulo': 'Tipos e gêneros', 'itens': [
                ['narrativo', '📖', 'Tipo narrativo', 'Conta fatos com personagens, tempo e espaço. Aparece em contos, crônicas, romances, notícias.'],
                ['descritivo', '🖼️', 'Tipo descritivo', 'Mostra características de um ser, lugar ou objeto. Muitos adjetivos.'],
                ['dissertativo', '💭', 'Tipo dissertativo-argumentativo', 'Defende um ponto de vista com argumentos. É o tipo da <b>redação do ENEM</b>, do artigo de opinião e do editorial.'],
                ['expositivo', '📚', 'Tipo expositivo', 'Explica um assunto sem defender opinião. Textos didáticos e verbetes.'],
                ['injuntivo', '📋', 'Tipo injuntivo', 'Orienta o leitor a fazer algo: verbos no imperativo. Receitas, manuais, bulas.'],
                ['cronica', '☕', 'Crônica', 'Gênero curto que parte de um fato do cotidiano, com tom leve, humor ou reflexão. Muito cobrada no ENEM.'],
                ['digitais', '📱', 'Gêneros digitais', 'Memes, posts, tuítes, e-mails e podcasts também são gêneros, com linguagem e formato próprios.']]},
            'blocos': [
                ['Tipo não é gênero', [
                    'O <b>tipo textual</b> é a forma de organizar o texto: narrar, descrever, argumentar, expor ou orientar. Há poucos tipos. O <b>gênero textual</b> é o texto como ele circula na sociedade: notícia, receita, crônica, charge, meme. Há infinitos gêneros, e um gênero pode misturar tipos.']],
                ['Função social', [
                    'Cada gênero existe para cumprir uma <b>função social</b>: a notícia informa, o anúncio vende, a receita ensina, a charge critica com humor. No ENEM, identificar o gênero e sua finalidade é o primeiro passo para entender a questão.']],
                ['Gêneros mais cobrados', [
                    'Aparecem muito: <b>charge</b> e <b>tirinha</b> (humor e crítica), <b>crônica</b>, <b>artigo de opinião</b>, <b>anúncio publicitário</b>, <b>poema</b>, <b>notícia</b> e <b>reportagem</b>, além dos gêneros digitais.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: um assunto, vários gêneros', 'passos': [
                [2600, 'Assunto: a falta de água na cidade.', '💧', 'assunto'],
                [2600, 'Notícia: informa o que aconteceu.', '📰', 'informar'],
                [2800, 'Charge: critica com humor.', '😂', 'criticar'],
                [2800, 'Artigo de opinião: defende um ponto de vista.', '💭', 'argumentar']],
                'fecho': 'gênero e função social'},
            'enem': [
                '<b>Tipo</b> (narrar, descrever, argumentar, expor, orientar) ≠ <b>gênero</b>.',
                'Todo gênero tem uma <b>função social</b>.',
                'Redação do ENEM: tipo <b>dissertativo-argumentativo</b>.',
                'Charges, tirinhas e crônicas aparecem muito.'],
            'perguntas': [
                ['Uma receita de bolo é um gênero em que predomina o tipo:', ['injuntivo', 'narrativo', 'dissertativo'], 0, 'Ela orienta o leitor com verbos no imperativo.'],
                ['A crônica é um gênero que geralmente:', ['parte de um fato do cotidiano, com tom leve ou reflexivo', 'apresenta dados científicos', 'ensina a montar um aparelho'], 0, 'É um texto curto sobre o dia a dia.']],
        },
        {
            'id': 'tecnologias-informacao', 'icone': '🌐',
            'titulo': 'Tecnologias da informação e comunicação',
            'abre': 'Celular, redes sociais, algoritmos, fake news, inteligência artificial: o ENEM tem uma competência inteira sobre como as tecnologias mudam a forma de ler, escrever e conviver. Toque em cada tema.',
            'cena': {'tipo': 'partes', 'titulo': 'O que o ENEM cobra sobre tecnologia', 'itens': [
                ['hipertexto', '🔗', 'Hipertexto', 'Texto com <b>links</b> que levam a outros textos. A leitura deixa de ser linear: cada leitor escolhe o próprio caminho.'],
                ['multimodal', '🎞️', 'Texto multimodal', 'Junta palavra, imagem, som, vídeo e emoji. Memes, posts e infográficos só fazem sentido lendo <b>todas as linguagens juntas</b>.'],
                ['internetes', '💬', 'Linguagem da internet', 'Abreviações ("vc", "tb"), emojis e risadas escritas ("kkk") são uma <b>variedade adequada</b> ao contexto digital, não um "erro". O problema é usá-las onde se exige a norma-padrão.'],
                ['algoritmo', '🤖', 'Algoritmos e bolhas', 'As plataformas escolhem o que você vê a partir do que você já curtiu. Isso cria <b>bolhas</b> (câmaras de eco), em que a pessoa só encontra opiniões parecidas com a sua.'],
                ['fake', '🚩', 'Fake news e desinformação', 'Notícia falsa com cara de verdadeira: título alarmante, sem fonte, apelo à emoção, pedido de "compartilhe já". Checar a fonte, a data e outros veículos é o antídoto.'],
                ['exclusao', '📵', 'Exclusão digital', 'Nem todo mundo tem internet boa, aparelho ou saber usar as ferramentas. A desigualdade de acesso vira desigualdade de oportunidades (estudo, trabalho, serviços públicos).'],
                ['dados', '🔒', 'Privacidade e dados', 'Tudo o que fazemos on-line gera dados, que têm valor comercial. A <b>LGPD</b> (Lei Geral de Proteção de Dados) regula como empresas podem coletar e usar essas informações.'],
                ['ia', '🧠', 'Inteligência artificial', 'Programas que geram textos, imagens e vozes. Trazem ganhos, mas também <b>deepfakes</b>, dúvidas sobre autoria e a necessidade de checar o que é produzido.']]},
            'blocos': [
                ['Tecnologia muda a linguagem', [
                    'Cada nova tecnologia cria <b>novos gêneros</b> e novas formas de ler e escrever: a carta virou e-mail, o bilhete virou mensagem de áudio, o diário virou story. O ENEM quer que você reconheça essas mudanças e a <b>função social</b> de cada gênero digital.',
                    'Na leitura de textos digitais, observe o <b>suporte</b> (rede social, site, aplicativo), o <b>público</b> e os <b>recursos multimodais</b>: muitas vezes a resposta está na relação entre a imagem, o texto e o contexto em que ele circula.']],
                ['Olhar crítico', [
                    'As questões quase nunca pedem que você seja "contra" ou "a favor" da tecnologia. Elas cobram um <b>olhar crítico</b>: reconhecer benefícios (acesso à informação, participação, comunicação rápida) e riscos (desinformação, bolhas, vício, exposição de dados, discurso de ódio).',
                    'Desconfie de alternativas extremas, como "a internet acabou com a leitura" ou "a tecnologia resolve todos os problemas". A resposta certa costuma reconhecer os dois lados.']],
                ['Como checar uma informação', [
                    'Antes de acreditar ou compartilhar: <b>quem</b> publicou? Há <b>fonte</b> e data? <b>Outros veículos</b> confiáveis dizem o mesmo? O título bate com o texto? A imagem é antiga ou foi tirada de contexto? Agências de checagem ajudam nessa tarefa.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: como uma notícia falsa se espalha', 'passos': [
                [2600, 'Alguém cria um título alarmante, sem fonte.', '🚩', 'criação'],
                [2600, 'O texto mexe com o medo ou a raiva de quem lê.', '😡', 'emoção'],
                [2800, 'O algoritmo entrega para quem já pensa parecido.', '🤖', 'bolha'],
                [2800, 'Cada compartilhamento dá a impressão de que é verdade.', '🔁', 'viralização']],
                'fecho': 'desinformação'},
            'enem': [
                '<b>Hipertexto</b>: leitura não linear, por links.',
                'Texto <b>multimodal</b>: leia palavra, imagem e som juntos.',
                'Internetês é <b>adequado</b> ao contexto digital, não "erro".',
                'Algoritmos criam <b>bolhas</b>; fake news usam emoção e não têm fonte.',
                'Prefira alternativas que mostram <b>benefícios e riscos</b>, sem extremos.'],
            'perguntas': [
                ['Um texto digital com links que levam o leitor a outros conteúdos, permitindo uma leitura não linear, é chamado de:', ['hipertexto', 'texto injuntivo', 'paráfrase'], 0, 'Os links fazem cada leitor seguir o próprio caminho.'],
                ['Uma pessoa que só recebe nas redes notícias que confirmam o que ela já pensa está dentro de:', ['uma bolha criada pelos algoritmos', 'uma variação regional', 'um texto metalinguístico'], 0, 'O algoritmo mostra o que se parece com o que ela já curtiu.']],
        },
    ],
    'teste': [
        ['Um texto em que o eu lírico expressa sua tristeza, em 1ª pessoa e com exclamações, tem predomínio da função:', ['emotiva', 'referencial', 'fática'], 0, 'O foco está no emissor e em seus sentimentos.'],
        ['Expressões como "Alô?", "Está me ouvindo?" caracterizam a função:', ['fática', 'poética', 'metalinguística'], 0, 'O objetivo é testar ou manter o canal de comunicação.'],
        ['Um poema que fala sobre como é difícil escrever um poema apresenta a função:', ['metalinguística', 'conativa', 'referencial'], 0, 'É a linguagem refletindo sobre si mesma.'],
        ['Uma notícia de jornal sobre a alta da inflação tem predomínio da função:', ['referencial', 'emotiva', 'fática'], 0, 'Informa de forma objetiva, com foco no assunto.'],
        ['A troca de "vossa mercê" por "você" ao longo dos séculos é exemplo de variação:', ['histórica', 'regional', 'situacional'], 0, 'A língua muda com o tempo.'],
        ['Em relação às variedades linguísticas, a postura mais adequada é:', ['reconhecer que todas são legítimas e usar a mais adequada a cada situação', 'considerar errada qualquer fala fora da norma-padrão', 'proibir as gírias'], 0, 'A adequação depende do contexto.'],
        ['A redação do ENEM exige um texto do tipo:', ['dissertativo-argumentativo', 'narrativo', 'injuntivo'], 0, 'É preciso defender um ponto de vista com argumentos.'],
        ['A diferença entre tipo e gênero textual é que:', ['o tipo é a forma de organização do texto, e o gênero é o texto como circula na sociedade', 'são a mesma coisa', 'o gênero é sempre narrativo'], 0, 'Há poucos tipos e muitos gêneros.'],
        ['Uma charge geralmente tem como objetivo:', ['criticar um fato ou comportamento com humor', 'ensinar uma receita', 'definir uma palavra'], 0, 'Ela combina imagem, humor e crítica.'],
        ['Uma postagem que viraliza com título alarmante, sem fonte e pedindo "compartilhe antes que apaguem" apresenta características de:', ['desinformação (fake news)', 'texto científico', 'linguagem metalinguística'], 0, 'Emoção, urgência e ausência de fonte são sinais de notícia falsa.'],
    ],
}, {
    'id': 'lin2', 'numero': 2, 'nome': 'Leitura e sentido', 'sobre': 'Interpretação de texto, coesão e coerência, figuras de linguagem e textos que tentam convencer.',
    'aulas': [
        {
            'id': 'interpretacao-texto', 'icone': '🔍',
            'titulo': 'Interpretação de texto',
            'abre': 'Mais da metade da prova de Linguagens é leitura. Interpretar bem é perceber o que o texto diz, o que ele sugere e o que ele não diz. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['A resposta certa pode trazer uma informação que não está no texto, desde que seja verdadeira.', False, 'Mito. No ENEM, a resposta precisa ser sustentada pelo texto. Alternativa "verdadeira, mas fora do texto" é uma armadilha comum.'],
                ['Ler o enunciado antes do texto ajuda a saber o que procurar.', True, 'Verdade. Saber o que a questão pede deixa a leitura mais focada.'],
                ['Inferir é tirar uma conclusão a partir de pistas do texto, mesmo que ela não esteja escrita.', True, 'Verdade. A inferência se apoia no texto; não é imaginação livre.'],
                ['Alternativas com "sempre", "nunca" e "todos" costumam ser corretas.', False, 'Mito. Palavras absolutas costumam generalizar demais e tornar a alternativa errada.'],
                ['Ironia é dizer o contrário do que se pensa, e o contexto ajuda a perceber.', True, 'Verdade. Tirinhas e charges usam muito a ironia.'],
                ['Prestar atenção à fonte, ao autor e à data ajuda a entender o texto.', True, 'Verdade. O contexto de produção mostra a intenção e o público do texto.']]},
            'blocos': [
                ['Compreender e interpretar', [
                    '<b>Compreender</b> é entender o que está escrito, as informações <b>explícitas</b>. <b>Interpretar</b> é ir além: perceber as informações <b>implícitas</b>, os pressupostos, a ironia e a intenção do autor, sempre com base em pistas do próprio texto.']],
                ['Um método', [
                    'Leia o <b>enunciado</b> primeiro. Depois o texto, observando título, fonte e data. Identifique o <b>tema</b> e a <b>tese</b> (a ideia principal). Por fim, elimine as alternativas que <b>extrapolam</b> (vão além do texto), <b>reduzem</b> (falam só de um detalhe) ou <b>contradizem</b> o texto.']],
                ['Textos não verbais', [
                    'Imagens, gráficos, charges e tirinhas também são lidos. Observe expressões, cores, balões e a relação entre imagem e palavra. Muitas vezes o humor nasce da <b>quebra de expectativa</b> no último quadrinho.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: eliminando alternativas', 'passos': [
                [2600, 'Alternativa A vai além do que o texto diz: extrapola.', '🚀', 'extrapola'],
                [2600, 'Alternativa B fala só de um detalhe: reduz.', '🔬', 'reduz'],
                [2800, 'Alternativa C diz o contrário do texto: contradiz.', '❌', 'contradiz'],
                [2800, 'Sobra a que é sustentada pelo texto.', '✅', 'correta']],
                'fecho': 'resposta sustentada pelo texto'},
            'enem': [
                'Explícito (escrito) × <b>implícito</b> (inferido a partir de pistas).',
                'Armadilhas: alternativas que <b>extrapolam</b>, <b>reduzem</b> ou <b>contradizem</b>.',
                'Leia o enunciado antes; observe fonte e data.',
                'Ironia e quebra de expectativa em tirinhas e charges.'],
            'perguntas': [
                ['Uma alternativa que apresenta uma ideia correta sobre o tema, mas que não aparece no texto, deve ser:', ['descartada, pois extrapola o texto', 'escolhida, pois é verdadeira', 'considerada sempre correta'], 0, 'A resposta precisa ser sustentada pelo texto.'],
                ['Inferir uma informação significa:', ['concluir algo a partir de pistas do texto', 'copiar uma frase do texto', 'inventar uma ideia sem base no texto'], 0, 'A inferência parte do que o texto oferece.']],
        },
        {
            'id': 'coesao-coerencia', 'icone': '🧩',
            'titulo': 'Coesão e coerência',
            'abre': 'Um texto não é um monte de frases soltas. A coesão liga as partes; a coerência dá sentido ao todo. Toque em cada recurso.',
            'cena': {'tipo': 'partes', 'titulo': 'O que mantém um texto de pé', 'itens': [
                ['coesao', '🔗', 'Coesão', 'É a <b>ligação</b> entre as palavras, frases e parágrafos, feita por pronomes, conjunções, sinônimos e outros recursos. É a "costura" visível do texto.'],
                ['coerencia', '💡', 'Coerência', 'É a <b>lógica</b> e o sentido do texto: as ideias não se contradizem e fazem sentido no contexto.'],
                ['referencial', '👆', 'Coesão referencial', 'Retomar algo já dito sem repetir: "Machado de Assis escreveu muito. <b>Ele</b> fundou a ABL. <b>O escritor</b>..."'],
                ['sequencial', '➡️', 'Coesão sequencial', 'Ligar as ideias com conectivos que mostram a relação entre elas: <b>porém</b>, <b>portanto</b>, <b>além disso</b>, <b>porque</b>.'],
                ['anafora', '⬅️', 'Anáfora e catáfora', 'Anáfora retoma algo que veio <b>antes</b>; catáfora anuncia algo que vem <b>depois</b> ("Quero só <b>isto</b>: paz").'],
                ['elipse', '🫥', 'Elipse', 'Omitir um termo que fica subentendido: "Ana chegou cedo. ___ Trouxe o bolo."'],
                ['incoerente', '🌀', 'Texto incoerente', '"Estava chovendo muito, por isso fui à praia tomar sol." A frase está ligada, mas não faz sentido: tem coesão sem coerência.']]},
            'blocos': [
                ['Ligação e sentido', [
                    'A <b>coesão</b> é a conexão gramatical entre as partes do texto. A <b>coerência</b> é a conexão lógica das ideias. Um texto pode ter frases bem ligadas e ainda assim ser incoerente, se as ideias se contradizem.']],
                ['Retomar sem repetir', [
                    'Repetir a mesma palavra várias vezes deixa o texto pobre. Para evitar isso, usamos <b>pronomes</b> (ele, este, cujo), <b>sinônimos</b> e expressões equivalentes ("o presidente", "o chefe do Executivo") e a <b>elipse</b>. No ENEM, é comum perguntar a que termo um pronome se refere.']],
                ['Na redação', [
                    'A <b>competência 4</b> da redação do ENEM avalia justamente os mecanismos de coesão: conectivos entre parágrafos e dentro deles, e retomadas bem feitas. Um bom texto usa conectivos variados e adequados à relação de sentido.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: retomando sem repetir', 'passos': [
                [2600, '"A Amazônia é a maior floresta tropical do mundo."', '🌳', 'termo'],
                [2600, '"Ela abriga milhões de espécies." (pronome)', '👆', 'pronome'],
                [2800, '"A floresta também regula as chuvas." (sinônimo)', '🔁', 'sinônimo'],
                [2800, 'O texto avança sem repetir a mesma palavra.', '✅', 'coesão']],
                'fecho': 'coesão referencial'},
            'enem': [
                '<b>Coesão</b>: ligação gramatical. <b>Coerência</b>: lógica e sentido.',
                'Coesão <b>referencial</b> (pronomes, sinônimos) e <b>sequencial</b> (conectivos).',
                'Anáfora (retoma) e catáfora (antecipa); elipse (omite).',
                'Competência 4 da redação: mecanismos de coesão.'],
            'perguntas': [
                ['Em "Os alunos chegaram cedo. Eles queriam lugares na frente.", o pronome "Eles" é um recurso de:', ['coesão referencial', 'coesão sequencial', 'incoerência'], 0, 'Retoma "os alunos" sem repeti-lo.'],
                ['A frase "Estava muito frio, por isso fui à praia de biquíni tomar sol." apresenta problema de:', ['coerência', 'ortografia', 'acentuação'], 0, 'A relação de causa não faz sentido.']],
        },
        {'id': 'figuras-de-linguagem', 'titulo': 'Figuras de linguagem', 'icone': '💬', 'existente': True},
        {
            'id': 'propaganda-argumentacao', 'icone': '📣',
            'titulo': 'Propaganda e argumentação',
            'abre': 'Anúncios, campanhas, charges e posts tentam convencer você de alguma coisa. O ENEM quer que você perceba como eles fazem isso. Toque em cada estratégia.',
            'cena': {'tipo': 'partes', 'titulo': 'Estratégias para convencer', 'itens': [
                ['imperativo', '👉', 'Fala direto com você', '"<b>Compre</b> já!", "<b>Doe</b> sangue". O verbo no imperativo e o "você" marcam a <b>função apelativa</b> (conativa) da linguagem.'],
                ['imagem', '🖼️', 'Imagem e texto juntos', 'Num anúncio, a imagem e as palavras se completam. Muitas questões só têm resposta se você ler os dois juntos.'],
                ['trocadilho', '🎭', 'Duplo sentido', 'Anúncios adoram a <b>ambiguidade</b> proposital: uma palavra com dois sentidos chama a atenção e faz o leitor pensar.'],
                ['autoridade', '🩺', 'Argumento de autoridade', 'Citar um especialista, uma pesquisa ou uma instituição respeitada para dar credibilidade: "Segundo a OMS...".'],
                ['dados', '📊', 'Dados e números', 'Estatísticas convencem porque parecem objetivas. Mas confira a fonte e o que o número realmente mostra.'],
                ['exemplo', '🧍', 'Exemplo e depoimento', 'Uma história real ou um caso concreto aproxima o leitor e torna a ideia mais fácil de aceitar.'],
                ['emocao', '💓', 'Apelo à emoção', 'Medo, culpa, afeto, orgulho. Campanhas de trânsito e de doação usam muito esse recurso.'],
                ['falacia', '🚩', 'Falácias', 'Argumentos que parecem bons, mas são falhos: <b>generalizar</b> a partir de um caso, <b>atacar a pessoa</b> em vez da ideia, ou dizer que algo é certo "porque todo mundo faz".']]},
            'blocos': [
                ['Publicidade e propaganda', [
                    'Na prática, muita gente usa as duas palavras como sinônimos. Mas há uma diferença útil: a <b>publicidade</b> quer vender um produto ou serviço; a <b>propaganda</b> quer divulgar uma ideia ou mudar um comportamento, como uma campanha de vacinação ou contra o racismo.',
                    'Nos dois casos, o texto é feito para <b>persuadir</b>: fala diretamente com o leitor, usa frases curtas e criativas e combina linguagem verbal e não verbal.']],
                ['Convencer e persuadir', [
                    '<b>Convencer</b> é ganhar a adesão pela razão, com argumentos e provas. <b>Persuadir</b> é levar alguém a agir, mexendo também com a emoção. Um bom texto argumentativo faz as duas coisas.',
                    'Em textos de opinião, encontre primeiro a <b>tese</b> (o ponto de vista defendido) e depois os <b>argumentos</b> que a sustentam. É isso que a maioria das questões pede.']],
                ['Leitor crítico', [
                    'Charges, memes e notícias falsas também argumentam. Pergunte sempre: quem está falando, para quem, com que intenção e com que provas? Desconfie de títulos alarmantes, de dados sem fonte e de textos que só despertam raiva.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: como um anúncio é montado', 'passos': [
                [2600, 'Uma imagem forte chama a atenção.', '🖼️', 'imagem'],
                [2600, 'Uma frase curta, com duplo sentido, faz o leitor pensar.', '🎭', 'texto'],
                [2800, 'O verbo no imperativo fala direto com o leitor.', '👉', 'apelo'],
                [2800, 'A marca ou a instituição aparece no fim, assinando a mensagem.', '🏷️', 'assinatura']],
                'fecho': 'função apelativa'},
            'enem': [
                'Anúncio e campanha = <b>função apelativa</b>: imperativo, "você", vocativo.',
                'Leia <b>imagem e texto juntos</b>: a resposta costuma estar na relação entre os dois.',
                'Saiba nomear os argumentos: <b>autoridade</b>, dados, exemplo, causa e consequência, comparação.',
                'Ambiguidade em anúncio quase sempre é <b>intencional</b>.'],
            'perguntas': [
                ['Em uma campanha com a frase "Doe sangue. Salve vidas.", predomina a função:', ['referencial', 'apelativa', 'metalinguística'], 1, 'O verbo no imperativo busca convencer o leitor a agir.'],
                ['"Segundo pesquisa da Fiocruz, 8 em cada 10..." é um exemplo de argumento:', ['de autoridade, apoiado em dados', 'de ataque pessoal', 'por generalização apressada'], 0, 'Cita uma instituição respeitada e números.']],
        },
    ],
    'teste': [
        ['Informações implícitas em um texto são aquelas que:', ['não estão escritas, mas podem ser deduzidas por pistas do texto', 'estão escritas com todas as letras', 'não têm relação com o texto'], 0, 'Elas exigem inferência.'],
        ['Em um anúncio, o uso do verbo no imperativo ("Experimente!", "Venha!") indica o predomínio da função:', ['apelativa (conativa)', 'referencial', 'poética'], 0, 'O texto se dirige ao leitor para levá-lo a agir.'],
        ['A ironia consiste em:', ['dizer o contrário do que se pretende, com o contexto revelando a intenção', 'exagerar uma ideia', 'comparar dois elementos com "como"'], 0, 'O sentido real é oposto ao literal.'],
        ['Em muitas tirinhas, o humor surge:', ['da quebra de expectativa no último quadrinho', 'da ausência de imagens', 'de dados estatísticos'], 0, 'O desfecho inesperado provoca o riso.'],
        ['A coesão textual diz respeito:', ['à ligação entre as partes do texto por meio de recursos linguísticos', 'apenas à ortografia', 'ao tamanho do texto'], 0, 'É a "costura" do texto.'],
        ['Os conectivos "porém", "portanto" e "além disso" são recursos de:', ['coesão sequencial', 'coesão referencial', 'metalinguagem'], 0, 'Eles ligam ideias e mostram a relação entre elas.'],
        ['Em "Quero apenas isto: que você seja feliz.", o pronome "isto" antecipa uma informação. Esse recurso se chama:', ['catáfora', 'anáfora', 'elipse'], 0, 'A catáfora aponta para algo que vem depois.'],
        ['Um texto que defende uma ideia citando a opinião de um especialista usa o argumento:', ['de autoridade', 'por generalização', 'de ataque pessoal'], 0, 'A credibilidade vem de quem é citado.'],
        ['A metáfora é uma figura de linguagem que:', ['faz uma comparação implícita, sem o "como"', 'repete o mesmo som de consoantes', 'atenua uma ideia desagradável'], 0, 'Ex.: "Meu coração é um balde despejado."'],
        ['A frase "Já disse um milhão de vezes!" apresenta:', ['hipérbole', 'eufemismo', 'antítese'], 0, 'É um exagero intencional.'],
    ],
}, {
    'id': 'lin3', 'numero': 3, 'nome': 'Gramática no texto', 'sobre': 'Pronomes e referência, conectivos e pontuação: a gramática que o ENEM cobra.',
    'aulas': [
        {
            'id': 'pronomes-referencia', 'icone': '👆',
            'titulo': 'Pronomes e referência',
            'abre': 'O ENEM quase não pede regra decorada: ele pergunta o que um pronome retoma e que efeito ele cria no texto. Toque em cada tipo.',
            'cena': {'tipo': 'partes', 'titulo': 'Os pronomes no texto', 'itens': [
                ['pessoais', '🙋', 'Pessoais', 'Eu, tu, ele, nós, vós, eles (retos) e me, te, o, a, lhe (oblíquos). Retomam pessoas e coisas: "Vi a Ana e <b>a</b> cumprimentei."'],
                ['demonstrativos', '👉', 'Demonstrativos', '<b>Este/isto</b>: perto de quem fala ou o que vai ser dito. <b>Esse/isso</b>: perto de quem ouve ou o que já foi dito. <b>Aquele</b>: longe dos dois.'],
                ['relativos', '🔗', 'Relativos', '<b>Que</b>, <b>o qual</b>, <b>cujo</b>, <b>onde</b>: retomam um termo e iniciam uma nova oração. "O livro <b>que</b> li"; "O autor <b>cujo</b> livro li"; "A cidade <b>onde</b> nasci".'],
                ['possessivos', '👜', 'Possessivos', 'Meu, teu, seu, nosso... Atenção: "seu" pode ser ambíguo. "Ana disse a Pedro que <b>seu</b> carro sumiu." O carro é de quem?'],
                ['tratamento', '🎩', 'De tratamento', '<b>Você</b>, <b>senhor</b>, <b>Vossa Excelência</b>... Mostram o grau de formalidade entre as pessoas.'],
                ['cujo', '⚠️', 'Uso de "cujo"', 'Indica posse e concorda com o que vem depois, sem artigo: "o aluno <b>cuja</b> nota subiu" (e nunca "cujo a").'],
                ['onde', '📍', 'Uso de "onde"', 'Na norma-padrão, "onde" retoma <b>lugar</b>. Para situações e tempos, use "em que": "o momento <b>em que</b> saí".']]},
            'blocos': [
                ['Pronomes como ponte', [
                    'Os pronomes ajudam a <b>retomar</b> termos e a evitar repetições, construindo a coesão. A pergunta típica do ENEM é: "o pronome destacado se refere a qual termo?". Para responder, volte ao texto e teste substituir o pronome pelo termo.']],
                ['Ambiguidade', [
                    'Quando um pronome pode se referir a mais de um termo, há <b>ambiguidade</b>. Às vezes ela é um problema; às vezes é um recurso proposital de humor, em piadas e propagandas.']],
                ['Tratamento e formalidade', [
                    'A escolha entre "tu", "você", "o senhor" ou "Vossa Senhoria" revela a relação entre os interlocutores e o grau de formalidade. Questões do ENEM exploram isso em cartas, e-mails e diálogos.']],
            ],
            'filme': {'no_bloco': 1, 'rotulo': 'Animação: de quem é o carro?', 'passos': [
                [2600, '"Ana disse a Pedro que seu carro foi roubado."', '🚗', 'frase'],
                [2600, 'O carro é da Ana? Ou do Pedro?', '🤔', 'dúvida'],
                [2800, 'O pronome "seu" pode retomar os dois: ambiguidade.', '⚠️', 'ambiguidade'],
                [2800, 'Solução: "...que o carro dele foi roubado."', '✅', 'clareza']],
                'fecho': 'ambiguidade do possessivo'},
            'enem': [
                'Pergunta típica: a que termo o pronome <b>se refere</b>?',
                '<b>Este</b> (o que vem) × <b>esse</b> (o que já foi dito).',
                '<b>Cujo</b> indica posse; <b>onde</b> retoma lugar.',
                'Pronomes de tratamento revelam o <b>grau de formalidade</b>.'],
            'perguntas': [
                ['Em "Este é o livro cujo autor ganhou o prêmio.", o pronome "cujo" indica:', ['posse', 'lugar', 'tempo'], 0, 'O autor é do livro.'],
                ['Na frase "O professor encontrou o aluno em sua sala.", há ambiguidade porque:', ['não fica claro se a sala é do professor ou do aluno', 'falta o verbo', 'há erro de concordância'], 0, 'O possessivo pode retomar os dois.']],
        },
        {
            'id': 'conectivos', 'icone': '🔀',
            'titulo': 'Conectivos e relações de sentido',
            'abre': '"Mas", "portanto", "embora", "porque": trocar um conectivo pode mudar todo o sentido. Toque em cada relação.',
            'cena': {'tipo': 'partes', 'titulo': 'Que relação o conectivo cria?', 'itens': [
                ['adicao', '➕', 'Adição', '<b>e</b>, <b>além disso</b>, <b>também</b>, <b>não só... mas também</b>. Soma ideias.'],
                ['oposicao', '↔️', 'Oposição (adversidade)', '<b>mas</b>, <b>porém</b>, <b>contudo</b>, <b>entretanto</b>, <b>no entanto</b>. Contrasta ideias.'],
                ['concessao', '🤝', 'Concessão', '<b>embora</b>, <b>apesar de</b>, <b>ainda que</b>, <b>mesmo que</b>. Admite um obstáculo que não impede o fato: "<b>Embora</b> chovesse, saí."'],
                ['causa', '🎯', 'Causa', '<b>porque</b>, <b>pois</b>, <b>já que</b>, <b>visto que</b>, <b>uma vez que</b>. Indica o motivo.'],
                ['conclusao', '🏁', 'Conclusão', '<b>portanto</b>, <b>logo</b>, <b>assim</b>, <b>por isso</b>, <b>dessa forma</b>. Tira uma conclusão.'],
                ['condicao', '❓', 'Condição', '<b>se</b>, <b>caso</b>, <b>desde que</b>, <b>contanto que</b>. Impõe uma condição.'],
                ['finalidade', '🎯', 'Finalidade', '<b>para</b>, <b>a fim de</b>, <b>para que</b>. Indica o objetivo.']]},
            'blocos': [
                ['O conectivo dá a direção', [
                    'Os <b>conectivos</b> (conjunções, preposições e expressões) ligam as ideias e mostram a <b>relação de sentido</b> entre elas. "Estudei, <b>mas</b> não passei" é bem diferente de "Estudei, <b>por isso</b> passei".']],
                ['Oposição × concessão', [
                    'As duas mostram contraste, mas de formas diferentes. Na <b>oposição</b> ("mas", "porém"), a ideia mais forte vem depois do conectivo. Na <b>concessão</b> ("embora"), admite-se um obstáculo que não impede o fato principal. "Embora" pede o verbo no <b>subjuntivo</b>: "embora <b>estivesse</b> cansado".']],
                ['Substituição de conectivos', [
                    'Questão clássica: "o conectivo destacado pode ser substituído, sem mudar o sentido, por...". A resposta precisa ter a <b>mesma relação</b>: "porém" pode virar "contudo"; "pois" (causa) pode virar "porque". Cuidado com conectivos com mais de um sentido, como "como" e "desde que".']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: um conectivo muda tudo', 'passos': [
                [2600, '"Choveu, ______ o jogo aconteceu."', '🌧️', 'frase'],
                [2600, 'Com "mas": o jogo aconteceu apesar da chuva.', '↔️', 'oposição'],
                [2800, 'Com "por isso": choveu, e então o jogo aconteceu? Não faz sentido.', '❌', 'incoerente'],
                [2800, 'O conectivo certo depende da relação entre as ideias.', '✅', 'sentido']],
                'fecho': 'relação de sentido'},
            'enem': [
                'Relações: <b>adição, oposição, concessão, causa, conclusão, condição, finalidade</b>.',
                'Substituir conectivo exige a <b>mesma relação</b> de sentido.',
                '"Embora" (concessão) + subjuntivo.',
                'Conectivos variados valem na competência 4 da redação.'],
            'perguntas': [
                ['Em "Estudou muito; portanto, foi aprovado.", o conectivo "portanto" indica:', ['conclusão', 'oposição', 'condição'], 0, 'A aprovação é a conclusão do estudo.'],
                ['Em "Embora estivesse cansado, terminou o trabalho.", o conectivo "embora" pode ser substituído, sem mudança de sentido, por:', ['ainda que', 'porque', 'portanto'], 0, 'Ambos expressam concessão.']],
        },
        {
            'id': 'pontuacao', 'icone': '❗',
            'titulo': 'Pontuação e sentido',
            'abre': '"Vamos comer, crianças!" e "Vamos comer crianças!": uma vírgula muda tudo. Diga se cada frase é mito ou verdade.',
            'cena': {'tipo': 'mito', 'titulo': 'Mito ou verdade?', 'itens': [
                ['A vírgula serve para marcar a pausa da respiração.', False, 'Mito. A vírgula segue a <b>estrutura da frase</b>, não a respiração. Há pausas sem vírgula e vírgulas sem pausa.'],
                ['Não se separa o sujeito do verbo com vírgula.', True, 'Verdade. "Os alunos<b>,</b> chegaram" está errado. A vírgula não separa termos que andam juntos.'],
                ['O vocativo (quem é chamado) deve vir separado por vírgula.', True, 'Verdade. "Maria, venha cá." O vocativo sempre é isolado.'],
                ['As aspas podem indicar ironia ou sentido diferente do comum.', True, 'Verdade. Ex.: o "honesto" político. Também marcam citações e estrangeirismos.'],
                ['As reticências sempre indicam que o texto foi cortado.', False, 'Mito. Elas também indicam hesitação, suspense, emoção ou ideia que fica no ar.'],
                ['Os dois-pontos podem introduzir uma explicação, uma enumeração ou uma fala.', True, 'Verdade. "Só quero uma coisa: paz."']]},
            'blocos': [
                ['Usos da vírgula', [
                    'A vírgula separa: o <b>vocativo</b> ("Pedro, venha"), o <b>aposto</b> ("Machado, o maior escritor, nasceu no Rio"), <b>adjuntos adverbiais deslocados</b> ("No ENEM, leia com calma"), itens de uma <b>enumeração</b> e orações coordenadas com "mas", "porém". <b>Não</b> se separa sujeito de verbo nem verbo de complemento.']],
                ['Outros sinais', [
                    'O <b>ponto e vírgula</b> separa partes longas ou itens de uma lista. Os <b>dois-pontos</b> anunciam explicação, enumeração ou fala. As <b>aspas</b> marcam citação, ironia ou estrangeirismo. O <b>travessão</b> indica fala de personagem ou destaca um comentário. As <b>reticências</b> mostram hesitação ou suspense.']],
                ['Pontuação como estilo', [
                    'No ENEM, a pontuação aparece pelo <b>efeito de sentido</b>: por que o autor usou exclamações? O que as reticências sugerem? Por que a palavra está entre aspas? Em poemas modernos, a ausência de pontuação também é uma escolha expressiva.']],
            ],
            'filme': {'no_bloco': 0, 'rotulo': 'Animação: o poder de uma vírgula', 'passos': [
                [2600, '"Não, espere." → mandou esperar.', '✋', 'esperar'],
                [2600, '"Não espere." → mandou não esperar.', '🏃', 'não esperar'],
                [2800, 'Mesmas palavras, sentidos opostos.', '🔄', 'sentido'],
                [2800, 'A vírgula segue a estrutura e o sentido da frase.', '✅', 'estrutura']],
                'fecho': 'pontuação e sentido'},
            'enem': [
                'Vírgula segue a <b>estrutura</b>, não a respiração.',
                'Nunca separe <b>sujeito e verbo</b>; sempre isole o <b>vocativo</b> e o aposto.',
                'Aspas: citação, <b>ironia</b>, estrangeirismo.',
                'O ENEM cobra o <b>efeito de sentido</b> da pontuação.'],
            'perguntas': [
                ['Em "Professor, a prova está difícil.", a vírgula separa:', ['o vocativo', 'o sujeito do verbo', 'um aposto'], 0, '"Professor" é quem está sendo chamado.'],
                ['Na frase "O político "honesto" foi preso de novo.", as aspas sugerem:', ['ironia', 'uma citação científica', 'um estrangeirismo'], 0, 'Indicam que a palavra não deve ser lida no sentido literal.']],
        },
    ],
    'teste': [
        ['Em "Comprei este livro; aquele ficou na loja.", os demonstrativos indicam:', ['proximidade (este) e distância (aquele)', 'posse', 'tempo futuro'], 0, 'Este: perto de quem fala; aquele: longe.'],
        ['Na norma-padrão, a frase adequada é:', ['"O momento em que saí estava chuvoso."', '"O momento onde saí estava chuvoso."', '"O momento cujo saí estava chuvoso."'], 0, '"Onde" deve retomar lugar.'],
        ['A forma correta de usar o pronome "cujo" é:', ['"o escritor cuja obra estudei"', '"o escritor cujo a obra estudei"', '"o escritor que a obra dele estudei"'], 0, '"Cujo" concorda com o termo seguinte e não leva artigo.'],
        ['O uso de "Vossa Excelência" em um documento indica:', ['alto grau de formalidade', 'intimidade entre os interlocutores', 'erro gramatical'], 0, 'É um pronome de tratamento formal.'],
        ['Em "Não fui à festa porque estava doente.", o conectivo "porque" indica:', ['causa', 'conclusão', 'finalidade'], 0, 'Indica o motivo de não ter ido.'],
        ['O conectivo "contudo" pode ser substituído, sem mudança de sentido, por:', ['no entanto', 'portanto', 'porque'], 0, 'Os dois expressam oposição.'],
        ['Em "Estude para que passe no ENEM.", a expressão "para que" indica:', ['finalidade', 'causa', 'concessão'], 0, 'Mostra o objetivo do estudo.'],
        ['Assinale a frase com pontuação de acordo com a norma-padrão:', ['"Os alunos dedicados, conseguiram a vaga."', '"No ENEM, a leitura atenta é fundamental."', '"O professor, explicou a matéria."'], 1, 'O adjunto adverbial deslocado é separado; sujeito e verbo não.'],
        ['Em "Machado de Assis, fundador da ABL, nasceu no Rio.", as vírgulas isolam:', ['um aposto', 'um vocativo', 'o sujeito'], 0, 'O aposto explica quem é Machado de Assis.'],
        ['As reticências em "Eu... eu não sei o que dizer..." indicam:', ['hesitação e emoção', 'uma citação', 'uma enumeração'], 0, 'Mostram que a pessoa está insegura ou emocionada.'],
    ],
}]

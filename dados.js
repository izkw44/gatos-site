// Aqui ficam os dados de TODOS os gatos do site.
// A página inicial (racas.js) e a biblioteca (biblioteca.js) leem esta mesma lista.

// Cada { } é um objeto: um conjunto de informações sobre uma coisa só, no formato nome: valor.
//
// COMO ACRESCENTAR UM GATO: copie um bloco inteiro, de { até }, cole no final da lista
// e troque as informações. Não esqueça da vírgula entre um bloco e outro.
//
//   regiao   -> Ásia, Europa, América, África ou Oceania
//   cores    -> laranja, preto, branco, cinza, marrom, creme ou "sem pelo"
//   peso     -> [menor, maior], em quilos. Número quebrado usa ponto: 4.5
//   valor    -> [menor, maior], em reais, sem ponto de milhar.
//               OS VALORES SÃO ESTIMATIVAS: conferir com a cliente antes da entrega.
//               O comentário ao lado do número diz de onde ele veio (pesquisa de dezembro de 2026):
//               "anúncios no Brasil" -> faixa mais comum dos preços pedidos aqui
//               "preço de fora do Brasil, convertido" -> valor em dólar, com US$ 1 = R$ 5,60
//               É opcional: o gato sem valor aparece como "Valor a consultar".
//   foto     -> o caminho da imagem na pasta images/racas. De preferência com menos de 500 KB
//   credito e fonte -> quem tirou a foto e de onde ela veio (a licença da foto exige isso)
//   video    -> opcional. Só os gatos que têm video aparecem na página inicial.
const gatos = [
    {
        nome: "Siamês",
        origem: "Tailândia",
        regiao: "Ásia",
        cores: ["creme", "marrom", "cinza"],
        peso: [3, 5],
        valor: [400, 1500], // anúncios no Brasil
        descricao: "Conversador e muito apegado à família. Tem olhos azuis e as pontas do corpo mais escuras.",
        historia: "Vem do antigo Sião, hoje Tailândia. Ele aparece nos Tamra Maew, livros de poemas sobre gatos escritos há centenas de anos. Um dos primeiros a chegar aos Estados Unidos foi um presente para o presidente Rutherford Hayes, em 1878. No século 20, os criadores do Ocidente deixaram a raça cada vez mais fina e alongada. Hoje é uma das mais conhecidas do mundo.",
        foto: "images/racas/siames.jpg",
        credito: "Meekahoo, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Siamese_cat_Vaillante.JPG",
        video: "https://www.youtube.com/@SimontheSiameseCat"
    },
    {
        nome: "Maine Coon",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "preto", "laranja", "cinza", "branco"],
        peso: [5, 11],
        valor: [4000, 7000], // anúncios no Brasil
        descricao: "Uma das maiores raças do mundo. Apesar do tamanho, é conhecido por ser dócil e brincalhão.",
        historia: "Surgiu no estado do Maine, no nordeste dos Estados Unidos, onde vivia em fazendas e caçava ratos. O pelo grosso e as patas largas ajudavam a enfrentar a neve. Há muitas lendas sobre ele: uma diz que descende dos gatos da rainha Maria Antonieta, e outra, que é filho de guaxinim, o que é impossível. Fez sucesso nas exposições do século 19, quase foi esquecido e voltou com força. Hoje é o gato oficial do Maine.",
        foto: "images/racas/maine-coon.jpg",
        credito: "Wikimedia Commons, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:M%C3%A2le_Black_Silver_Blotched_Tabby.jpeg",
        video: "https://www.youtube.com/@lifewithmainecooncats"
    },
    {
        nome: "Sphynx",
        origem: "Canadá",
        regiao: "América",
        cores: ["sem pelo"],
        peso: [3, 6],
        valor: [3000, 7000],
        descricao: "O famoso gato sem pelo. É carinhoso, sente frio com facilidade e precisa de banhos regulares.",
        historia: "Em 1966, uma gata de Toronto, no Canadá, teve um filhote sem pelo chamado Prune. Era uma mutação natural. Nos anos 1970, outros gatos sem pelo foram encontrados em Toronto e em uma fazenda de Minnesota, nos Estados Unidos. A raça de hoje descende desses gatos, que foram cruzados com outras raças, como o Devon Rex.",
        foto: "images/racas/sphynx.jpg",
        credito: "Dmitry Makeev, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Sphynx_-_cat._img_031.jpg",
        video: "https://www.youtube.com/@smeagolandgrootthesphynxca5609"
    },
    {
        nome: "Bengal",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["laranja", "marrom", "cinza"],
        peso: [4, 7],
        valor: [3500, 5000], // anúncios no Brasil
        descricao: "Tem manchas que lembram um leopardo. É cheio de energia e adora escalar e brincar.",
        historia: "Nasceu do cruzamento de gatos domésticos com o gato-leopardo-asiático, uma espécie selvagem. A americana Jean Mill fez o primeiro cruzamento planejado em 1963, na Califórnia, e anos depois desenvolveu a raça. A ideia era ter um gato de casa com aparência de felino da mata. O nome vem do nome científico do gato-leopardo, Prionailurus bengalensis.",
        foto: "images/racas/bengal.jpg",
        credito: "Lightburst, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Paintedcats_Red_Star_standing.jpg",
        video: "https://www.youtube.com/@HenrytheBengal"
    },
    {
        nome: "British Shorthair",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["cinza", "preto", "branco", "creme"],
        peso: [4, 8],
        valor: [4000, 7000],
        descricao: "Tem rosto redondo e pelo bem denso, como um ursinho. É calmo e independente.",
        historia: "É uma das raças mais antigas da Inglaterra. Descende de gatos de rua e de fazenda, que ficaram fortes e peludos para aguentar o clima frio e úmido. No século 19, os criadores começaram a escolher os melhores, principalmente os cinza-azulados. A raça participou da primeira grande exposição de gatos, em 1871, no Palácio de Cristal, em Londres.",
        foto: "images/racas/british-shorthair.jpg",
        credito: "BritishEmpire, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Mystica_from_British_Empire_Cattery.jpg",
        video: "https://www.youtube.com/@ZacBritishCat"
    },
    {
        nome: "Ragdoll",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["creme", "branco", "marrom", "cinza"],
        peso: [4.5, 9],
        valor: [2000, 10000],
        descricao: "O nome quer dizer \"boneca de pano\", porque ele costuma relaxar todo no colo. É muito tranquilo.",
        historia: "Foi criado na Califórnia nos anos 1960 por Ann Baker. Tudo começou com Josephine, uma gata branca de pelo longo que tinha filhotes muito dóceis. Eles relaxavam tanto no colo que ganharam o nome Ragdoll, \"boneca de pano\" em inglês. Ann Baker controlava a raça com regras bem rígidas, até que outros criadores se separaram, em 1975, e a tornaram conhecida no mundo.",
        foto: "images/racas/ragdoll.jpg",
        credito: "Simone Johnsson, CC BY-SA 2.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Ragdoll_from_Gatil_Ragbelas.jpg",
        video: "https://www.youtube.com/@pearlsragdolls"
    },
    {
        nome: "Persa",
        origem: "Irã",
        regiao: "Ásia",
        cores: ["branco", "cinza", "preto", "laranja", "creme"],
        peso: [3, 6],
        valor: [1500, 6000],
        descricao: "Tem pelo longo e rosto achatado. É calmo, gosta de rotina e precisa ser escovado todos os dias.",
        historia: "O nome vem da antiga Pérsia, hoje Irã. Gatos de pelo longo daquela região e do Afeganistão foram levados para a Europa, e os primeiros podem ter chegado à Itália por volta de 1620. No século 19, viraram estrelas das exposições inglesas. O Persa tradicional tem o focinho mais comprido. O rosto bem achatado veio depois, com a criação nos Estados Unidos, e pode dificultar a respiração.",
        foto: "images/racas/persa.jpg",
        credito: "Lajoma, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Persialainen.jpg"
    },
    {
        nome: "Angorá Turco",
        origem: "Turquia",
        regiao: "Ásia",
        cores: ["branco", "preto", "creme", "cinza"],
        peso: [2.5, 5],
        valor: [1500, 6000],
        descricao: "Elegante e de pelo sedoso. É esperto, ativo e gosta de estar no meio das pessoas.",
        historia: "É uma raça natural da região de Ancara, antiga Angorá, na Turquia. Já era conhecida na Europa no século 17, e por muito tempo foi confundida com o Persa. No começo do século 20, o zoológico de Ancara passou a criar e proteger os gatos brancos, principalmente os que tinham um olho de cada cor. A raça chegou à América do Norte nos anos 1960.",
        foto: "images/racas/angora-turco.jpg",
        credito: "Vinydeluz, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Angora_Turc_blanche_KEWELL_grande_Championne.jpg"
    },
    {
        nome: "Azul Russo",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["cinza"],
        peso: [3, 6],
        valor: [1300, 2500], // anúncios no Brasil
        descricao: "Tem pelo cinza-azulado e olhos verdes. É reservado com estranhos e muito fiel a quem conhece.",
        historia: "Acredita-se que veio da região do porto de Arcangel, no norte da Rússia, e que marinheiros o levaram para a Inglaterra por volta de 1860. Por isso, também era chamado de gato de Arcangel. Só em 1912 ganhou uma categoria própria nas exposições. Depois da Segunda Guerra Mundial, havia poucos gatos da raça, e os criadores precisaram cruzá-los com Siameses para salvá-la.",
        foto: "images/racas/azul-russo.jpg",
        credito: "Tkeiger, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Russian_blue.jpg"
    },
    {
        nome: "Norueguês da Floresta",
        origem: "Noruega",
        regiao: "Europa",
        cores: ["marrom", "preto", "laranja", "cinza", "branco"],
        peso: [4, 9],
        valor: [3000, 7000],
        descricao: "Grande, peludo e ótimo escalador. É tranquilo e se dá bem com a família toda.",
        historia: "É um gato natural da Noruega, acostumado ao frio e às florestas. Os antepassados dele podem ter viajado nos navios dos vikings, caçando ratos. As lendas nórdicas falam de um gato encantado que escalava montanhas onde nenhum outro conseguia subir. A raça quase desapareceu na Segunda Guerra Mundial, e um clube de criadores ajudou a recuperá-la.",
        foto: "images/racas/noruegues-da-floresta.jpg",
        credito: "Gangburgondes, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Dalaja-Doll-norv%C3%A9gien-ambre-blotched-tabby_avec-blanc_2008_(cropped).jpg"
    },
    {
        nome: "Siberiano",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["marrom", "cinza", "preto", "laranja", "branco"],
        peso: [4.5, 9],
        valor: [2500, 6000],
        descricao: "Forte e de pelo bem cheio. É brincalhão, salta muito alto e costuma ser companheiro.",
        historia: "É uma raça natural da Rússia, conhecida há séculos por lá e presente em contos populares. O pelo em camadas se desenvolveu para aguentar invernos muito frios. Fora da Rússia, já era citado em livros do século 19. Mesmo assim, a criação organizada só começou no fim dos anos 1980, e hoje a raça é aceita pelas principais associações do mundo.",
        foto: "images/racas/siberiano.jpg",
        credito: "Floofymarshmallow, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Samiha%27s_Siberian_cat_Moon_Pie.jpg"
    },
    {
        nome: "Singapura",
        origem: "Singapura",
        regiao: "Ásia",
        cores: ["marrom", "creme"],
        peso: [2, 4],
        valor: [5000, 12000],
        descricao: "Uma das menores raças do mundo. É curioso, carinhoso e tem olhos bem grandes.",
        historia: "Leva o nome do país onde gatos pequenos e marrons viviam nas ruas. Em 1975, o casal Meadow levou três deles para os Estados Unidos e começou a raça. Anos depois, descobriu-se que esses gatos já tinham ido dos Estados Unidos para Singapura, o que causou uma grande discussão. A associação de criadores investigou o caso e manteve o Singapura como raça natural.",
        foto: "images/racas/singapura.jpg",
        credito: "Straits Singapuras, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Raw_Singapura.jpg"
    },
    {
        nome: "Mau Egípcio",
        origem: "Egito",
        regiao: "África",
        cores: ["cinza", "marrom", "preto"],
        peso: [3, 6],
        valor: [3000, 8000],
        descricao: "Tem manchas naturais no pelo e é um dos gatos domésticos mais rápidos que existem.",
        historia: "\"Mau\" é a palavra egípcia para gato. Ele lembra os gatos malhados da arte do Egito antigo. A raça moderna começou nos anos 1950, quando a princesa russa Natalie Trubetskoy, que morava na Itália, conseguiu uma gata do Cairo chamada Baba. Em 1956, ela se mudou para os Estados Unidos com três gatos, e a criação cresceu por lá. É um dos poucos gatos domésticos com manchas naturais.",
        foto: "images/racas/mau-egipcio.jpg",
        credito: "Achet Aton, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:RoyalNefertt_Serket_of_AchetAton.jpg"
    },
    {
        nome: "Bobtail Japonês",
        origem: "Japão",
        regiao: "Ásia",
        cores: ["branco", "laranja", "preto"],
        peso: [2.5, 5],
        valor: [4000, 10000],
        descricao: "Tem o rabinho curto, parecido com um pompom. É falante, ativo e muito sociável.",
        historia: "Vive no Japão há séculos e aparece em pinturas e contos antigos. Acredita-se que os primeiros gatos chegaram ao país com monges budistas, por volta do século 6. O rabo curto é uma mutação natural, que também existe em gatos do sudeste da Ásia. O famoso gatinho da sorte, o maneki-neko, costuma ser ligado a ele. O registro oficial da raça veio nos anos 1960.",
        foto: "images/racas/bobtail-japones.jpg",
        credito: "ようてい, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:JapaneseBobtailBlueEyedMi-ke.JPG"
    },
    {
        nome: "Pelo Curto Brasileiro",
        origem: "Brasil",
        regiao: "América",
        cores: ["laranja", "preto", "branco", "cinza", "marrom"],
        peso: [3.5, 7],
        valor: [500, 2500],
        descricao: "É a raça brasileira! Ágil, resistente e carinhoso, com pelo curto e fácil de cuidar.",
        historia: "Descende dos gatos de rua do Brasil, trazidos pelos portugueses. Nos anos 1980, o engenheiro Paulo Samuel Ruschi percebeu que os gatos das ruas e praças de várias cidades tinham características parecidas. Ele estudou esses animais e definiu o padrão da raça. Em 1998, ela foi aprovada pela Federação Mundial de Gatos e se tornou a primeira raça brasileira reconhecida internacionalmente.",
        foto: "images/racas/pelo-curto-brasileiro.jpg",
        credito: "J.Jazz, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Gato_pelo_curto_brasileiro.JPG"
    },

    // ===== RAÇAS QUE APARECEM SÓ NA BIBLIOTECA =====
    // Elas não têm "video", por isso ficam fora da página inicial.
    // Muitas são raras no Brasil. Nesses casos, o valor foi convertido do preço de fora do país.
    {
        nome: "Abissínio",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["laranja", "marrom", "cinza", "creme"],
        peso: [3, 5],
        valor: [3000, 6500], // preço de fora do Brasil, convertido
        descricao: "Magro, elegante e cheio de energia. Cada fio do pelo tem mais de uma cor, o que dá um efeito dourado.",
        historia: "O nome vem da Abissínia, hoje Etiópia. Conta-se que uma gata chamada Zula foi levada de lá para a Inglaterra em 1868, por um militar britânico. Muitos criadores duvidam que ela fosse mesmo dessa raça, que foi desenvolvida na Inglaterra no fim do século 19. Depois da Segunda Guerra Mundial e de uma doença, sobraram poucos gatos, e foi preciso trazer outros de fora para salvar a criação.",
        foto: "images/racas/abissinio.jpg",
        credito: "Karin Langner-Bahmann, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Gustav_chocolate.jpg"
    },
    {
        nome: "Gato do Egeu",
        origem: "Grécia",
        regiao: "Europa",
        cores: ["branco", "cinza", "preto", "laranja", "creme"],
        peso: [3, 6],
        valor: [1500, 3000], // preço de fora do Brasil, convertido
        descricao: "Sociável, esperto e bom caçador. Costuma ter o branco combinado com outra cor.",
        historia: "Vive naturalmente nas Cíclades, ilhas gregas do mar Egeu. Os gatos chegaram a essas ilhas há milhares de anos, e ainda hoje ficam perto dos portos, esperando um peixe dos pescadores. A criação organizada começou nos anos 1990. A raça ainda não é aceita pelas grandes associações, mas na Grécia é tratada como um tesouro nacional.",
        foto: "images/racas/gato-do-egeu.jpg",
        credito: "Sam Holt, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Aegean_Island_Cat.jpg"
    },
    {
        nome: "Bobtail Americano",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "preto", "laranja", "cinza", "branco"],
        peso: [3, 7],
        valor: [4500, 8500], // preço de fora do Brasil, convertido
        descricao: "Forte, de rabo curto e jeito tranquilo. Costuma se dar bem com crianças e outros animais.",
        historia: "Começou no fim dos anos 1960 com Yodie, um gato rajado de rabo curto que teve filhotes com uma gata Siamesa. Uma lenda diz que a raça nasceu do cruzamento com linces, mas não é verdade: o rabinho vem de uma mutação natural. Quase todos os primeiros gatos deixaram de ter descendentes, e os criadores refizeram a raça com outros. O reconhecimento veio em 1989.",
        foto: "images/racas/bobtail-americano.jpg",
        credito: "torbakhopper, CC BY 2.0",
        fonte: "https://commons.wikimedia.org/wiki/File:American_bobtail_2.jpg"
    },
    {
        nome: "American Curl",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["preto", "branco", "laranja", "cinza", "marrom", "creme"],
        peso: [3, 5],
        valor: [4500, 6500], // preço de fora do Brasil, convertido
        descricao: "As orelhas são curvadas para trás, como pequenas conchas. É carinhoso e brincalhão até adulto.",
        historia: "Surgiu em 1981, em Lakewood, na Califórnia, quando uma gata preta de rua apareceu na porta da família Ruga. Ela ganhou o nome de Shulamith e teve filhotes com as mesmas orelhas curvadas. Todos os gatos da raça descendem dela. Os filhotes nascem de orelha reta, e ela se curva nos primeiros dias. Em 1986, a raça foi mostrada pela primeira vez em uma exposição.",
        foto: "images/racas/american-curl.jpg",
        credito: "Cljk, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:American_curl_2.jpg"
    },
    {
        nome: "Americano de Pelo Curto",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["cinza", "preto", "branco", "laranja", "marrom", "creme"],
        peso: [4, 7],
        valor: [3000, 6500], // preço de fora do Brasil, convertido
        descricao: "Robusto, calmo e fácil de cuidar. O cinza com listras escuras é o visual mais famoso.",
        historia: "Descende dos gatos que viajavam nos navios dos colonizadores europeus para proteger a comida dos ratos. Na América, eles se adaptaram ao novo clima e trabalharam em fazendas e armazéns. No começo do século 20, os criadores passaram a escolher os melhores para formar a raça. Ela se chamava \"doméstico de pelo curto\" e ganhou o nome atual em 1966.",
        foto: "images/racas/americano-de-pelo-curto.jpg",
        credito: "odin_aka_zero-one, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Jewelkatz_Romeo_Of_Stalker-Bars.jpg"
    },
    {
        nome: "Americano de Pelo Duro",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["preto", "branco", "laranja", "cinza", "marrom", "creme"],
        peso: [4, 7],
        valor: [4500, 6500], // preço de fora do Brasil, convertido
        descricao: "Tem o pelo crespo e áspero, até nos bigodes. É tranquilo e se adapta bem à casa.",
        historia: "Começou em 1966, em uma fazenda do estado de Nova York, com um filhote vermelho e branco que nasceu de pelo arrepiado. A criadora Joan O'Shea comprou o gatinho por 50 dólares e deu a ele o nome de Adam. Os filhotes de Adam também nasceram com o pelo crespo, e a raça foi reconhecida já no ano seguinte. Até hoje é uma das mais raras.",
        foto: "images/racas/americano-de-pelo-duro.jpg",
        credito: "Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:American_Wirehair_-_CFF_cat_show_Heinola_2008-05-04_IMG_8721.JPG"
    },
    {
        nome: "Gigante de Afrodite",
        origem: "Chipre",
        regiao: "Europa",
        cores: ["laranja", "branco", "cinza", "preto", "marrom", "creme"],
        peso: [4, 9],
        valor: [3500, 8500], // preço de fora do Brasil, convertido
        descricao: "Grande, comprido e musculoso, com pernas fortes. É dócil e gosta de companhia.",
        historia: "Vem de Chipre, onde arqueólogos acharam um gato enterrado ao lado de uma pessoa há cerca de 9.500 anos. É um dos sinais mais antigos da amizade entre gatos e humanos. Uma lenda conta que Santa Helena levou centenas de gatos para a ilha, no século 4, para espantar cobras. O nome da raça homenageia Afrodite, a deusa grega ligada a Chipre.",
        foto: "images/racas/gigante-de-afrodite.jpg",
        credito: "Riannacone, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:CyprusShorthair.jpg"
    },
    {
        nome: "Mau Árabe",
        origem: "Emirados Árabes Unidos",
        regiao: "Ásia",
        cores: ["branco", "preto", "marrom", "laranja", "cinza"],
        peso: [4, 7],
        valor: [1500, 4000], // preço de fora do Brasil, convertido
        descricao: "Ágil, atento e muito ativo. As orelhas grandes e o pelo curto ajudam a aguentar o calor.",
        historia: "É natural da península Arábica, onde vive há mais de mil anos. O deserto moldou o corpo dele: as orelhas grandes e o pelo curto ajudam a aguentar o calor. Com o crescimento das cidades, passou a viver também nas ruas, perto das pessoas. A criação organizada é recente, e o reconhecimento como raça veio nos anos 2000.",
        foto: "images/racas/mau-arabe.jpg",
        credito: "SolnishkoA, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Arabian_Mau_Kitten_(cropped).jpg"
    },
    {
        nome: "Australian Mist",
        origem: "Austrália",
        regiao: "Oceania",
        cores: ["marrom", "cinza", "creme", "laranja"],
        peso: [3, 6],
        valor: [5500, 8500], // preço de fora do Brasil, convertido
        descricao: "Tem manchas suaves, como se estivessem cobertas por uma névoa. É calmo e gosta de ficar dentro de casa.",
        historia: "Foi criado na Austrália em 1977 pela doutora Truda Straede. Ela usou cerca de 30 gatos, entre Burmeses, Abissínios e gatos comuns de pelo curto. No começo, a raça se chamava Spotted Mist, \"névoa pintada\". No fim dos anos 1990, passou a aceitar também o pelo marmorizado e ganhou o nome atual. Depois chegou a outros países, como a Nova Zelândia e a Inglaterra.",
        foto: "images/racas/australian-mist.jpg",
        credito: "Regis2007, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Australian_Mist.jpg"
    },
    {
        nome: "Balinês",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["creme", "marrom", "cinza"],
        peso: [3, 5],
        valor: [4500, 8500], // preço de fora do Brasil, convertido
        descricao: "É como um Siamês de pelo longo e sedoso. Conversador, inteligente e muito apegado à família.",
        historia: "Nasceu de filhotes de Siamês que vinham com o pelo mais longo. No começo, isso era visto como defeito. Nos anos 1950, criadoras dos Estados Unidos decidiram transformar esses gatos em uma raça. Helen Smith escolheu o nome porque os movimentos deles lembravam as dançarinas da ilha de Bali. Ou seja, o gato nunca veio de lá!",
        foto: "images/racas/balines.png",
        credito: "Mary Desmond, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Old-Style_Balinese_Cat.png"
    },
    {
        nome: "Sagrado da Birmânia",
        origem: "Mianmar",
        regiao: "Ásia",
        cores: ["creme", "branco", "marrom", "cinza"],
        peso: [3, 6],
        valor: [4500, 11000], // preço de fora do Brasil, convertido
        descricao: "Tem olhos azuis, pelo sedoso e as quatro patinhas brancas, como luvas. É doce e tranquilo.",
        historia: "Uma lenda conta que ele vivia com os sacerdotes de um templo na antiga Birmânia, hoje Mianmar. Ninguém sabe ao certo como chegou à França, onde foi reconhecido em 1925. Na Segunda Guerra Mundial, a raça quase acabou: só restou na Europa um casal, Orloff e Xenia. Os criadores cruzaram os descendentes deles com Persas e Siameses e conseguiram salvá-la.",
        foto: "images/racas/sagrado-da-birmania.jpg",
        credito: "Kristin Kokkersvold, uso livre",
        fonte: "https://commons.wikimedia.org/wiki/File:Birmanstrofe.jpg"
    },
    {
        nome: "Bombay",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["preto"],
        peso: [3, 6],
        valor: [4000, 8500], // preço de fora do Brasil, convertido
        descricao: "Todo preto, de pelo brilhante e olhos cor de cobre. Parece uma pequena pantera, mas é muito carinhoso.",
        historia: "Foi criado por Nikki Horner, no Kentucky, a partir de 1958. Ela queria um gato que parecesse uma pantera-negra em miniatura. A primeira tentativa não deu certo, mas em 1965 ela conseguiu, cruzando Burmês com Americano de Pelo Curto preto. O nome lembra a cidade indiana de Bombaim, hoje Mumbai, por causa dos leopardos-negros da Índia.",
        foto: "images/racas/bombay.jpg",
        credito: "Pititebilette, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Bombay_femelle.JPG"
    },
    {
        nome: "British Longhair",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["cinza", "branco", "preto", "creme", "laranja"],
        peso: [4, 8],
        valor: [4500, 11000], // preço de fora do Brasil, convertido
        descricao: "É a versão de pelo mais longo do British Shorthair. Calmo, fofo e independente.",
        historia: "Surgiu dos cruzamentos do British Shorthair com o Persa, no século 20. O gene do pelo longo ficou escondido na família, e de vez em quando nasciam filhotes mais peludos. Por muito tempo, eles foram deixados de lado pelos criadores. Hoje várias associações aceitam o British Longhair como raça, e outras ainda o tratam como uma variação do British Shorthair.",
        foto: "images/racas/british-longhair.jpg",
        credito: "Desaix83, d'après le travail d'Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:British_Longhair.jpg"
    },
    {
        nome: "Burmês",
        origem: "Mianmar",
        regiao: "Ásia",
        cores: ["marrom", "cinza", "creme", "laranja"],
        peso: [3, 6],
        valor: [2500, 7000], // anúncios no Brasil
        descricao: "Tem pelo curto e acetinado e olhos dourados. É muito sociável e não gosta de ficar sozinho.",
        historia: "Quase toda a raça descende de Wong Mau, uma gata marrom levada da antiga Birmânia para os Estados Unidos em 1930 pelo médico Joseph Thompson. Muita gente achava que ela era só um Siamês escuro. Thompson fez cruzamentos e mostrou que era um gato diferente. A raça foi reconhecida em 1936. Com o tempo, criadores americanos e ingleses formaram dois tipos, um mais redondinho e outro mais fino.",
        foto: "images/racas/burmes.jpg",
        credito: "Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:British_burmese_-_Andel_Alois_at_Cat_show.JPG"
    },
    {
        nome: "Burmilla",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["branco", "cinza", "marrom", "creme"],
        peso: [3, 6],
        valor: [4500, 6500], // preço de fora do Brasil, convertido
        descricao: "Tem pelo prateado e olhos que parecem contornados com lápis. É dócil e brincalhão.",
        historia: "Nasceu por acaso em 1981, na Inglaterra. Na casa da baronesa Miranda von Kirchberg, um Persa Chinchila e uma gata Burmesa ficavam em quartos separados, até que alguém esqueceu a porta aberta. Nasceram quatro gatinhas prateadas, tão bonitas que ela e uma amiga decidiram criar uma raça nova. O nome junta \"Burmês\" e \"Chinchila\".",
        foto: "images/racas/burmilla.jpg",
        credito: "David Johnson, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Male_Burmilla_cat.jpeg"
    },
    {
        nome: "Chartreux",
        origem: "França",
        regiao: "Europa",
        cores: ["cinza"],
        peso: [3, 7],
        valor: [4000, 10000], // preço de fora do Brasil, convertido
        descricao: "Forte, de pelo cinza-azulado e olhos cor de cobre. É silencioso, calmo e parece estar sempre sorrindo.",
        historia: "É um gato antigo da França, citado em um poema de 1558. Uma lenda diz que ele vivia com os monges cartuxos, mas o próprio mosteiro já contou que não tem nenhum registro disso. As guerras do século 20 quase acabaram com a raça. As irmãs Léger encontraram um grupo desses gatos em uma ilha francesa e ajudaram a salvá-la.",
        foto: "images/racas/chartreux.jpg",
        credito: "Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:IC_Blue_Melody_Flipper_CHA_male_EX1_CACIB.jpg"
    },
    {
        nome: "Chausie",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "preto", "cinza"],
        peso: [4, 11],
        valor: [5500, 14000], // preço de fora do Brasil, convertido
        descricao: "Alto, atlético e muito ativo. Precisa de espaço, brincadeira e companhia.",
        historia: "Vem do cruzamento de gatos domésticos com o gato-da-selva, uma espécie selvagem que vive na Ásia e no Egito. Os antigos egípcios já conheciam esse felino, e alguns foram até mumificados. A raça moderna foi registrada nos Estados Unidos em 1995. Depois de quatro ou cinco gerações, o Chausie já tem o jeito de um gato de casa. Alguns lugares têm regras para criar gatos com origem selvagem.",
        foto: "images/racas/chausie.jpg",
        credito: "PiBeseth, CC0",
        fonte: "https://commons.wikimedia.org/wiki/File:ChausieA.jpg"
    },
    {
        nome: "Cornish Rex",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["branco", "preto", "cinza", "laranja", "marrom", "creme"],
        peso: [2.5, 4.5],
        valor: [4500, 7500], // preço de fora do Brasil, convertido
        descricao: "Tem o pelo ondulado e muito macio, corpo fino e orelhas grandes. É ativo e adora calor.",
        historia: "Surgiu em 1950, em uma fazenda da Cornualha, no sudoeste da Inglaterra. Em uma ninhada comum, nasceu um filhote creme de pelo cacheado, chamado Kallibunker. Ele foi o primeiro Cornish Rex. Uma descendente dele, Lamorna Cove, foi levada para os Estados Unidos e teve filhotes com um Siamês. Daí vieram as orelhas grandes e o rabo fino e comprido.",
        foto: "images/racas/cornish-rex.jpg",
        credito: "Tomi Tapio K, CC BY 2.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Rex_staredown.jpg"
    },
    {
        nome: "Cymric",
        origem: "Ilha de Man",
        regiao: "Europa",
        cores: ["branco", "preto", "laranja", "cinza", "marrom", "creme"],
        peso: [3.5, 6],
        valor: [4000, 8500], // preço de fora do Brasil, convertido
        descricao: "É o Manx de pelo longo: redondinho, sem rabo ou com um rabo bem curto. Tranquilo e companheiro.",
        historia: "Tem a mesma origem do Manx, na Ilha de Man. Lá sempre nasceram alguns filhotes de pelo longo, mas os criadores não davam valor a eles. Nos anos 1960, criadores do Canadá decidiram desenvolver esses gatos peludos. O nome vem de Cymru, que é como o País de Gales se chama na própria língua, mesmo a raça não sendo de lá.",
        foto: "images/racas/cymric.jpg",
        credito: "Desaix83, d'après le travail d'Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Cymric_Fond_Blanc.jpg"
    },
    {
        nome: "Devon Rex",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["branco", "preto", "cinza", "marrom", "laranja", "creme"],
        peso: [2.5, 4.5],
        valor: [3500, 8500], // preço de fora do Brasil, convertido
        descricao: "Orelhas enormes, olhos grandes e pelo curtinho e ondulado. É travesso e muito apegado às pessoas.",
        historia: "Começou em 1960, no condado de Devon, na Inglaterra, quando Beryl Cox adotou um filhote de pelo crespo chamado Kirlee. Todos achavam que ele era parente do Cornish Rex. Mas, quando os dois tipos tiveram filhotes, todos nasceram de pelo liso. Assim descobriram que era outra mutação e que havia ali uma raça nova.",
        foto: "images/racas/devon-rex.jpg",
        credito: "Anna Belial, CC BY 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Devon_Rex_Cassini.jpeg"
    },
    {
        nome: "Donskoy",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["sem pelo"],
        peso: [3, 6],
        valor: [6500, 11000], // preço de fora do Brasil, convertido
        descricao: "Tem pouco ou nenhum pelo e a pele enrugada e quentinha. É carinhoso e precisa de proteção contra frio e sol.",
        historia: "Surgiu em 1987, na cidade russa de Rostov do Don. Elena Kovaleva resgatou uma gatinha chamada Varvara, que começou a perder o pelo com quatro meses. Os filhotes dela também ficaram sem pelo, e assim começou a raça. A mutação é diferente da que existe no Sphynx: os dois são parecidos, mas não são parentes. O Donskoy também deu origem ao Peterbald.",
        foto: "images/racas/donskoy.jpg",
        credito: "Nickolas Titkov, CC BY-SA 2.0",
        fonte: "https://commons.wikimedia.org/wiki/File:DSX_World_Premior_RU*Don_Xuk%27s_Login_WOW_(14037189016).jpg"
    },
    {
        nome: "Dragon Li",
        origem: "China",
        regiao: "Ásia",
        cores: ["marrom"],
        peso: [4, 6],
        valor: [4500, 6500], // preço de fora do Brasil, convertido
        descricao: "Forte e atento, com listras finas e olhos amarelos ou verdes. É esperto e um ótimo caçador.",
        historia: "É um gato natural da China, onde é chamado de Li Hua Mao, algo como \"gato de estampa de leopardo\". Vive com as pessoas há séculos, caçando ratos, e aparece em contos populares. Foi apresentado como raça em Pequim, em 2004. O dono de um campeão chamado Needy organizou até um casamento chinês de mentirinha para o gato! O dragão do nome é símbolo de força e sorte.",
        foto: "images/racas/dragon-li.jpg",
        credito: "Painjet, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Cat_named_Pipi.jpg"
    },
    {
        nome: "Europeu de Pelo Curto",
        origem: "Suécia",
        regiao: "Europa",
        cores: ["cinza", "preto", "laranja", "branco", "marrom", "creme"],
        peso: [3.5, 7],
        valor: [3000, 5500], // preço de fora do Brasil, convertido
        descricao: "Parece o gato comum das casas da Europa. É resistente, equilibrado e fácil de cuidar.",
        historia: "Descende dos gatos que se espalharam pela Europa há muitos séculos, caçando ratos em casas e fazendas. Por muito tempo, ele e o British Shorthair foram julgados como uma raça só, mesmo sendo diferentes. Os criadores da Escandinávia não concordavam com isso. Em 1982, o tipo escandinavo ganhou o próprio padrão, com a aparência natural dos gatos europeus.",
        foto: "images/racas/europeu-de-pelo-curto.jpg",
        credito: "Tessa, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:European_Shorthair_EUR_d_22.jpg"
    },
    {
        nome: "Exótico",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["laranja", "branco", "preto", "cinza", "creme"],
        peso: [3, 6],
        valor: [1800, 2900], // anúncios no Brasil
        descricao: "É como um Persa de pelo curto: rosto achatado, olhos redondos e jeito calmo. Precisa de cuidado com os olhos.",
        historia: "Nos anos 1950, alguns criadores dos Estados Unidos cruzaram, em segredo, o Americano de Pelo Curto com o Persa. Nasceram gatos de rosto redondo e pelo curto e fofo. Em 1966, em vez de proibir, a criadora Jane Martinke ajudou a transformá-los em uma raça nova. Ele ganhou fama de \"Persa para quem não quer escovar\", já que o pelo dá menos trabalho.",
        foto: "images/racas/exotico.jpg",
        credito: "Tcm1707, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Ginger_Exotic_Shorthair.jpg"
    },
    {
        nome: "German Rex",
        origem: "Alemanha",
        regiao: "Europa",
        cores: ["preto", "branco", "cinza", "laranja", "marrom", "creme"],
        peso: [2.5, 5],
        valor: [3000, 5500], // preço de fora do Brasil, convertido
        descricao: "Tem o pelo curto, macio e ondulado. É brincalhão, amigável e ligado à família.",
        historia: "Em 1951, a médica Rose Scheuer-Karpin viu uma gata preta de pelo ondulado no jardim de um hospital de Berlim. Ela a chamou de Lämmchen, \"cordeirinho\" em alemão. Os funcionários contaram que a gata já vivia ali desde 1947. Todos os German Rex descendem dela. Os primeiros filhotes planejados nasceram em 1957, e a raça ainda é muito rara.",
        foto: "images/racas/german-rex.jpg",
        credito: "M.Gerver, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:German_rex_harry_(cropped).jpg"
    },
    {
        nome: "Havana",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["marrom"],
        peso: [3, 5],
        valor: [4500, 8500], // preço de fora do Brasil, convertido
        descricao: "Tem o pelo todo marrom, brilhante como chocolate, e olhos verdes. É curioso e carinhoso.",
        historia: "Gatos todos marrons já apareciam na Europa no fim do século 19, mas sumiram das exposições. No começo dos anos 1950, um grupo de criadoras inglesas decidiu trazê-los de volta, cruzando Siameses com gatos pretos de pelo curto. A explicação mais aceita para o nome é a cor, parecida com a dos charutos de Havana, em Cuba.",
        foto: "images/racas/havana.jpg",
        credito: "Havanabrowngirl, CC BY 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Havana_kittens.jpg"
    },
    {
        nome: "Highlander",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "cinza", "laranja", "creme"],
        peso: [4.5, 9],
        valor: [4500, 8500], // preço de fora do Brasil, convertido
        descricao: "Grande e musculoso, com rabo curto e orelhas curvadas. Parece selvagem, mas é brincalhão e confiante.",
        historia: "É uma raça bem recente, desenvolvida nos Estados Unidos a partir de 2004. Ela veio do cruzamento de duas raças também novas, o Desert Lynx e o Jungle Curl. A ideia era ter um gato com cara de lince e jeito brincalhão. No começo se chamava Highland Lynx e ganhou o nome atual em 2005. Apesar da aparência, é um gato de casa.",
        foto: "images/racas/highlander.jpg",
        credito: "DigitalDirt, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Highlander-7.jpg"
    },
    {
        nome: "Himalaio",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["creme", "marrom", "cinza", "branco"],
        peso: [3, 6],
        valor: [1700, 3000], // anúncios no Brasil
        descricao: "Tem o pelo longo do Persa com os olhos azuis e as cores do Siamês. É calmo e precisa de escovação diária.",
        historia: "Nos anos 1930, pesquisadores da Universidade Harvard cruzaram Persas e Siameses para estudar como as cores passam de pais para filhos. Depois, criadores da Inglaterra e dos Estados Unidos fizeram o mesmo para formar uma raça. Ela foi reconhecida na Inglaterra em 1955 e nos Estados Unidos em 1957. Hoje algumas associações o consideram uma variação do Persa.",
        foto: "images/racas/himalaio.jpg",
        credito: "Cindy See, CC BY-SA 2.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Sonny_Bunny.jpg"
    },
    {
        nome: "Bobtail da Carélia",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["preto", "branco", "cinza", "marrom", "laranja"],
        peso: [2.5, 6],
        valor: [2500, 3500], // preço de fora do Brasil, convertido
        descricao: "Tem o rabinho curto como um pompom. É tranquilo, amigo e gosta de observar a casa.",
        historia: "É natural da Carélia, no noroeste da Rússia, perto do lago Ladoga e da Finlândia. Ninguém sabe a origem exata, mas o rabo curto parece ser uma mutação natural. Criadores russos e finlandeses apresentaram o padrão da raça em 1987, e o reconhecimento veio em 1994. É um gato raro até no próprio país. Uma lenda diz que ele traz felicidade para a casa.",
        foto: "images/racas/bobtail-da-carelia.jpg",
        credito: "tomall, CC0",
        fonte: "https://commons.wikimedia.org/wiki/File:KarelianBobtail.jpg"
    },
    {
        nome: "Khao Manee",
        origem: "Tailândia",
        regiao: "Ásia",
        cores: ["branco"],
        peso: [3, 5],
        valor: [39000, 61500], // preço de fora do Brasil, convertido
        descricao: "Todo branco, muitas vezes com um olho de cada cor. É falante, curioso e muito sociável.",
        historia: "O nome quer dizer \"joia branca\" em tailandês. Gatos brancos como ele aparecem em textos e pinturas de templos da Tailândia, principalmente no século 19, na época do rei Nangklao. Por causa dos olhos brilhantes, também é chamado de \"olho de diamante\". Por muito tempo, foi quase desconhecido em outros países, e só saiu da Tailândia em 1999.",
        foto: "images/racas/khao-manee.jpg",
        credito: "Octavio.hgc, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Khaomanee_cat.jpg"
    },
    {
        nome: "Korat",
        origem: "Tailândia",
        regiao: "Ásia",
        cores: ["cinza"],
        peso: [2.5, 4.5],
        valor: [6500, 11000], // preço de fora do Brasil, convertido
        descricao: "Tem pelo cinza-azulado com brilho prateado e olhos verdes. É afetuoso e apegado aos donos.",
        historia: "É uma raça natural e muito antiga da Tailândia, que quase não mudou com o passar dos séculos. Pode ser um dos gatos citados nos Tamra Maew, os antigos livros de poemas sobre gatos. Lá, é símbolo de boa sorte, e um casal de Korats costumava ser dado de presente a noivos. O primeiro casal para criação, Nara e Darra, chegou aos Estados Unidos em 1959.",
        foto: "images/racas/korat.jpg",
        credito: "Jacques Julien Photo, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Korat_cat_wikipedia.jpg"
    },
    {
        nome: "Bobtail das Curilas",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["marrom", "cinza", "laranja", "preto", "branco"],
        peso: [3, 7],
        valor: [4000, 6500], // preço de fora do Brasil, convertido
        descricao: "Forte, bom de salto e com o rabo curto parecido com um pompom. É gentil e independente.",
        historia: "É natural das ilhas Curilas e da ilha Sacalina, no extremo leste da Rússia, onde vive há mais de 200 anos. Uma explicação é que ele nasceu do encontro de gatos japoneses de rabo curto com gatos siberianos levados por marinheiros. Outra é que o rabo curto surgiu ali mesmo e se espalhou, porque as ilhas são isoladas. Cada gato tem um rabinho diferente.",
        foto: "images/racas/bobtail-das-curilas.jpg",
        credito: "TRUE KURILIANS, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:KURILIAN_BOBTAIL_Maschio_Veika_2011_(cropped).JPG"
    },
    {
        nome: "LaPerm",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "preto", "laranja", "branco", "cinza", "creme"],
        peso: [2.5, 5],
        valor: [1500, 3500], // preço de fora do Brasil, convertido
        descricao: "Tem o pelo cacheado, como se tivesse feito permanente. É carinhoso e adora colo.",
        historia: "Surgiu no começo dos anos 1980, na fazenda de Linda e Richard Koehl, no Oregon. Uma gata chamada Speedy teve uma filhote diferente, que ficou com o pelo todo cacheado e ganhou o nome de Curly. Por cerca de dez anos, os gatos cacheados se multiplicaram livres pela fazenda, até o casal procurar criadores. O nome brinca com a palavra \"permanente\", o penteado de cachos.",
        foto: "images/racas/laperm.jpg",
        credito: "KRL LPL, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:S*%C3%84girsHus_BC_Nertus,_black_torbie_laperm_cat-.jpg"
    },
    {
        nome: "Lykoi",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["preto", "cinza", "branco"],
        peso: [2.5, 5],
        valor: [8500, 17000], // preço de fora do Brasil, convertido
        descricao: "É conhecido como gato-lobisomem, por causa do pelo ralo e misturado. Apesar da cara, é amigável.",
        historia: "Em 2010 e 2011, duas ninhadas de gatos com o pelo ralo foram encontradas nos estados da Virgínia e do Tennessee. Os criadores fizeram exames para saber se era uma doença e descobriram que era uma mutação natural. Assim nasceu a raça, cujo nome vem da palavra grega para lobo. Ele troca de pelo e pode ficar quase careca de vez em quando, e a pele precisa de cuidado.",
        foto: "images/racas/lykoi.jpg",
        credito: "steptacular, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:8-month-old_male_Lykoi.jpg"
    },
    {
        nome: "Manx",
        origem: "Ilha de Man",
        regiao: "Europa",
        cores: ["preto", "branco", "laranja", "cinza", "marrom", "creme"],
        peso: [3.5, 6],
        valor: [3000, 6500], // preço de fora do Brasil, convertido
        descricao: "Redondinho, com pernas de trás compridas e, muitas vezes, sem rabo. É calmo e bom caçador.",
        historia: "É natural da Ilha de Man, entre a Inglaterra e a Irlanda. O rabo sumiu por uma mutação, que se espalhou porque a ilha é pequena e isolada. Existem muitas lendas: uma delas diz que ele foi o último a entrar na Arca de Noé e que a porta se fechou no rabo dele. O mesmo gene que tira o rabo pode causar problemas na coluna, então a criação exige cuidado.",
        foto: "images/racas/manx.jpg",
        credito: "Hekl01999, CC0",
        fonte: "https://commons.wikimedia.org/wiki/File:Manx_cat_Latte.jpg"
    },
    {
        nome: "Bobtail do Mekong",
        origem: "Tailândia",
        regiao: "Ásia",
        cores: ["creme", "marrom", "cinza"],
        peso: [3, 5],
        valor: [3000, 5500], // preço de fora do Brasil, convertido
        descricao: "Tem as cores do Siamês, olhos azuis e um rabinho curto e torto. É ativo e gosta de companhia.",
        historia: "Vem de gatos de rabo curto do sudeste da Ásia. Conta-se que o rei do Sião deu cerca de 200 gatos da realeza de presente ao imperador russo Nicolau II, e que muitos tinham o rabinho torto. A raça foi desenvolvida na Rússia e ganhou um padrão em 1994. Antes se chamava Bobtail Tailandês, e em 2004 recebeu o nome do rio Mekong.",
        foto: "images/racas/bobtail-do-mekong.jpg",
        credito: "Alex Opryatin, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Mekong_bobtail_(Thai_bobtail)._Tabby-point..jpg"
    },
    {
        nome: "Minuet",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["branco", "cinza", "creme", "laranja", "preto", "marrom"],
        peso: [2, 4],
        valor: [5500, 14000], // preço de fora do Brasil, convertido
        descricao: "Tem pernas curtas e o rosto redondo do Persa. É doce, calmo e curioso.",
        historia: "Foi criado a partir de 1996 pelo americano Joe Smith, que cruzou Munchkin com Persa. No início se chamava Napoleão, por causa da fama de baixinho do imperador francês. O nome mudou para Minuet em 2015. As pernas curtas vêm do Munchkin e pedem atenção com as articulações.",
        foto: "images/racas/minuet.jpg",
        credito: "William Parker, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:White_Gray_Minuet_Cat.png"
    },
    {
        nome: "Munchkin",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["preto", "branco", "laranja", "cinza", "marrom", "creme"],
        peso: [2, 4],
        valor: [3000, 8500], // preço de fora do Brasil, convertido
        descricao: "Famoso pelas pernas bem curtas. É ligeiro, brincalhão e muito sociável.",
        historia: "Gatos de pernas curtas são conhecidos desde os anos 1940. A raça moderna começou em 1983, na Louisiana, quando a professora Sandra Hochenedel resgatou uma gata chamada Blackberry, que fugia de um cachorro. Metade dos filhotes nasceu de pernas curtas. A raça é debatida, porque pode ter problemas nas articulações, e a criação é proibida em alguns países.",
        foto: "images/racas/munchkin.jpg",
        credito: "Fedorov078, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Munchkin_Aliska_Karapuz.jpg"
    },
    {
        nome: "Nebelung",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["cinza"],
        peso: [3, 6],
        valor: [4500, 14000], // preço de fora do Brasil, convertido
        descricao: "Lembra o Azul Russo, mas com o pelo mais longo. É tímido com visitas e fiel à família.",
        historia: "Foi criado nos anos 1980, nos Estados Unidos, por Cora Cobb. Ela juntou dois gatos cinza de pelo longo, Siegfried e Brunhilde, com nomes tirados de uma antiga lenda alemã. O nome da raça também vem daí e lembra a palavra alemã para névoa. O modelo era o Azul Russo, mas com o pelo mais longo. O reconhecimento veio em 1987.",
        foto: "images/racas/nebelung.jpg",
        credito: "Nebelung, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Palaya_Azadeh.jpg"
    },
    {
        nome: "Neva Masquerade",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["creme", "marrom", "cinza", "branco"],
        peso: [4, 9],
        valor: [4500, 11000], // preço de fora do Brasil, convertido
        descricao: "É o Siberiano de olhos azuis e rosto mais escuro, como uma máscara. Forte, peludo e companheiro.",
        historia: "É o parente de olhos azuis do Siberiano. O Siberiano é muito antigo, mas os gatos com essa \"máscara\" no rosto só apareceram nos anos 1970 e 1980. Acredita-se que gatos de origem asiática, parecidos com o Siamês, se misturaram aos siberianos. O nome vem do rio Neva, que passa por São Petersburgo. Algumas associações o tratam como uma cor do Siberiano.",
        foto: "images/racas/neva-masquerade.jpg",
        credito: "Burgerhus, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:NevaMasqueradeFiona_(cropped).jpg"
    },
    {
        nome: "Ocicat",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "cinza", "creme", "laranja"],
        peso: [3, 7],
        valor: [4500, 8500], // preço de fora do Brasil, convertido
        descricao: "Tem manchas que lembram uma jaguatirica, mas é totalmente doméstico. Sociável e fácil de ensinar.",
        historia: "Nasceu por acaso em 1964, no Michigan. Virginia Daly cruzava Siamês e Abissínio quando nasceu Tonga, um filhote claro com manchas douradas. A filha dela achou que ele parecia uma jaguatirica, \"ocelot\" em inglês, e inventou o nome Ocicat. Depois entrou também o Americano de Pelo Curto. Mesmo com cara de selvagem, ele não tem nenhum felino da mata na família.",
        foto: "images/racas/ocicat.jpg",
        credito: "Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Topspot_La_Colombina_(Liina)_OCI_c_24_female_kitten_EX1.JPG"
    },
    {
        nome: "Oriental de Pelo Longo",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["preto", "branco", "marrom", "cinza", "laranja", "creme"],
        peso: [2.5, 5],
        valor: [3500, 6500], // preço de fora do Brasil, convertido
        descricao: "Corpo fino, orelhas grandes e pelo sedoso. É falante, inteligente e quer participar de tudo.",
        historia: "Vem da mesma família do Siamês e do Oriental de Pelo Curto, com o gene de pelo longo. Foi desenvolvido na segunda metade do século 20. Na Inglaterra, era chamado de Angorá Britânico, mas as pessoas o confundiam com o Angorá Turco. Por isso, o nome mudou em 2002. Algumas associações juntam os dois Orientais, de pelo curto e longo, em uma raça só.",
        foto: "images/racas/oriental-de-pelo-longo.jpg",
        credito: "Violetta Belyanskaya, Licença Arte Livre",
        fonte: "https://commons.wikimedia.org/wiki/File:Solid_black_Javanese_cat.jpg"
    },
    {
        nome: "Oriental de Pelo Curto",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["preto", "branco", "marrom", "cinza", "laranja", "creme"],
        peso: [2.5, 5],
        valor: [3500, 8500], // preço de fora do Brasil, convertido
        descricao: "Tem o corpo do Siamês em centenas de cores e desenhos. É conversador, ativo e muito apegado.",
        historia: "Na Tailândia, os gatos com corpo de Siamês sempre existiram em muitas cores. No Ocidente, porém, só os de olhos azuis e pontas escuras eram chamados de Siamês. Nos anos 1950, criadoras inglesas voltaram a buscar outras cores. Nos anos 1970, um casal de Nova York se encantou por esses gatos e ajudou a formar a raça, aceita nos Estados Unidos em 1977.",
        foto: "images/racas/oriental-de-pelo-curto.jpg",
        credito: "Daly69, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Fatale_de_la_l%C3%A9gende_d%27ali.jpg"
    },
    {
        nome: "Peterbald",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["sem pelo"],
        peso: [2.5, 5],
        valor: [9500, 17000], // preço de fora do Brasil, convertido
        descricao: "Magro, elegante e quase sem pelo, com orelhas enormes. É carinhoso e sente frio com facilidade.",
        historia: "Surgiu em 1994, em São Petersburgo, na Rússia. A especialista Olga Mironova cruzou um Donskoy chamado Afinogen com uma Oriental de Pelo Curto campeã, chamada Radma. Dos quatro primeiros filhotes veio toda a raça. O nome junta \"Peter\", de São Petersburgo, e \"bald\", careca em inglês. Ele tem o corpo fino do Oriental e o pouco pelo do Donskoy.",
        foto: "images/racas/peterbald.jpg",
        credito: "Atlantiscats, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Kita_Peterbald.jpg"
    },
    {
        nome: "Pixie-bob",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "preto"],
        peso: [4, 8],
        valor: [4500, 14000], // preço de fora do Brasil, convertido
        descricao: "Parece um pequeno lince, com pelo manchado e rabo curto. É calmo e muito ligado à família.",
        historia: "Em 1986, no estado de Washington, a americana Carol Ann Brewer resgatou um gato enorme de rabo curto, chamado Keba. Ele teve filhotes com a gata do vizinho, e uma delas, Pixie, deu nome à raça. Dizia-se que esses gatos eram filhos de lince, mas os testes de DNA não confirmaram isso. Uma curiosidade: muitos têm dedos a mais nas patas.",
        foto: "images/racas/pixie-bob.jpg",
        credito: "Simone Johnsson, CC BY-SA 2.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Pantanal_Pixie-Bob_2.jpg"
    },
    {
        nome: "Ragamuffin",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["branco", "creme", "cinza", "marrom", "laranja", "preto"],
        peso: [4.5, 9],
        valor: [5500, 11000], // preço de fora do Brasil, convertido
        descricao: "Grande, macio e muito dócil, como um bichinho de pelúcia. Gosta de colo e de companhia.",
        historia: "Vem da mesma família do Ragdoll, criada por Ann Baker na Califórnia. Ela tinha regras muito rígidas sobre as cores e sobre quem podia criar os gatos. Em 1994, um grupo de criadores se separou para ter mais liberdade e aceitar mais cores. Como não podiam usar o nome Ragdoll, escolheram Ragamuffin, uma palavra antiga para criança travessa de roupa rasgada.",
        foto: "images/racas/ragamuffin.jpg",
        credito: "Iris Preyler-Hamertinger, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:20050922AmarilloRes.jpg"
    },
    {
        nome: "Savannah",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "preto", "cinza"],
        peso: [5, 11],
        valor: [8000, 140000], // preço de fora do Brasil, convertido
        descricao: "Alto, magro e com manchas escuras. Tem muita energia e precisa de espaço e atividade.",
        historia: "O primeiro nasceu em 7 de abril de 1986, do cruzamento de uma gata Siamesa e um serval, felino selvagem da África. A filhote se chamou Savannah e deu nome à raça, reconhecida em 2001. O preço muda muito conforme a geração: quanto mais perto do serval, mais caro e mais difícil de cuidar. Alguns lugares proíbem ou têm regras para ter um.",
        foto: "images/racas/savannah.jpg",
        credito: "Jason Douglas, domínio público",
        fonte: "https://commons.wikimedia.org/wiki/File:Savannah_Cat_portrait.jpg"
    },
    {
        nome: "Scottish Fold",
        origem: "Reino Unido",
        regiao: "Europa",
        cores: ["cinza", "branco", "preto", "creme", "laranja", "marrom"],
        peso: [3, 6],
        valor: [3500, 8500], // anúncios no Brasil
        descricao: "Tem as orelhas dobradas para a frente e olhos bem redondos. É tranquilo e carinhoso.",
        historia: "Começou em 1961, em uma fazenda da Escócia, com Susie, uma gata branca de orelhas dobradas que parecia uma coruja. O vizinho William Ross ficou com um dos filhotes e começou a criação. O gene que dobra as orelhas também afeta os ossos e pode causar dor nas articulações. Por isso, a associação inglesa parou de registrar a raça nos anos 1970, e alguns lugares proíbem a criação.",
        foto: "images/racas/scottish-fold.jpg",
        credito: "Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Scottish_Fold_-_CFF_cat_show_Heinola_2008-05-03_IMG_7882.JPG"
    },
    {
        nome: "Selkirk Rex",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["branco", "cinza", "creme", "laranja", "marrom", "preto"],
        peso: [3, 7],
        valor: [3500, 10000], // preço de fora do Brasil, convertido
        descricao: "Tem o pelo cheio e cacheado, como uma ovelhinha. É paciente e muito calmo.",
        historia: "Surgiu em 1987, no estado de Montana. Uma gata resgatada teve uma única filhote cacheada, que foi para a criadora Jeri Newman. Ela a chamou de Miss DiPesto, por causa de uma personagem de cabelo cacheado da série de TV \"A Gata e o Rato\". A gatinha teve filhotes com um Persa preto, e metade nasceu com cachos. O nome Selkirk é uma homenagem ao padrasto da criadora.",
        foto: "images/racas/selkirk-rex.jpg",
        credito: "Desaix83, d'après le travail d'Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Selkirk_Longhair.jpg"
    },
    {
        nome: "Serengeti",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["marrom", "cinza", "preto"],
        peso: [3.5, 7],
        valor: [3500, 11000], // preço de fora do Brasil, convertido
        descricao: "Tem pernas longas, orelhas grandes e manchas pretas. É ágil, falante e adora lugares altos.",
        historia: "Foi criado em 1994 pela bióloga Karen Sausman, na Califórnia, com o cruzamento de Bengal e Oriental de Pelo Curto. Ela queria um gato parecido com o serval, felino selvagem da África, mas sem usar animais selvagens no cruzamento. O nome lembra as planícies do Serengeti, na Tanzânia, onde vivem os servais. A raça ainda está em desenvolvimento.",
        foto: "images/racas/serengeti.jpg",
        credito: "Shandris, domínio público",
        fonte: "https://commons.wikimedia.org/wiki/File:Serengetimalecat.jpg"
    },
    {
        nome: "Snowshoe",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["creme", "marrom", "cinza", "branco"],
        peso: [3, 6],
        valor: [3500, 6500], // preço de fora do Brasil, convertido
        descricao: "Tem as cores do Siamês e as patinhas brancas, como se tivesse pisado na neve. É esperto e falante.",
        historia: "Surgiu nos anos 1960, na Filadélfia, quando três filhotes de uma gata Siamesa nasceram com as patas brancas. A criadora Dorothy Hinds-Daugherty gostou tanto que passou a cruzar Siameses com o Americano de Pelo Curto para repetir o desenho. O nome quer dizer \"sapato de neve\". Ela acabou desistindo, mas outra criadora, Vikki Olander, continuou o trabalho.",
        foto: "images/racas/snowshoe.jpg",
        credito: "Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Hattikatin_Lumipyry.JPG"
    },
    {
        nome: "Sokoke",
        origem: "Quênia",
        regiao: "África",
        cores: ["marrom"],
        peso: [3, 5],
        valor: [3000, 4500], // preço de fora do Brasil, convertido
        descricao: "Tem pernas longas e um desenho no pelo que lembra a casca de uma árvore. É ativo e gosta de escalar.",
        historia: "É natural da região da floresta de Arabuko-Sokoke, no litoral do Quênia. O povo de lá já conhecia esses gatos, chamados de khadzonzo. Em 1978, a artista Jeni Slater encontrou uma ninhada e começou a criá-los. Alguns foram levados para a Dinamarca, onde a raça se desenvolveu. O desenho do pelo ajuda na camuflagem entre as árvores.",
        foto: "images/racas/sokoke.jpg",
        credito: "Heikki Siltala, CC BY 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Kimburu_Sungura_Sana_of_Moosegrove_SOK_n_22_(cropped).jpg"
    },
    {
        nome: "Somali",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["laranja", "marrom", "cinza", "creme"],
        peso: [3, 5],
        valor: [4500, 8500], // preço de fora do Brasil, convertido
        descricao: "É o Abissínio de pelo longo, com um rabo cheio que lembra o de uma raposa. Curioso e muito ativo.",
        historia: "De vez em quando, nasciam filhotes de pelo longo em ninhadas de Abissínio. Muitos criadores escondiam esses gatinhos, com medo de estragar a fama da raça. Nos anos 1960 e 1970, a americana Evelyn Mague e criadores do Canadá decidiram valorizá-los. Ela escolheu o nome porque a Somália é vizinha da Etiópia, a antiga Abissínia.",
        foto: "images/racas/somali.jpg",
        credito: "Матвеева Ирина Владимировна, domínio público",
        fonte: "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BE%D0%BC%D0%B0%D0%BB%D0%B8%D0%B9%D1%81%D0%BA%D0%B0%D1%8F_%D0%BA%D0%BE%D1%88%D0%BA%D0%B0.jpg"
    },
    {
        nome: "Thai",
        origem: "Tailândia",
        regiao: "Ásia",
        cores: ["creme", "marrom", "cinza"],
        peso: [3, 6],
        valor: [1500, 4000], // preço de fora do Brasil, convertido
        descricao: "É o Siamês tradicional, com o corpo e o rosto mais arredondados. Falante, esperto e carinhoso.",
        historia: "Tem a aparência dos gatos que saíram da Tailândia no século 19. Com o tempo, o Siamês das exposições ficou cada vez mais fino e alongado, e o tipo antigo foi deixado de lado. Nos anos 1980, clubes da Europa e da América do Norte se uniram para preservá-lo. Em 1990, ele foi reconhecido como raça separada. Na Tailândia, é chamado de Wichien Maat.",
        foto: "images/racas/thai.jpg",
        credito: "Talar, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D0%BE%D1%82_%D0%9B%D1%83%D0%BB%D0%B0%D0%BC%D0%B5%D0%B9_%D0%A2%D0%B0%D0%B9%D1%81%D0%BA%D0%B0%D1%8F_%D0%9B%D0%B5%D0%B3%D0%B5%D0%BD%D0%B4%D0%B0,_%D0%A7%D0%B5%D0%BC%D0%BF%D0%B8%D0%BE%D0%BD_%D0%BC%D0%B8%D1%80%D0%B0_%D0%BF%D0%BE_%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D0%B5_WCF,_%D0%BE%D0%BA%D1%80%D0%B0%D1%81_%D0%B1%D0%BB%D1%8E_%D0%BF%D0%BE%D0%B8%D0%BD%D1%82_01_(cropped).jpg"
    },
    {
        nome: "Tonquinês",
        origem: "Canadá",
        regiao: "América",
        cores: ["marrom", "creme", "cinza"],
        peso: [2.5, 5.5],
        valor: [3500, 6500], // preço de fora do Brasil, convertido
        descricao: "Mistura o jeito ativo do Siamês com o carinho do Burmês. Costuma ter olhos de um azul-esverdeado.",
        historia: "Gatos parecidos já existiam no século 19, chamados de \"Siamês chocolate\". A raça moderna foi formada nos anos 1960 por duas criadoras, Margaret Conroy, do Canadá, e Jane Barletta, dos Estados Unidos, que cruzaram Siamês e Burmês. O Canadá foi o primeiro a reconhecê-la, em 1965. O nome lembra Tonquim, uma região do Vietnã, mas o gato não veio de lá.",
        foto: "images/racas/tonquines.jpg",
        credito: "Luigi Leahy, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Tonkinese_Cat_-_Leo.jpg"
    },
    {
        nome: "Toybob",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["creme", "marrom", "preto", "cinza", "branco"],
        peso: [1.5, 3],
        valor: [5500, 17000], // preço de fora do Brasil, convertido
        descricao: "É um dos menores gatos que existem, com um rabinho curto e torto. Dócil e brincalhão.",
        historia: "Foi desenvolvido na Rússia a partir dos anos 1980, com gatos muito pequenos de rabo curto. O tamanho e o rabinho vêm de mutações naturais. O nome junta \"toy\", brinquedo em inglês, e \"bob\", de rabo curto. Fora da Rússia, ainda é uma novidade: entrou como raça experimental em uma associação internacional em 2009 e foi reconhecido por outra em 2019.",
        foto: "images/racas/toybob.jpg",
        credito: "Nickolas Titkov, CC BY-SA 2.0",
        fonte: "https://commons.wikimedia.org/wiki/File:TOB_Velena-Kutc_(15818956518)_(cropped).jpg"
    },
    {
        nome: "Toyger",
        origem: "Estados Unidos",
        regiao: "América",
        cores: ["laranja", "marrom", "preto"],
        peso: [3, 7],
        valor: [8500, 19500], // preço de fora do Brasil, convertido
        descricao: "Tem listras escuras no pelo alaranjado, como um tigre em miniatura. É tranquilo e sociável.",
        historia: "Nos anos 1980, a americana Judy Sugden notou manchinhas diferentes na testa de um dos gatos dela e teve a ideia de criar um \"tigre de brinquedo\". Ela usou Bengals, gatos listrados e até um gato de rua trazido da Índia. Judy é filha de Jean Mill, a criadora do Bengal. Ela dizia que queria lembrar as pessoas de proteger os tigres de verdade.",
        foto: "images/racas/toyger.jpg",
        credito: "Heyocato, CC0",
        fonte: "https://commons.wikimedia.org/wiki/File:Toyger_cat.jpg"
    },
    {
        nome: "Van Turco",
        origem: "Turquia",
        regiao: "Ásia",
        cores: ["branco", "laranja", "creme", "preto"],
        peso: [3, 8],
        valor: [4500, 11000], // preço de fora do Brasil, convertido
        descricao: "Branco, com cor só na cabeça e no rabo. É forte, ativo e tem fama de gostar de água.",
        historia: "Em 1955, as fotógrafas britânicas Laura Lushington e Sonia Halliday ganharam dois gatos durante uma viagem à Turquia. Laura os levou para a Inglaterra, e os filhotes nasceram iguais aos pais: brancos, com cor só na cabeça e no rabo. Ela voltou à Turquia para buscar outros e formou a raça. O nome lembra a região do lago Van, mas os primeiros gatos vieram de outras cidades.",
        foto: "images/racas/van-turco.png",
        credito: "Matsu1024, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Turkish_Van_cat_transparent_(cropped).png"
    }
];

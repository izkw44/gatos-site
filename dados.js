// Aqui ficam os dados de TODOS os gatos do site.
// A página inicial (racas.js) e a biblioteca (biblioteca.js) leem esta mesma lista.

// Cada { } é um objeto: um conjunto de informações sobre uma coisa só, no formato nome: valor.
//
// COMO ACRESCENTAR UM GATO: copie um bloco inteiro, de { até }, cole no final da lista
// e troque as informações. Não esqueça da vírgula entre um bloco e outro.
//
//   regiao   -> Ásia, Europa, América ou África
//   cores    -> laranja, preto, branco, cinza, marrom, creme ou "sem pelo"
//   peso     -> [menor, maior], em quilos. Número quebrado usa ponto: 4.5
//   valor    -> [menor, maior], em reais, sem ponto de milhar.
//               OS VALORES SÃO ESTIMATIVAS: conferir com a cliente antes da entrega.
//   credito e fonte -> quem tirou a foto e de onde ela veio (a licença da foto exige isso)
//   video    -> opcional. Só os gatos que têm video aparecem na página inicial.
const gatos = [
    {
        nome: "Siamês",
        origem: "Tailândia",
        regiao: "Ásia",
        cores: ["creme", "marrom", "cinza"],
        peso: [3, 5],
        valor: [1000, 4000],
        descricao: "Conversador e muito apegado à família. Tem olhos azuis e as pontas do corpo mais escuras.",
        historia: "Vem do antigo Sião, hoje Tailândia, onde já aparecia em manuscritos antigos. Chegou à Europa no fim do século 19 e virou uma das raças mais conhecidas do mundo.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/1/16/Siamese_cat_Vaillante.JPG",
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
        valor: [4000, 10000],
        descricao: "Uma das maiores raças do mundo. Apesar do tamanho, é conhecido por ser dócil e brincalhão.",
        historia: "Surgiu no estado do Maine, onde vivia em fazendas e caçava ratos. O pelo grosso e as patas largas ajudavam a enfrentar a neve.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/8/87/M%C3%A2le_Black_Silver_Blotched_Tabby.jpeg",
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
        historia: "Em 1966, uma gata do Canadá teve um filhote sem pelo por uma mutação natural. A raça foi criada a partir de gatos com essa característica.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Sphynx_-_cat._img_031.jpg/960px-Sphynx_-_cat._img_031.jpg",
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
        valor: [3000, 8000],
        descricao: "Tem manchas que lembram um leopardo. É cheio de energia e adora escalar e brincar.",
        historia: "Nasceu do cruzamento de gatos domésticos com o gato-leopardo-asiático, uma espécie selvagem. O objetivo era ter um gato de casa com aparência de felino da mata.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Paintedcats_Red_Star_standing.jpg/960px-Paintedcats_Red_Star_standing.jpg",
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
        historia: "É uma das raças mais antigas da Inglaterra. Descende de gatos de rua e de fazenda, e já participava das primeiras exposições de gatos, no século 19.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Mystica_from_British_Empire_Cattery.jpg/960px-Mystica_from_British_Empire_Cattery.jpg",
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
        historia: "Foi criado na Califórnia nos anos 1960 por Ann Baker, que escolhia os gatos mais dóceis para formar a raça.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/6/64/Ragdoll_from_Gatil_Ragbelas.jpg",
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
        historia: "O nome vem da antiga Pérsia, hoje Irã. Gatos de pelo longo daquela região foram levados para a Europa, onde a raça ganhou a aparência atual.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/8/81/Persialainen.jpg",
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
        historia: "É uma raça natural da região de Ancara, antiga Angorá, na Turquia. O zoológico da cidade mantém há décadas uma criação para preservar esses gatos.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Angora_Turc_blanche_KEWELL_grande_Championne.jpg/960px-Angora_Turc_blanche_KEWELL_grande_Championne.jpg",
        credito: "Vinydeluz, CC BY-SA 4.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Angora_Turc_blanche_KEWELL_grande_Championne.jpg"
    },
    {
        nome: "Azul Russo",
        origem: "Rússia",
        regiao: "Europa",
        cores: ["cinza"],
        peso: [3, 6],
        valor: [3000, 8000],
        descricao: "Tem pelo cinza-azulado e olhos verdes. É reservado com estranhos e muito fiel a quem conhece.",
        historia: "Acredita-se que veio da região do porto de Arcangel, no norte da Rússia, e chegou à Inglaterra em navios no século 19.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Russian_blue.jpg",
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
        historia: "É um gato natural da Noruega, acostumado ao frio e às florestas. Aparece até em lendas nórdicas. O pelo grosso protege da neve e da água.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/6/65/Dalaja-Doll-norv%C3%A9gien-ambre-blotched-tabby_avec-blanc_2008_%28cropped%29.jpg",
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
        historia: "É uma raça natural da Rússia, conhecida há séculos por lá. O pelo em camadas se desenvolveu para aguentar invernos muito frios.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/2/27/Samiha%27s_Siberian_cat_Moon_Pie.jpg",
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
        historia: "Leva o nome do país onde gatos pequenos e marrons viviam nas ruas. A raça foi registrada nos Estados Unidos a partir dos anos 1970.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Raw_Singapura.jpg/960px-Raw_Singapura.jpg",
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
        historia: "\"Mau\" é a palavra egípcia para gato. Ele lembra os gatos malhados da arte do Egito antigo, e a raça moderna foi formada nos anos 1950.",
        foto: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/RoyalNefertt_Serket_of_AchetAton.jpg/960px-RoyalNefertt_Serket_of_AchetAton.jpg",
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
        historia: "Vive no Japão há séculos e aparece em pinturas antigas. O famoso gatinho da sorte, o maneki-neko, costuma ser ligado a ele.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/5/56/JapaneseBobtailBlueEyedMi-ke.JPG",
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
        historia: "Descende dos gatos de rua do Brasil, trazidos pelos portugueses. Foi a primeira raça brasileira reconhecida internacionalmente, nos anos 1990.",
        foto: "https://upload.wikimedia.org/wikipedia/commons/8/87/Gato_pelo_curto_brasileiro.JPG",
        credito: "J.Jazz, CC BY-SA 3.0",
        fonte: "https://commons.wikimedia.org/wiki/File:Gato_pelo_curto_brasileiro.JPG"
    }
];

import { Injectable } from '@angular/core';
import { Movie, Comment } from '../../models/movie.model';

@Injectable({ providedIn: 'root' })
export class MovieService {

  private movies: Movie[] = [
    {
      id: 1,
      title: 'The Dark Knight',
      year: 2008,
      genre: ['Acción', 'Crimen', 'Drama'],
      rating: 9.0,
      director: 'Christopher Nolan',
      synopsis: 'Batman se enfrenta al Joker, un criminal caótico que siembra el terror en Gotham City.',
      longSynopsis: 'En esta secuela de Batman Begins, Bruce Wayne (Christian Bale) adopta el manto de Batman para luchar contra el crimen organizado de Gotham City. Pero cuando el Joker (Heath Ledger), un agente del caos con una mente brillante pero retorcida, emerge para desafiar a Batman y a toda la ciudad, la situación se vuelve incontrolable. Con el teniente Gordon y el fiscal Harvey Dent como aliados, Batman deberá tomar decisiones que pondrán a prueba sus principios y definirán su legado.',
      poster: 'https://picsum.photos/seed/darkknight/300/450',
      backdrop: 'https://picsum.photos/seed/darkknight_bg/1400/700',
      releaseDate: '2008-07-18',
      duration: 152,
      featured: true,
      review: 'Una obra maestra del cine de superhéroes. Heath Ledger entrega una actuación que trasciende el género y convierte al Joker en uno de los villanos más memorables de la historia del cine. Nolan logra crear un thriller criminal de primer nivel envuelto en capa de héroe.',
      actors: [
        { name: 'Christian Bale', character: 'Bruce Wayne / Batman', photo: 'https://picsum.photos/seed/bale/100/100' },
        { name: 'Heath Ledger', character: 'Joker', photo: 'https://picsum.photos/seed/ledger/100/100' },
        { name: 'Aaron Eckhart', character: 'Harvey Dent', photo: 'https://picsum.photos/seed/eckhart/100/100' },
        { name: 'Maggie Gyllenhaal', character: 'Rachel Dawes', photo: 'https://picsum.photos/seed/maggie/100/100' },
        { name: 'Gary Oldman', character: 'Lt. Gordon', photo: 'https://picsum.photos/seed/oldman/100/100' },
        { name: 'Michael Caine', character: 'Alfred', photo: 'https://picsum.photos/seed/caine/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/dk_p1/800/450',
        'https://picsum.photos/seed/dk_p2/800/450',
        'https://picsum.photos/seed/dk_p3/800/450',
        'https://picsum.photos/seed/dk_p4/800/450'
      ],
      comments: [
        { id: 1, author: 'Carlos M.', text: 'La mejor película de superhéroes jamás hecha. Heath Ledger es simplemente increíble.', rating: 5, date: '2024-03-15', avatar: 'https://picsum.photos/seed/user1/40/40' },
        { id: 2, author: 'Laura P.', text: 'Una obra de arte cinematográfica. La actuación del Joker me dejó sin palabras.', rating: 5, date: '2024-02-20', avatar: 'https://picsum.photos/seed/user2/40/40' }
      ]
    },
    {
      id: 2,
      title: 'Interstellar',
      year: 2014,
      genre: ['Ciencia Ficción', 'Aventura', 'Drama'],
      rating: 8.7,
      director: 'Christopher Nolan',
      synopsis: 'Un equipo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.',
      longSynopsis: 'En un futuro donde la Tierra se enfrenta a una crisis alimentaria catastrófica, el ex piloto Cooper (Matthew McConaughey) es reclutado para liderar una misión espacial crucial. Junto a un equipo de científicos, viajará a través de un agujero de gusano recién descubierto cerca de Saturno, explorando planetas en otra galaxia que podrían salvar a la humanidad. Mientras tanto, su hija Murph (Jessica Chastain) trabaja en la Tierra para resolver las ecuaciones que permitirían el despegue de toda la civilización humana.',
      poster: 'https://picsum.photos/seed/interstellar/300/450',
      backdrop: 'https://picsum.photos/seed/interstellar_bg/1400/700',
      releaseDate: '2014-11-07',
      duration: 169,
      featured: false,
      review: 'Nolan nos entrega una epopeya espacial emocionalmente devastadora. La cinematografía de Hoyte van Hoytema y la música de Hans Zimmer crean una experiencia audiovisual sin igual. La película es ambiciosa, inteligente y profundamente humana.',
      actors: [
        { name: 'Matthew McConaughey', character: 'Cooper', photo: 'https://picsum.photos/seed/matthew/100/100' },
        { name: 'Anne Hathaway', character: 'Amelia Brand', photo: 'https://picsum.photos/seed/anne/100/100' },
        { name: 'Jessica Chastain', character: 'Murph (adulta)', photo: 'https://picsum.photos/seed/jessica/100/100' },
        { name: 'Matt Damon', character: 'Dr. Mann', photo: 'https://picsum.photos/seed/matt/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/inter_p1/800/450',
        'https://picsum.photos/seed/inter_p2/800/450',
        'https://picsum.photos/seed/inter_p3/800/450'
      ],
      comments: [
        { id: 1, author: 'Andrés R.', text: 'La escena del agujero negro me cambió la vida. La ciencia detrás es fascinante.', rating: 5, date: '2024-01-10', avatar: 'https://picsum.photos/seed/user3/40/40' }
      ]
    },
    {
      id: 3,
      title: 'Inception',
      year: 2010,
      genre: ['Ciencia Ficción', 'Acción', 'Thriller'],
      rating: 8.8,
      director: 'Christopher Nolan',
      synopsis: 'Un ladrón que roba secretos corporativos a través de sueños recibe la misión de plantar una idea en la mente de alguien.',
      longSynopsis: 'Dom Cobb (Leonardo DiCaprio) es un ladrón experto en el arte de la extracción: robar los secretos más valiosos del subconsciente durante el estado de sueño. Esta habilidad lo ha convertido en el mejor en lo que hace, pero también en un fugitivo internacional. Ahora Cobb recibe la oportunidad de recuperar su vida: si logra realizar la "inceptción", plantar una idea en lugar de robarla. Pero para que el plan funcione, deberá construir un sueño dentro de otro sueño.',
      poster: 'https://picsum.photos/seed/inception/300/450',
      backdrop: 'https://picsum.photos/seed/inception_bg/1400/700',
      releaseDate: '2010-07-16',
      duration: 148,
      review: 'Un desafío intelectual envuelto en un espectáculo de acción impresionante. La narrativa de múltiples capas, los efectos visuales revolucionarios y las actuaciones excelentes hacen de Inception una experiencia cinematográfica única.',
      actors: [
        { name: 'Leonardo DiCaprio', character: 'Dom Cobb', photo: 'https://picsum.photos/seed/leo/100/100' },
        { name: 'Joseph Gordon-Levitt', character: 'Arthur', photo: 'https://picsum.photos/seed/joseph/100/100' },
        { name: 'Elliot Page', character: 'Ariadne', photo: 'https://picsum.photos/seed/elliot/100/100' },
        { name: 'Tom Hardy', character: 'Eames', photo: 'https://picsum.photos/seed/hardy/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/inc_p1/800/450',
        'https://picsum.photos/seed/inc_p2/800/450',
        'https://picsum.photos/seed/inc_p3/800/450'
      ],
      comments: [
        { id: 1, author: 'Paula V.', text: '¿Sigue girando el trompo? La película que más me ha hecho pensar en años.', rating: 5, date: '2024-04-05', avatar: 'https://picsum.photos/seed/user4/40/40' }
      ]
    },
    {
      id: 4,
      title: 'Parasite',
      year: 2019,
      genre: ['Drama', 'Thriller', 'Crimen'],
      rating: 8.6,
      director: 'Bong Joon-ho',
      synopsis: 'Una familia pobre se infiltra en la vida de una acaudalada familia con consecuencias inesperadas.',
      longSynopsis: 'La familia Kim vive en un semisótano miserable, sobreviviendo como puede. Un día, el hijo mayor Ki-woo consigue un empleo como tutor de inglés en la lujosa mansión de la familia Park. Poco a poco, toda la familia Kim se va infiltrando en la vida de los Park haciéndose pasar por profesionales no relacionados entre sí. Pero la tensa coexistencia de dos mundos extremos desencadenará una serie de eventos que nadie podría haber anticipado.',
      poster: 'https://picsum.photos/seed/parasite/300/450',
      backdrop: 'https://picsum.photos/seed/parasite_bg/1400/700',
      releaseDate: '2019-11-08',
      duration: 132,
      review: 'Bong Joon-ho crea un thriller social perfecto que teje con maestría la comedia negra, el drama y el horror. Ganadora del Oscar a Mejor Película, es una declaración sobre la desigualdad económica que resulta universal y profundamente perturbadora.',
      actors: [
        { name: 'Song Kang-ho', character: 'Kim Ki-taek', photo: 'https://picsum.photos/seed/song/100/100' },
        { name: 'Choi Woo-shik', character: 'Kim Ki-woo', photo: 'https://picsum.photos/seed/choi/100/100' },
        { name: 'Park So-dam', character: 'Kim Ki-jung', photo: 'https://picsum.photos/seed/park/100/100' },
        { name: 'Jang Hye-jin', character: 'Chung-sook', photo: 'https://picsum.photos/seed/jang/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/par_p1/800/450',
        'https://picsum.photos/seed/par_p2/800/450',
        'https://picsum.photos/seed/par_p3/800/450'
      ],
      comments: [
        { id: 1, author: 'Daniela F.', text: 'La mejor película extranjera que he visto. El giro de la segunda mitad es impactante.', rating: 5, date: '2024-02-14', avatar: 'https://picsum.photos/seed/user5/40/40' }
      ]
    },
    {
      id: 5,
      title: 'Joker',
      year: 2019,
      genre: ['Drama', 'Crimen', 'Thriller'],
      rating: 8.5,
      director: 'Todd Phillips',
      synopsis: 'El origen del icónico villano de DC Comics: un comediante fracasado que desciende a la locura.',
      longSynopsis: 'Arthur Fleck (Joaquin Phoenix) es un hombre marginalizado que vive con su madre enferma en Gotham City, una ciudad sumida en el caos social. Trabaja como payaso y aspira a ser comediante de stand-up, pero su vida se derrumba progresivamente. El rechazo social constante y una condición neurológica que le provoca carcajadas incontrolables lo llevan a un proceso de transformación que dará origen al temido Joker. Una película que explora las raíces de la violencia en la injusticia social.',
      poster: 'https://picsum.photos/seed/joker2019/300/450',
      backdrop: 'https://picsum.photos/seed/joker_bg/1400/700',
      releaseDate: '2019-10-04',
      duration: 122,
      review: 'Joaquin Phoenix entrega una de las actuaciones más memorables de la década. La película es un estudio de personaje oscuro y perturbador que se apoya en la tradición del cine de Martin Scorsese. León de Oro en Venecia bien merecido.',
      actors: [
        { name: 'Joaquin Phoenix', character: 'Arthur Fleck / Joker', photo: 'https://picsum.photos/seed/phoenix/100/100' },
        { name: 'Robert De Niro', character: 'Murray Franklin', photo: 'https://picsum.photos/seed/deniro/100/100' },
        { name: 'Zazie Beetz', character: 'Sophie Dumond', photo: 'https://picsum.photos/seed/zazie/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/jok_p1/800/450',
        'https://picsum.photos/seed/jok_p2/800/450',
        'https://picsum.photos/seed/jok_p3/800/450'
      ],
      comments: [
        { id: 1, author: 'Miguel A.', text: 'Phoenix se convierte literalmente en el personaje. Escalofriante y fascinante.', rating: 5, date: '2024-03-20', avatar: 'https://picsum.photos/seed/user6/40/40' }
      ]
    },
    {
      id: 6,
      title: 'Dune',
      year: 2021,
      genre: ['Ciencia Ficción', 'Aventura', 'Drama'],
      rating: 8.0,
      director: 'Denis Villeneuve',
      synopsis: 'El heredero de una familia noble lidera a su pueblo en un planeta desértico con el recurso más valioso del universo.',
      longSynopsis: 'Paul Atreides (Timothée Chalamet), un brillante y talentoso joven nacido con un gran destino, debe viajar al planeta más peligroso del universo para asegurar el futuro de su familia y de su pueblo. La misión es controlar Arrakis, el único planeta que produce el espécimen más valioso del universo: la especia. Mientras las fuerzas malévolas se enfrentan por el control del planeta, Paul debe elegir entre el amor de su vida y el destino del universo conocido.',
      poster: 'https://picsum.photos/seed/dune2021/300/450',
      backdrop: 'https://picsum.photos/seed/dune_bg/1400/700',
      releaseDate: '2021-10-22',
      duration: 155,
      review: 'Denis Villeneuve logra llevar a la pantalla grande la épica novela de Frank Herbert de manera magistral. Los paisajes desérticos de Arrakis cobran vida con una fotografía sublime. La primera parte de una trilogía prometedora.',
      actors: [
        { name: 'Timothée Chalamet', character: 'Paul Atreides', photo: 'https://picsum.photos/seed/timothee/100/100' },
        { name: 'Rebecca Ferguson', character: 'Lady Jessica', photo: 'https://picsum.photos/seed/rebecca/100/100' },
        { name: 'Oscar Isaac', character: 'Duke Leto', photo: 'https://picsum.photos/seed/oscar/100/100' },
        { name: 'Zendaya', character: 'Chani', photo: 'https://picsum.photos/seed/zendaya/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/dun_p1/800/450',
        'https://picsum.photos/seed/dun_p2/800/450',
        'https://picsum.photos/seed/dun_p3/800/450'
      ],
      comments: [
        { id: 1, author: 'Sofía T.', text: 'Visualmente impresionante. La escala de la producción es abrumadora.', rating: 4, date: '2024-01-25', avatar: 'https://picsum.photos/seed/user7/40/40' }
      ]
    },
    {
      id: 7,
      title: 'Oppenheimer',
      year: 2023,
      genre: ['Drama', 'Historia', 'Thriller'],
      rating: 8.9,
      director: 'Christopher Nolan',
      synopsis: 'La historia del físico que lideró el Proyecto Manhattan y creó la primera bomba atómica.',
      longSynopsis: 'J. Robert Oppenheimer (Cillian Murphy) es un físico brillante que, durante la Segunda Guerra Mundial, es reclutado para dirigir el Proyecto Manhattan: el programa secreto que desarrollará la primera bomba atómica. A medida que el proyecto avanza en Los Álamos, Oppenheimer se enfrenta a dilemas morales profundos sobre las consecuencias de su trabajo. La película explora su vida desde los años universitarios hasta las audiencias del Senado donde fue juzgado por sus supuestas simpatías comunistas.',
      poster: 'https://picsum.photos/seed/oppenheimer23/300/450',
      backdrop: 'https://picsum.photos/seed/opp_bg/1400/700',
      releaseDate: '2023-07-21',
      duration: 180,
      featured: true,
      review: 'La obra más ambiciosa de Nolan hasta la fecha. Cillian Murphy ofrece una actuación titánica y la película funciona simultáneamente como thriller, drama histórico y reflexión filosófica sobre la responsabilidad científica. Un cine de la más alta envergadura.',
      actors: [
        { name: 'Cillian Murphy', character: 'J. Robert Oppenheimer', photo: 'https://picsum.photos/seed/cillian/100/100' },
        { name: 'Emily Blunt', character: 'Kitty Oppenheimer', photo: 'https://picsum.photos/seed/emily/100/100' },
        { name: 'Matt Damon', character: 'Gral. Leslie Groves', photo: 'https://picsum.photos/seed/damon/100/100' },
        { name: 'Robert Downey Jr.', character: 'Lewis Strauss', photo: 'https://picsum.photos/seed/rdj/100/100' },
        { name: 'Florence Pugh', character: 'Jean Tatlock', photo: 'https://picsum.photos/seed/florence/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/opp_p1/800/450',
        'https://picsum.photos/seed/opp_p2/800/450',
        'https://picsum.photos/seed/opp_p3/800/450',
        'https://picsum.photos/seed/opp_p4/800/450'
      ],
      comments: [
        { id: 1, author: 'Roberto C.', text: 'Tres horas que pasan en un abrir y cerrar de ojos. La secuencia de la prueba Trinity es alucinante.', rating: 5, date: '2024-04-10', avatar: 'https://picsum.photos/seed/user8/40/40' }
      ]
    },
    {
      id: 8,
      title: 'Top Gun: Maverick',
      year: 2022,
      genre: ['Acción', 'Drama'],
      rating: 8.3,
      director: 'Joseph Kosinski',
      synopsis: 'Maverick regresa para entrenar a una nueva generación de pilotos para una misión imposible.',
      longSynopsis: 'Después de más de 30 años de servicio como uno de los mejores aviadores de la Marina, Pete "Maverick" Mitchell (Tom Cruise) sigue donde siempre ha estado, empujando los límites como valiente piloto de pruebas. Evitando los ascensos en el escalafón que lo alejarían de sus aviones, Maverick es enviado al programa Top Gun para entrenar a un destacamento de graduados para una misión especializada que ningún piloto vivo ha intentado jamás.',
      poster: 'https://picsum.photos/seed/topgun2022/300/450',
      backdrop: 'https://picsum.photos/seed/topgun_bg/1400/700',
      releaseDate: '2022-05-27',
      duration: 131,
      review: 'Una secuela que supera a su predecesora. Tom Cruise demuestra por qué es la última gran estrella de Hollywood. Las secuencias aéreas filmadas en aviones reales son de un realismo impresionante. Pura adrenalina y emoción.',
      actors: [
        { name: 'Tom Cruise', character: 'Maverick', photo: 'https://picsum.photos/seed/cruise/100/100' },
        { name: 'Miles Teller', character: 'Rooster', photo: 'https://picsum.photos/seed/teller/100/100' },
        { name: 'Jennifer Connelly', character: 'Penny Benjamin', photo: 'https://picsum.photos/seed/connelly/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/tg_p1/800/450',
        'https://picsum.photos/seed/tg_p2/800/450'
      ],
      comments: [
        { id: 1, author: 'Javier M.', text: 'Me levanté del asiento en el cine. La mejor película de acción en décadas.', rating: 5, date: '2024-03-01', avatar: 'https://picsum.photos/seed/user9/40/40' }
      ]
    },
    {
      id: 9,
      title: 'Avengers: Endgame',
      year: 2019,
      genre: ['Acción', 'Ciencia Ficción', 'Aventura'],
      rating: 8.4,
      director: 'Anthony y Joe Russo',
      synopsis: 'Los Vengadores supervivientes buscan deshacer las acciones de Thanos y restaurar al universo.',
      longSynopsis: 'Después del devastador evento de Infinity War donde Thanos borró la mitad de la vida del universo, los Vengadores supervivientes deben lidiar con el fracaso. Pero cuando se presenta una segunda oportunidad para derrotar a Thanos y restaurar a las víctimas del chasquido, los héroes deben reunirse y viajar a través del tiempo para recuperar las Gemas del Infinito antes de que sea demasiado tarde. El final de la Saga del Infinito reúne a más de 20 personajes del MCU en una batalla épica.',
      poster: 'https://picsum.photos/seed/endgame2019/300/450',
      backdrop: 'https://picsum.photos/seed/endgame_bg/1400/700',
      releaseDate: '2019-04-26',
      duration: 181,
      review: 'Un evento cinematográfico sin precedentes. La película recompensa 11 años de construcción del MCU con una conclusión épica y emocionalmente satisfactoria. La batalla final es el mayor espectáculo de acción jamás puesto en pantalla.',
      actors: [
        { name: 'Robert Downey Jr.', character: 'Iron Man', photo: 'https://picsum.photos/seed/rdj2/100/100' },
        { name: 'Chris Evans', character: 'Capitán América', photo: 'https://picsum.photos/seed/evans/100/100' },
        { name: 'Scarlett Johansson', character: 'Black Widow', photo: 'https://picsum.photos/seed/scarlett/100/100' },
        { name: 'Chris Hemsworth', character: 'Thor', photo: 'https://picsum.photos/seed/hemsworth/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/avg_p1/800/450',
        'https://picsum.photos/seed/avg_p2/800/450',
        'https://picsum.photos/seed/avg_p3/800/450'
      ],
      comments: [
        { id: 1, author: 'Ana G.', text: '"América…Avengers Assemble." Los aplausos en el cine no paraban.', rating: 5, date: '2024-02-28', avatar: 'https://picsum.photos/seed/user10/40/40' }
      ]
    },
    {
      id: 10,
      title: 'The Batman',
      year: 2022,
      genre: ['Acción', 'Crimen', 'Drama'],
      rating: 7.9,
      director: 'Matt Reeves',
      synopsis: 'Un Batman en sus primeros años investiga una serie de crímenes perpetrados por un asesino en serie misterioso.',
      longSynopsis: 'En el segundo año de Bruce Wayne (Robert Pattinson) como el Vigilante Enmascarado, la corrupción de Gotham City alcanza nuevos niveles. Cuando un asesino en serie conocido como el Acertijo (Paul Dano) comienza a cazar a figuras de poder dejando pistas crípticas, Batman debe descender a las calles más oscuras de la ciudad. La investigación lo llevará a encontrarse con Selina Kyle (Zoë Kravitz) y a revelar secretos que sacudirán los cimientos de Gotham.',
      poster: 'https://picsum.photos/seed/batman2022/300/450',
      backdrop: 'https://picsum.photos/seed/batman_bg/1400/700',
      releaseDate: '2022-03-04',
      duration: 176,
      review: 'Matt Reeves entrega el Batman más oscuro y noir del cine. Robert Pattinson sorprende con una interpretación intensa y vulnerable. La cinematografía lluvia es extraordinaria y Zoë Kravitz es la mejor Catwoman que hemos visto.',
      actors: [
        { name: 'Robert Pattinson', character: 'Bruce Wayne / Batman', photo: 'https://picsum.photos/seed/pattinson/100/100' },
        { name: 'Zoë Kravitz', character: 'Selina Kyle / Catwoman', photo: 'https://picsum.photos/seed/zoe/100/100' },
        { name: 'Paul Dano', character: 'Edward Nashton / Riddler', photo: 'https://picsum.photos/seed/dano/100/100' },
        { name: 'Colin Farrell', character: 'Oswald Cobblepot', photo: 'https://picsum.photos/seed/farrell/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/bat_p1/800/450',
        'https://picsum.photos/seed/bat_p2/800/450'
      ],
      comments: [
        { id: 1, author: 'Valentina O.', text: 'Oscuro, atmosférico y visualmente impresionante. Pattinson me convenció completamente.', rating: 4, date: '2024-03-10', avatar: 'https://picsum.photos/seed/user11/40/40' }
      ]
    },
    {
      id: 11,
      title: 'Everything Everywhere All at Once',
      year: 2022,
      genre: ['Ciencia Ficción', 'Comedia', 'Drama'],
      rating: 7.8,
      director: 'Daniel Kwan y Daniel Scheinert',
      synopsis: 'Una inmigrante china debe explorar otros universos para salvar su mundo y su relación con su hija.',
      longSynopsis: 'Evelyn Wang (Michelle Yeoh) es una inmigrante china con una lavandería, un matrimonio en crisis y una hija con quien no se comunica bien. Durante una auditoría del IRS, descubre que existen universos paralelos y que ella es la única capaz de salvar el multiverso de una amenaza existencial. Para hacerlo debe conectar con las diferentes versiones de sí misma en otros universos y absorber sus habilidades. Una película absurda, emotiva y filosófica sobre el amor familiar y el nihilismo.',
      poster: 'https://picsum.photos/seed/eeaao2022/300/450',
      backdrop: 'https://picsum.photos/seed/eeaao_bg/1400/700',
      releaseDate: '2022-04-08',
      duration: 139,
      review: 'La película más original de los últimos años. Los Daniels crean algo completamente único: caótica, emotiva, absurda y profundamente humana. Michelle Yeoh da la actuación de su carrera y ganó merecidamente el Oscar. Un fenómeno cinematográfico.',
      actors: [
        { name: 'Michelle Yeoh', character: 'Evelyn Wang', photo: 'https://picsum.photos/seed/yeoh/100/100' },
        { name: 'Ke Huy Quan', character: 'Waymond Wang', photo: 'https://picsum.photos/seed/quan/100/100' },
        { name: 'Jamie Lee Curtis', character: 'Deirdre Beaubeirdra', photo: 'https://picsum.photos/seed/jamie/100/100' },
        { name: 'Stephanie Hsu', character: 'Joy Wang', photo: 'https://picsum.photos/seed/stephanie/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/eea_p1/800/450',
        'https://picsum.photos/seed/eea_p2/800/450',
        'https://picsum.photos/seed/eea_p3/800/450'
      ],
      comments: [
        { id: 1, author: 'Camila B.', text: 'Nunca había llorado y reído al mismo tiempo en una película. Una experiencia única.', rating: 5, date: '2024-04-15', avatar: 'https://picsum.photos/seed/user12/40/40' }
      ]
    },
    {
      id: 12,
      title: 'Spider-Man: No Way Home',
      year: 2021,
      genre: ['Acción', 'Ciencia Ficción', 'Comedia'],
      rating: 8.3,
      director: 'Jon Watts',
      synopsis: 'Peter Parker pide a Doctor Strange que borre su identidad como Spider-Man, con consecuencias multiversales.',
      longSynopsis: 'Tras revelar su identidad como Spider-Man, Peter Parker (Tom Holland) pide a Doctor Strange que lance un hechizo para que el mundo olvide quién es. Pero el hechizo sale mal y abre el multiverso, trayendo a villanos de otras dimensiones: el Doctor Octopus, Electro, el Hombre de Arena, el Lagarto y el Duende Verde. Para solucionar el caos, Peter deberá tomar decisiones que lo cambiarán para siempre, contando con la ayuda de versiones alternativas de sí mismo.',
      poster: 'https://picsum.photos/seed/spiderman21/300/450',
      backdrop: 'https://picsum.photos/seed/spiderman_bg/1400/700',
      releaseDate: '2021-12-17',
      duration: 148,
      review: 'Una carta de amor a los fans de décadas de Spider-Man. El tercer acto genera una experiencia colectiva en el cine como pocas veces se logra. Tom Holland madura como actor y el fanservice está perfectamente balanceado con el drama emocional.',
      actors: [
        { name: 'Tom Holland', character: 'Peter Parker / Spider-Man', photo: 'https://picsum.photos/seed/holland/100/100' },
        { name: 'Zendaya', character: 'MJ', photo: 'https://picsum.photos/seed/zendaya2/100/100' },
        { name: 'Benedict Cumberbatch', character: 'Doctor Strange', photo: 'https://picsum.photos/seed/benedict/100/100' },
        { name: 'Alfred Molina', character: 'Doctor Octopus', photo: 'https://picsum.photos/seed/molina/100/100' }
      ],
      photos: [
        'https://picsum.photos/seed/sp_p1/800/450',
        'https://picsum.photos/seed/sp_p2/800/450'
      ],
      comments: [
        { id: 1, author: 'Nicolás H.', text: 'El cine explotó cuando aparecieron los otros Spider-Man. Magia pura del cine de superhéroes.', rating: 5, date: '2024-03-22', avatar: 'https://picsum.photos/seed/user13/40/40' }
      ]
    }
  ];

  getMovies(): Movie[] {
    return [...this.movies].sort((a, b) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
    );
  }

  getMovieById(id: number): Movie | undefined {
    return this.movies.find(m => m.id === id);
  }

  getFeaturedMovies(): Movie[] {
    return this.movies.filter(m => m.featured);
  }

  getGenres(): string[] {
    const all = this.movies.flatMap(m => m.genre);
    return [...new Set(all)].sort();
  }

  getYears(): number[] {
    const all = this.movies.map(m => m.year);
    return [...new Set(all)].sort((a, b) => b - a);
  }

  searchMovies(query: string, genre: string, year: string): Movie[] {
    return this.getMovies().filter(m => {
      const matchQuery = !query ||
        m.title.toLowerCase().includes(query.toLowerCase()) ||
        m.director.toLowerCase().includes(query.toLowerCase());
      const matchGenre = !genre || m.genre.includes(genre);
      const matchYear = !year || m.year === +year;
      return matchQuery && matchGenre && matchYear;
    });
  }

  addComment(movieId: number, comment: Omit<Comment, 'id' | 'date' | 'avatar'>): Movie | undefined {
    const movie = this.movies.find(m => m.id === movieId);
    if (!movie) return undefined;
    const newComment: Comment = {
      ...comment,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      avatar: `https://picsum.photos/seed/new${Date.now()}/40/40`
    };
    movie.comments.unshift(newComment);
    return movie;
  }

  getStarArray(rating: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
  }
}

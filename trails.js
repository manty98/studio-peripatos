// Trips built around one idea instead of one skill: places most visitors miss, and something you make. Written by hand, so the AI never rewrites them.
// The colours trip is spelled out. The others are short lines:
// @name|towns;on the way|skill|picture|colour|who or where    ?why    1 title|morning|afternoon|what you can do after (1 = never leave out, 4 = first to go)    *before you leave    !job|what|why
self.TRAILS=(()=>{const T={colours:{
  name:'Coloured temple expedition',re:/\b(?:colou?r(?:ed|ful|s)?|rainbow)\b.*\b(?:temples?|wats?)\b|\b(?:temples?|wats?)\b.*\b(?:colou?rs|colou?rful|colou?red)\b|\b(?:white|blue) temple\b/i,
  near:/thailand|chiang/i,at:['Chiang Mai, Thailand','Chiang Rai, Thailand'],place:'Chiang Mai, Thailand',skill:'I want to learn Silversmithing',motif:'mountain',colour:'blue',
  title:'White, blue, black, silver, gold',what:'among the coloured temples of northern Thailand',
  why:'Four temples and one strange black house. Most people photograph them and leave. You take down one colour a day in a small notebook, and hammer a piece of silver of your own.',
  first:{t:'buy a small notebook and five pencils.',pm:'Buy a small notebook and five pencils: white, blue, black, silver and gold. Walk to the nearest temple and draw one thing.',eve:'Eat early and sleep early.'},
  last:{t:'Lay the five colours side by side.',am:'Go back to the colour you liked most, and draw it once more.',pm:'Finish the notebook over a coffee.',eve:'Eat well. You earned it.',can:'Say why each one is the colour it is'},
  seq:{3:'rai1 rai2 silver',4:'gold rai1 rai2 silver',5:'gold rai1 rai2 silver silver2',6:'gold rai1 rai2 slow silver silver2',7:'gold brick rai1 rai2 slow silver silver2',8:'gold brick rai1 rai2 slow silver silver2 cook',9:'gold brick rai1 rai2 slow silver silver2 cook silver3',10:'gold brick rai1 rai2 slow silver silver2 cook silver3 slow',11:'gold brick rai1 rai2 slow silver silver2 cook silver3 slow back',12:'gold brick rai1 rai2 slow silver silver2 cook silver3 slow back silver3'},
  days:{
    gold:{t:'Gold. Doi Suthep, above the city.',am:'Go up early, before the groups. Walk once around the golden tower with everyone else, slowly.',pm:'Come down to Wat Phra Singh in the old city. More gold, and painted walls to copy from.',eve:'Your first page: gold, without a gold pencil if you can.',can:'Draw a Lanna roof in ten lines'},
    brick:{t:'No colour at all. The old city on foot.',am:'Wat Chedi Luang: a huge broken tower of bare brick. Draw it in pencil only.',pm:'Walk the small temples nobody has on a list. Count the colours on one door.',eve:'Eat khao soi, the curry noodles of the north.',can:'See what paint was hiding'},
    rai1:{t:'Blue. The bus to Chiang Rai, then Wat Rong Suea Ten.',am:'Take a morning bus to Chiang Rai. It is about three and a half hours through the hills.',pm:'The Blue Temple, late in the day. Sit on the floor inside and look up.',eve:'Stay the night here. Draw the blue from memory.',can:'Mix that blue, or get close'},
    rai2:{t:'White, then black.',am:'The White Temple, Wat Rong Khun, as it opens, before the day trips from Chiang Mai arrive. One artist began it in 1997, and it is still not finished.',pm:'The Black House, Baan Dam. Not a temple: an artist filled dark wooden halls with horns and bones. Then the bus back to Chiang Mai.',eve:'Sleep. That was a long day.',can:'Say which one frightened you more'},
    silver:{t:'Silver. Wat Sri Suphan, and your first hour with a hammer.',am:'The Silver Temple, in the street of the silversmiths. Women cannot go inside the silver hall. The grounds and the workshops are open to everyone.',pm:'Ask at the workshops there for a beginner lesson. Hammer one small pattern into a thin sheet of metal.',eve:'Go back after dark, when the hall is lit.',can:'Hold the punch straight and hit once'},
    silver2:{t:'Silver again. Make the piece you take home.',am:'Draw your pattern first. Use something from your own notebook.',pm:'Hammer it, turn it over, and hammer it from the other side.',eve:'Your hands will ache. Eat something easy.',can:'Finish one piece the size of your palm'},
    silver3:{t:'One more morning with the hammer.',am:'Do the same pattern again. It will be better, and you will see why.',pm:'Free. Sit in the temple you liked most and talk to a monk, if there is a monk chat that day.',eve:'Walk home the long way.',can:'Spot handmade silver from machine-pressed'},
    cook:{t:'The colours you can eat.',am:'A market with somebody who cooks: turmeric, chillies, butterfly pea flower.',pm:'A half-day class in northern Thai food.',eve:'Eat what you made.',can:'Cook one yellow thing and one red thing'},
    back:{t:'Go back to one of them, with no camera.',am:'Choose the one you understood least. Stay an hour.',pm:'Finish its page.',eve:'Eat where the locals eat.',can:'Tell somebody its story'},
    slow:{t:'Nothing planned. Walk, sleep, eat.',rest:1}},
  home:['Pack clothes that cover your shoulders and knees','Draw one doorway near your home','Look up the two artists: Chalermchai Kositpipat and Thawan Duchanee'],
  keep:'These five are all in northern Thailand, so the trip stays there. To go somewhere else, start a new one with the place in it.',
  ask:'What would you change?',replies:['Make it ten days','Bring a friend'],
  jobs:[['The silver lesson','Ask a silver workshop on Wualai Road if they teach beginners','Ask how long a first lesson is, what you make, and if you keep it. Ask for the day you are there.'],['Chiang Rai','Book the bus both ways, and one night there','Morning buses fill up first. Take a day trip only if you cannot stay the night: it is about three hours each way.'],['Opening days','Check all five are open on your days','The Black House and the White Temple close earlier than the Blue one. Look them up the week before.'],['Clothes','Pack something that covers shoulders and knees','A light scarf and loose trousers work everywhere.']]
}};
const S=`@The port that disappeared|Kochi, Kerala;Thrissur, Kerala|Weaving|sea|blue|with the lost port of Muziris, north of Kochi
?Two thousand years ago ships came here from Rome for pepper. Then the port vanished. What is left is a synagogue, a palace, a mosque and a village of weavers, joined by boats.
1 The synagogue and the old market.|North Paravur: the synagogue with a long walk to its door. Tuesday and Saturday are the big market days.|Take a boat from the jetty by the market, and see the land the way traders did.|Say why Rome wanted pepper
1 The palace and the looms.|Chendamangalam: Paliam Palace and the small synagogue, a short walk apart.|Find the handloom weavers. Watch one full sari border before you ask anything.|Tell handloom cloth from mill cloth
3 The mosque and the fort.|Kodungallur: Cheraman Juma Masjid, said to be the first mosque in India.|The ruins of the fort at Kottappuram, where the river meets the sea.|Put five faiths on one small map
2 A day at the loom.|Sit down with a weaver and learn the foot pedals, with no thread at first.|Weave one hand-width of cloth.|Throw the shuttle without looking
4 Back to the pepper.|The old spice lanes of Mattancherry. Smell before you read the labels.|Cook one thing with a lot of pepper and nothing to hide behind.|Choose good pepper by weight
*Read one page about Muziris|Smell black pepper, then long pepper|Learn what warp and weft mean
!The weavers|Ring a weaving society in Chendamangalam|Ask if a visitor may sit at a loom for a day, and what it costs. Most are shut on Sundays.
@Boats with no nails|Kollam, Kerala|Coir making|sea|green|with the boat builders of Kollam
?The big rice boats of Kerala were sewn together with coconut rope. Not one nail. The people who know how still live a short drive from Kollam, and almost nobody visits them.
1 The yard.|Alumkadavu, where the old rice boats were born. Walk around one that is half built.|Sit with the people who twist the rope. Try it, and watch yours fall apart.|See how a plank is tied to a plank
2 The island with village canals.|Munroe Island at sunrise, in a small canoe, not a motor boat.|Walk the paths between the houses. See the coconut husks soaking.|Push a canoe with a pole
1 Rope day.|Coir again, from husk to yarn. Your hands will learn it before your head does.|Twist a length long enough to tie a knot with.|Make rope that holds
3 The lighthouse and the broken fort.|The fish landing at Neendakara at dawn. Stand back, it moves fast.|Thangassery: what the sea left of the Portuguese fort, then up the lighthouse.|Name three fish and how they were caught
4 Cook what the lake gives.|The morning market, with somebody who cooks.|Karimeen, the lake fish, with coconut and sour kudampuli.|Cook fish without overcooking it
*Learn one knot and tie it every day|Stretch your fingers|Watch a film of a boat being built
!The boat yard|Ring a boat yard in Alumkadavu before you go|Work stops and starts with orders. Ask which weeks they are building, and if you may watch.
@Masks that become gods|Kannur, Kerala|Mask making|stage|red|with the theyyam makers of north Kerala
?In theyyam, a man puts on a headdress and for one night his village speaks to him as a god. You meet the people who cut, paint and tie the thing that does it.
1 First, the faces.|The folklore museum at Chirakkal. Look at the masks up close, while they are only masks.|Draw one face. Learn what the red, the black and the white are for.|Tell two theyyams apart
1 The makers.|Payyannur, where families make the headgear from light wood, palm and metal.|Sit with one of them. Hold a piece and feel how little it weighs.|Say what each layer is for
2 Carve and paint.|Begin one small face, in soft wood or palm.|Paint it, the eyes last.|Finish one mask the size of your hand
2 The night it wakes up.|Sleep in. You will be up late.|Theyyam runs from about October to May, mostly at night. Out of season, see the one at Parassinikkadavu, held at dawn and dusk all year.|Watch for three hours and not check your phone
4 The village that casts metal.|Kunhimangalam, where families cast bell metal lamps and gods.|Watch wax turn into metal, if they are pouring that day.|Explain lost wax to a child
*Practise drawing one face|Learn what theyyam is, and why you never touch the performer|Pack a torch
!Dates|Find out which shrines have theyyam that week|The list changes every day in season. Ask your host. Ask before you take any photo.
@Printed with mud|Jaipur, Rajasthan|Block printing|desert|earth|with the block printers around Jaipur
?Everybody sees the pink city. An hour away, people still hide cloth under mud, dye it, and wash the pattern out of hiding. You learn to do it.
1 The museum first.|The Anokhi Museum of Hand Printing, in an old house behind Amber Fort.|Panna Meena ka Kund, the stepwell nearby. Draw its stairs as a pattern.|See a block in the cloth
1 Mud day.|Bagru. Meet a printing family and smell the vats.|Print with mud paste, throw sawdust on it, and leave it in the sun.|Line up a block by hand
2 Dye day.|Dip yours in indigo. It comes out green, then the air turns it blue.|Wash off the mud, and there is your pattern.|Know when a vat is ready
3 Paper day.|Sanganer, where they make paper from cotton rags.|Lift one sheet out of the water yourself.|Pull an even sheet
4 Blue pots with no clay.|Jaipur blue pottery is made from ground stone and glass, not clay. See it thrown, or rather pressed.|Paint one tile.|Paint a line without stopping
*Cut a pattern into a potato and print it|Wear clothes that can turn blue|Look for a repeat in every cloth you own
!The printers|Ask a family workshop in Bagru for two days together|Mud has to dry and dye has to rest. One afternoon shows you the trick, but two days teach it.
@Gods made of river mud|Kolkata, West Bengal|Clay modelling|studio|earth|with the clay people of Bengal
?Every year Kolkata builds thousands of gods out of straw and river mud, prays to them, and gives them back to the river. You learn to make one small enough to keep.
1 The street of half-made gods.|Kumartuli in the morning. Straw first, then mud, then a face.|Walk down to the river where the clay comes from.|Put the steps in order
1 Hands in it.|Ask an artist for a beginner lesson. Start with a hand, not a face. Hands are harder.|Make a face. Keep the eyes shut.|Shape an eye socket
3 The town of tiny people.|An early train to Krishnanagar. In Ghurni they make clay people so small and so real that you will laugh.|Watch someone paint a fingernail.|Make a figure as tall as your thumb
2 Paint the eyes.|Paint your piece, thin coats.|The eyes come last, in one go. Nobody talks while it happens.|Draw two eyes that look at the same thing
4 The temples made of brick and stories.|Bishnupur, a long day by train, or stay the night. Whole epics in baked clay.|The horse makers of Panchmura, who make the long-necked clay horse.|Read one wall from left to right
*Shape a hand from any clay|Look at your own ear for a whole minute|Learn when Durga Puja is, and decide if you want the crowds
!The artists|Ask in Kumartuli who has time|The two months before Durga Puja are too busy for anyone to teach. Any other time is easier.
@The smell of first rain|Lucknow, Uttar Pradesh;Kannauj, Uttar Pradesh|Perfume|field|gold|with the perfume makers of Kannauj
?There is a perfume that smells of rain on dry ground. It is made by cooking baked earth in a copper pot, in one small town. You go and find out how.
1 Learn to smell.|The old perfume shops of Chowk, in Lucknow. Smell five, buy none.|Write down each one without the word nice.|Tell rose from rose with sandalwood
1 The copper pots.|The road to Kannauj, about two and a half hours. Stay the night.|A distillery where they still use copper pots, clay seals and a wood fire.|Draw the pot and say where the smell goes
2 Your own.|Watch the morning flowers arrive. They go in within hours.|Mix one small bottle, drop by drop, with somebody correcting you.|Stop before one drop too many
3 White on white.|Back in Lucknow: chikan embroidery, thirty-odd stitches in white thread.|Learn two of them.|Sew a shadow stitch
4 Breakfast the slow way.|Nihari at sunrise in the old city.|The big maze at Bara Imambara, with a guide or you will miss the way out.|Get lost on purpose
*Smell one thing in your kitchen each morning|Stop wearing perfume for a week before|Learn what an attar is
!The distillery|Ask two or three distilleries in Kannauj if visitors may watch|Roses come around March. Rain on earth is made in the hot months. Ask what will be in the pot.
@Black metal, white silver|Hyderabad, Telangana;Bidar, Karnataka|Silversmithing|studio|purple|with the bidri makers of the Deccan
?Bidri is black as night, with silver drawn into it. The black comes from a soil that the makers collect inside the old fort at Bidar. Artisans say no other soil works.
1 The tombs nobody queues for.|The Paigah Tombs in Hyderabad: lace, but in stucco and marble.|Laad Bazaar, where bangles are made from lac over hot coals.|Spot the same star in a tomb and a bangle
1 Bidar.|About three hours by road. Walk the fort. Somewhere here is the soil.|The workshops in the old town. Watch silver wire go into metal.|Name the four steps
2 Cut a line.|Learn to cut a groove in a practice plate.|Tap silver wire into it and file it flat.|Cut one clean curve
3 The cloth with blurred edges.|Pochampally, where threads are tied and dyed before they are woven.|Tie and dye your own yarn.|See the pattern before it is cloth
4 A palace for lunch.|The Qutb Shahi tombs early.|Haleem or biryani in the old city, and a nap.|Order like somebody who lives here
*Practise cutting straight lines in card|Look up the Bidar fort|Bring reading glasses if you use them
!Bidar|Ask a bidri workshop if they teach beginners|Many speak Urdu, Kannada or Hindi. A friend on the phone helps. Ask what you will finish in a day.
@Metal that was wax|Thanjavur, Tamil Nadu|Bronze casting|studio|gold|with the bronze casters of the Chola country
?The great dancing Shivas were wax first. The method has not changed for about a thousand years, and the families are still at it, in a small town by the river Kaveri.
1 See the best ones first.|The bronze gallery in the palace at Thanjavur. Pick one and stay with it.|The Big Temple at sunset, when the stone turns gold.|See where the weight of a figure sits
1 Swamimalai.|The casters. Wax, clay, fire, metal, file.|Roll a wax cord and make one hand.|Make a wax finger that bends
2 From wax to metal.|Finish a very small wax figure.|Watch a pour, if there is one. Stand where they tell you.|Explain why the wax has to go
3 The quiet temple.|Darasuram: Airavatesvara, as fine as the Big Temple, with a tenth of the people.|Nachiyarkoil, where they cast tall brass lamps.|Find the chariot wheel
4 Wood that sings.|A veena maker in Thanjavur. One trunk of jackfruit wood.|Filter coffee, then a concert if there is one.|Hear when a string is sharp
*Shape candle wax with warm hands|Learn the name of one hand sign in dance|Pack closed shoes for the workshop
!The casters|Ask a family in Swamimalai for two days|Say you are a beginner and want to work in wax. Ask which day they pour.
@Five villages, five crafts|Bhuj, Gujarat|Natural dyeing|desert|red|with the craft villages of Kutch
?In Kutch each village is known for one thing. One paints with castor oil. One tunes copper bells by ear. One prints the same red and blue cloth its ancestors did.
1 The village of three crafts.|Nirona: rogan painting, where a thread of thick paint is drawn in the air and laid on cloth.|The bell makers, who tune copper with a hammer, and the lacquer turners.|Hear when a bell is right
1 The museum, then the vats.|The crafts museum, LLDC, in Ajrakhpur. Go before you buy anything.|The ajrakh printers next door. Ask how many times one cloth is washed.|Tell ajrakh from a copy
2 Print day.|Print a small cloth, both the resist and the colour.|Wash it, dry it, wash it again.|Print without a gap
3 The weavers.|Bhujodi, where the looms are sunk into the floor.|Sit in a pit loom and find the pedals.|Weave ten straight rows
4 White ground, no festival.|The edge of the Rann before sunrise, away from the tents.|Sleep in the afternoon like everybody else.|Sit still for half an hour
*Dye a handkerchief with onion skin|Learn what a resist is|Check if you need a permit for the Rann
!The villages|Ring ahead to Nirona and Ajrakhpur|Go on a weekday. Ask if the family you want is home, and hire one driver for all the days.
@Toys you can chew|Mysuru, Karnataka;Bengaluru, Karnataka|Toy making|studio|gold|with the toy makers of Channapatna
?A town between Bengaluru and Mysuru makes wooden toys coloured with vegetable dye and lacquer, smooth enough for a baby's mouth. You turn one yourself.
1 The town of toys.|Channapatna. Walk until you hear a lathe.|Watch a stick of colour melt onto spinning wood. It takes four seconds.|See why it needs no brush
1 Your hands on the lathe.|Learn to hold the chisel. The wood does the moving.|Turn a bead, then a better bead.|Cut a curve without a catch
2 A toy with a moving part.|Make two pieces that fit.|Colour them, polish with a leaf.|Make a spinning top that spins
3 Pictures made of wood.|The rosewood inlay workers of Mysuru: no paint, only different woods.|Devaraja Market, flowers first, then sandalwood.|Name three woods by colour
4 The painted summer house.|Srirangapatna: Daria Daulat, covered in paintings from floor to ceiling.|A slow lunch by the river.|Find the battle on the wall
*Spin a top again|Cut your nails short|Ask an older person what they played with
!The lathe|Ask a Channapatna workshop for a two-day beginner lesson|Ask if they have a small lathe for learners, and eye protection.
@A village where every house paints|Puri, Odisha;Bhubaneswar, Odisha|Pattachitra|studio|red|with the painters of Raghurajpur
?One street near Puri, and every house on it is an artist's. The walls are painted outside, and somebody is painting inside. You pull up a mat.
1 The painted street.|Raghurajpur early, before the buses. Look at the walls, then go in where you are asked.|See how the cloth is made stiff with tamarind and chalk.|Spot a border before the picture
1 The first line.|Learn to grind stone into colour.|Draw a border. Only a border. It takes all afternoon.|Draw a line with a hair-thin brush
2 The picture.|One figure, in profile, eye like a fish.|Fill it, outline it, polish the back with a stone.|Finish a painting as big as a postcard
3 The round temple with no roof.|Hirapur, outside Bhubaneswar: sixty-four women in stone, in a circle open to the sky.|Dhauli, or a nap.|Find the one playing a drum
4 Cloth umbrellas for a god.|Pipili, where they sew the bright cloth for the temple festival.|Sew one flower onto cloth.|Turn a neat edge
*Draw one leaf border every day|Sit on the floor a little each day, for your knees|Read the story of Jagannath
!The painter|Choose one family and stay with them for two days|Going house to house teaches you to shop. One house teaches you to paint.
@Down the steps|Ahmedabad, Gujarat;Patan, Gujarat|Kalamkari|desert|earth|with the stepwells of Gujarat
?Some of the finest buildings in Gujarat go down, not up. Up to seven floors into the ground, carved all the way, just to reach water. Most people drive past them.
1 The first descent.|Adalaj stepwell as it opens. Count how many degrees cooler it gets.|Dada Harir, in the city itself, often with nobody in it.|Draw a building from the top down
2 The queen's well.|Patan: Rani ki Vav, built upside down like a temple.|The patola weavers, who take months over one sari.|Say why both sides of the cloth are the same
3 The sun's own temple.|Modhera, on the way back. The tank in front is the best part.|Stop for tea wherever the trucks stop.|Follow the light across the steps
1 Paint for a goddess.|Mata ni Pachedi, a temple painted on cloth, by families in Ahmedabad.|Learn to draw with a bamboo pen and iron black.|Draw one tree with no corrections
4 The old city before breakfast.|The pols, the gated lanes of the old town, on foot with somebody who was born there.|Houses with bird feeders like tiny palaces.|Find your own way out
*Draw stairs in perspective|Learn what a vav is|Pack shoes that grip on stone
!The painters|Ask a Mata ni Pachedi family for a day|There are only a few. Ask if a beginner can come, and if you keep the cloth.
@The Delhi under Delhi|Delhi|Calligraphy|city|purple|with the forgotten cities of Delhi
?Delhi has been built and left at least seven times. The old ones are still here, behind a bus stop or inside a park, mostly free and mostly empty.
1 The park with a hundred ruins.|Mehrauli Archaeological Park. Go straight past the Qutb Minar.|Rajon ki Baoli, a stepwell for masons, and the painted tomb of Jamali Kamali.|Tell an arch from a true arch
1 Write like they did.|The letters on those walls: learn to hold a reed pen.|Write your name in Urdu, twenty times.|Write one word you are proud of
2 The fort with a curse.|Tughlaqabad at opening time. A whole city, and only monkeys live there.|Sultan Ghari, one of the oldest tombs in India, hidden near Vasant Kunj.|Trace where the gate was
3 The saint who is still visited.|Agrasen ki Baoli, early, then tea.|Nizamuddin at dusk on a Thursday, for the singing. Cover your head.|Hear when the song changes gear
4 Your own city.|Choose one ruin from a map that nobody told you about.|Sit there and write about it, in your best letters.|Tell its story in two minutes
*Learn the Urdu alphabet to the tenth letter|Buy a broad-tip pen|Read one short history of Delhi
!The teacher|Find somebody who teaches Urdu calligraphy to beginners|Ask at the Urdu bookshops near Jama Masjid, or at a university. Ask if they lend pens.
@A village where your name is a song|Shillong, Meghalaya|Bamboo craft|forest|green|with the Khasi hills
?In Kongthong a mother makes up a tune for her child, and that tune is the name. In the same hills, people grow bridges out of living roots. It takes a lifetime to finish one.
1 The forest you take nothing from.|Mawphlang sacred grove with a local guide. Not one leaf goes out.|Shillong: the big market at Iewduh, uphill all the way.|Keep your pockets empty
1 The bridges.|The steps down to Nongriat, about three and a half thousand of them. Take a local guide and start early.|The double root bridge. Stay the night, because you also have to climb back.|See which roots are old
3 Back up, slowly.|Climb before the heat.|Food, feet up, nothing else.|Walk steady, not fast
2 The singing village.|Kongthong. Stay with a family.|Ask, politely, to hear a few names across the valley.|Answer to a tune
2 Bamboo.|Split it, shave it, weave it.|Make a basket that is not round. Nobody's first one is.|Split bamboo straight
*Climb stairs, up and down, three times a week|Hum one tune until it is yours|Pack for rain
!The villages|Book the homestays by phone, and a local guide|Signal is poor, so agree on the day. Tell your guide if you have bad knees: the steps are hard.
@Houses paid for in teak and rice|Karaikudi, Tamil Nadu|Tile making|studio|gold|with the empty mansions of Chettinad
?Rich traders built thousands of mansions here, with Burmese teak and Italian marble, and then most of them left. The houses are still standing, and the tile makers still work.
1 The street of shut doors.|Kanadukathan on a bicycle. Ask the caretaker, and a few doors open.|Sit in a courtyard and follow the light.|Count the pillars, name the woods
1 A tile without a kiln.|Athangudi. Colour is poured onto glass, then sand and cement, then sun.|Pour one yourself. It comes off the glass like a mirror.|Pour a flower with clean edges
2 The kitchen.|A Chettinad cook, a grinding stone and about fifteen spices.|Make one dry dish and one gravy.|Roast spice without burning it
3 What the houses threw out.|The antique lanes of Karaikudi: enamel plates, old locks, whole doors.|Learn to weave a small palm-leaf basket.|Ask a price and wait
4 The fort on the rock.|Thirumayam, with two temples cut into the same stone.|A long lunch on a banana leaf.|Fold the leaf the polite way
*Collect ten patterns from your own street|Learn to tell star anise from fennel by smell|Bring cash
!The tile makers|Ask an Athangudi workshop if you can pour two tiles|They need about a week to dry. Ask if they will post yours home.
@Goa with its back to the beach|Goa|Tile making|city|blue|away from the beaches of Goa
?Turn round. Behind the sand there is a painted Latin quarter, an island with a free ferry, and pictures that somebody cut into rock thousands of years ago.
1 The coloured quarter.|Fontainhas, in Panjim, before nine. Look at the tiles that carry the street names.|Meet a tile painter and draw your first blue line.|Shade with one colour
1 Paint it.|Transfer a drawing to a tile with charcoal dust.|Paint it in blue, light to dark.|Paint a small scene
2 The island.|The ferry to Divar. No bridge, no hurry.|Cycle to the hill with the church, and count the houses with the lights off.|Say hello in Konkani
3 The oldest drawing in Goa.|Usgalimal, by the river: bulls, people and a maze cut into flat rock.|The Buddhist caves at Rivona, with a torch.|Trace the maze with a finger in the air
4 A house with a ballroom.|Chandor: the long Braganza house, with a family still in it.|Lunch in Margao, at a table with a cloth.|Hear the story of one chair
*Draw in one colour for a week|Learn three words of Konkani|Bring a torch
!The tile painter|Ask a studio in Panjim for two half-days|The tile has to be fired in between, so leave three days.
@Bombay before the bridge|Mumbai, Maharashtra|Warli|sea|red|with the villages inside Mumbai
?Mumbai was seven islands of fishermen. The villages are still there, with traffic around them. So are caves that monks lived in when Rome had emperors.
1 The water tank and the wooden houses.|Banganga, a stepped tank by the sea, with the sound turned down.|Khotachiwadi, a lane of old wooden homes that refuses to leave.|Find the cross and the swing
2 The boats at five.|Sassoon Dock before sunrise. Wear shoes you do not love.|The Bhau Daji Lad museum: the city as tiny clay people.|Name the boats by their paint
3 The monks' caves.|Kanheri, inside the national park. Over a hundred rooms cut into a hill.|Find a stone bed and lie on it.|Follow a water channel
1 Paint with rice.|The early train towards Dahanu, where Warli painting comes from. Stay the night.|White rice paste, brown wall, a chewed bamboo stick.|Draw people who dance
1 The spiral.|Paint the big circle dance, from the middle out.|Give your family a place in it.|Make a picture that tells one day
*Draw a stick figure that looks happy|Learn who the Warli are, not only the style|Pack a light scarf for the docks
!The painter|Ask a Warli artist near Dahanu if you may stay and learn|Pay them directly, and ask what the symbols mean before you use one.
@Gods you can carry home|Udaipur, Rajasthan|Clay modelling|studio|purple|with the temple painters north of Udaipur
?One village makes gods as flat clay tiles, and families walk for days to carry one home. The next town paints a god on cloth, a different one for each season.
1 The clay village.|Molela. They build the picture on a flat slab, with pinches and coils.|Make a small tile: one horse.|Keep a slab from cracking
1 The painted cloth.|Nathdwara, where pichwai painters work in the lanes around the temple.|Learn to paint a lotus, the same one, ten times.|Paint a petal in two strokes
2 Your god, or your dog.|Design your own tile. Nobody minds what.|Build it, then paint the lotus border on paper.|Press a coil so that it stays
3 The wall on the hill.|Kumbhalgarh, a fort with a wall that goes on for miles.|Walk a piece of it, then tea.|Judge a distance by eye
4 Udaipur without a boat.|Bagore ki Haveli by the lake, a house with about a hundred rooms.|A miniature painter: brushes with a few hairs.|Draw a line that gets thinner
*Press leaves into clay or dough|Learn which god is blue and why|Bring an old shirt
!The clay|Ask a family in Molela how long a tile takes to dry|You may have to post it home unbaked, or choose one of theirs.
@The city behind the ghats|Varanasi, Uttar Pradesh|Weaving|city|gold|with the makers of Varanasi
?Everybody looks at the river. Turn your back to it for a few days, and there is a whole city of looms, toy makers and wrestlers who were up before the boats.
1 Follow the sound.|The weavers' lanes. Clack, clack, pause. Ask before you step in.|Learn what the punched cards do.|Tell real zari from plastic
1 The loom.|Sit beside a weaver for a morning. Pass the small shuttles.|Weave one flower. It will take longer than lunch.|Weave one flower
2 Wooden toys.|The toy turners, who colour wood with lac on a lathe.|Paint a small bird.|Paint two eyes the same
3 Mud, oil and manners.|A wrestling yard at six. Take your shoes off, and ask where to sit.|Across the river, the old fort at Ramnagar and its dusty museum.|Know when not to talk
4 The place he first spoke.|Sarnath early. Walk around the great stupa.|Back for one evening on the river after all.|Sit through an hour
*Learn to thread a needle fast|Get up at five for three days|Pack clothes that cover shoulders and knees
!The loom|Ask a weavers' group for one weaver who likes questions|Pay for their time. An hour with you is an hour of cloth they did not make.
@The last streets of makers|Bangkok, Thailand|Pottery|city|gold|with the last craft streets of Bangkok
?Bangkok once had a street for everything. A few are still going: one alley beats steel into bowls for monks, one workshop pours bronze, one island throws pots.
1 The alley of bowls.|Ban Bat. Follow the hammering. Each bowl starts as eight strips of steel.|Climb the Golden Mount next door, and look down at the roofs.|Count the joins in a bowl
1 The island.|Ko Kret, by boat, on a weekday. A Mon village of potters, and no cars.|Ask to sit at a wheel.|Centre a lump of clay
3 Bronze.|Ban Bu, by the Bangkok Noi canal, where one workshop still makes stone-polished bronze bowls.|The quiet temples on that side of the river.|Hear good bronze
2 Silk by the canal.|Ban Krua, where weavers once supplied Jim Thompson.|The canal boat, standing up like everybody else.|Tell handmade silk by its faults
2 Carve your pot.|Back to Ko Kret: cut a pattern in the clay, the Mon way.|Eat flowers fried in batter, which is what you eat there.|Cut a clean pattern
*Hold a hammer and tap in one rhythm|Learn to say thank you in Thai|Bring small change
!The workshops|Check which are working that week|They are family homes, and some days nobody is beating metal. Weekday mornings are best.
@Villages that make one thing|Hanoi, Vietnam|Printmaking|field|red|with the craft villages around Hanoi
?Around Hanoi there is a village for hats, one for incense, one for silk, one for pots and one that prints pictures for the new year. Each has done only that for centuries.
1 The picture village.|Dong Ho, where they print on paper brushed with ground shell.|Print one, a colour at a time, and see it line up, or not.|Line up four colours
1 Cut a block.|Learn to cut a simple block, backwards.|Print it on your own paper.|Cut a line that prints clean
2 Red and round.|Quang Phu Cau, the incense village. Red sticks drying like flowers.|Chuong, the hat village. Sew one ring of a hat.|Sew an invisible stitch
3 Pots.|Bat Trang, on the river. Everyone goes. Walk past the market to the old kilns.|Paint a cup.|Paint a fish in four strokes
4 Silk.|Van Phuc. Listen for the looms and skip the shops that are silent.|Egg coffee, back in the old quarter.|Hear which shops really weave
*Cut a shape in a rubber and print it|Learn the word for thank you, and its tone|Carry cash for small things
!The villages|Hire one driver for all of them|They lie in different directions. Ask which day the incense is dried outside: it needs sun.
@Cloth that protects you|Ubud, Bali;Ubud, Indonesia|Mask making|forest|green|with the villages of east Bali
?In one walled village they weave a cloth said to keep you from harm, and it can take years to make. In the next, somebody carves a face that will dance. Bali, without the swings.
1 The walled village.|Tenganan. The threads are tied and dyed before they are woven, in both directions.|Ask to see one that is not for sale.|Say why both threads are dyed
1 The faces.|Mas, the village of mask carvers. Soft white wood, held between the feet.|Rough out a nose.|Carve towards safety, not your thumb
2 The flat heroes.|Kamasan, where they paint the old stories in the old way, one family for each story.|Draw one figure and its crown.|Draw a hero from the side
2 Finish the face.|Sand, paint, sand again.|See a masked dance at a temple or a village hall. Ask whose ceremony it is.|Make a face that looks back
4 The green valley.|Sidemen: weavers in the houses, rice at the door.|Walk until it rains.|Hear a loom from the road
*Draw the same nose every day|Buy a sarong, you will need it|Learn how to step around an offering
!The carver|Ask a carver in Mas for two days|Ask if the tools are sharp and if they have a small one for beginners.
@Heroes cut from leather|Yogyakarta, Indonesia|Puppetry|stage|purple|with the shadow makers of Java
?All night long a man sits behind a white cloth and is forty people. His heroes are cut from buffalo skin, in one village in the hills south of Yogyakarta.
1 The village of shadows.|Pucung, in Wukirsari. They cut lace into leather with a hammer and a small chisel.|Cut a practice strip.|Cut ten dots in a row
1 The wax village.|Giriloyo, next door: batik drawn by hand with hot wax.|Draw with the little copper pot. It will blot.|Hold a hot pen still
2 Your hero.|Cut a small puppet, one you chose.|Paint it, gold last, and give it arms that move.|Joint an arm
2 See it live.|Rest. It starts late and it ends late.|A wayang show. Sit on the puppet master's side, where the colours are.|Know the good ones from the noses
4 Silver lanes.|Kotagede on a bicycle: silver, old walls, a royal graveyard.|Chocolate, or a nap, or both.|Spot filigree done by hand
*Make shadow animals on a wall|Read the short version of the Mahabharata|Learn to sit cross-legged for an hour
!The show|Ask when the next wayang is|They follow the calendar and not the tourists. Your host will know.
@Paper, silk and a slow river|Luang Prabang, Laos|Weaving|mountain|gold|with the river villages of Luang Prabang
?Most people come for the monks at dawn, and leave. Across the bridge are villages where flowers go into paper, and where a wall hanging takes a season.
1 Paper.|Ban Xang Khong, a walk or a short ride out of town. Mulberry bark, water, a frame.|Lay flowers into a wet sheet.|Lift a sheet without tearing it
1 The loom.|A weaving lesson by the Mekong. Choose your own natural dyes.|Weave a hand-width with a pattern your teacher sets.|Read a pattern from the sticks
3 Pots across the water.|The boat to Ban Chan, a village of potters.|Dig, throw, and carry nothing back that can break.|Dig good clay
2 Finish the cloth.|Back at the loom. Faster today.|The small museum of hill peoples in town, to see what you were copying.|Say what a symbol means
4 Alms, from far away.|The dawn walk of the monks, from across the street, with no flash and no food to give.|Cook river weed with sesame. It is better than it sounds.|Be quiet before sunrise
*Press ten flowers|Learn to say sabaidee|Read how to behave at the alms walk
!The loom|Book the weaving lesson before you come|The good classes are small. Ask for two days if you want to finish something.
@Three old kingdoms, three trades|Kathmandu, Nepal;Patan, Nepal|Wood carving|mountain|earth|with the old trades of the Kathmandu valley
?The valley was three small kingdoms that tried to out-build each other. Each kept its trade: metal in Patan, clay in Bhaktapur, and wood in a village most visitors never hear of.
1 The wood village.|Bungamati, south of Patan. Every second door is a carver.|Learn to hold the chisel, and cut a straight line across the grain.|Read the grain
1 The metal lanes.|Patan, around the small courtyards. Wax gods, then copper gods.|The museum in the palace, one of the best in Asia.|Tell cast from hammered
2 Carve it.|A lotus, in soft wood.|Sand it until it stops catching your sleeve.|Cut a petal that curves
3 The potters' square.|Bhaktapur early: pots drying in rows across the square.|Thimi, between the two cities, for pots and painted festival masks.|Turn a wheel with a stick
4 The hill town.|Kirtipur, which everyone can see and nobody visits.|Newar food: flattened rice, buffalo or beans, and something very sour.|Eat with your right hand
*Carve a bar of soap|Learn the names of the three cities|Pack a mask for the dust
!The carver|Ask in Bungamati for somebody who teaches|Wear closed shoes. Ask for a beginner's wood: it should be soft and dry.
@Masks, moonstones and cinnamon|Galle, Sri Lanka|Mask making|sea|gold|with the small trades of the Galle coast
?Inside an hour of Galle somebody peels cinnamon in one long roll, somebody digs for a stone that glows, and somebody carves the demon who cures your fever.
1 The demons.|Ambalangoda: the mask museum and the workshop behind it.|Learn which demon is for which illness. Then start one.|Name three demons
2 The stone that glows.|Meetiyagoda, where they dig moonstone by hand from a narrow shaft. Look, do not go down.|Watch one being polished. Buying is not required.|Find the glow
1 Carve and paint.|The second day on your mask. Yellow, red, black.|Give it its eyes.|Paint a mouth with teeth
3 One long roll.|A cinnamon garden near Koggala. Peel a stick, badly, then less badly.|Taste it beside the kind you have at home.|Tell true cinnamon
4 Pillow lace.|Beeralu lace, made with pins and wooden bobbins, a skill the Portuguese left.|Walk the walls of Galle Fort at sunset.|Cross and twist
*Smell your cinnamon jar|Draw a face with big eyes|Pack a swimming costume
!The mask maker|Ask in Ambalangoda for two days at the bench|One day for wood and one for paint. Paint has to dry in between.
@The quiet Kyoto|Kyoto, Japan|Kintsugi|forest|green|away from the crowds of Kyoto
?There is a temple with twelve hundred small stone people, and every one is laughing, asleep or holding a cup. Ordinary people carved them. Almost nobody goes that far up the road.
1 Twelve hundred faces.|Otagi Nenbutsu-ji, at the top of Arashiyama. Find the one with the camera.|Walk down through the moss at Gio-ji.|Find your own face
1 Gold in the cracks.|A kintsugi lesson: break nothing, mend what is broken.|Fill, wait, sand.|Fit two edges so a nail cannot feel it
2 The potter's own house.|Kawai Kanjiro's house, with his kiln still in the garden. Shut on Mondays, and for a while in summer and winter.|Finish your bowl: the gold goes on last.|Lay gold in one breath
3 The village with a temple in it.|Ohara by bus: gardens, pickles and hills.|A foot bath and no phone.|Look at one garden for ten minutes
4 Grass roofs.|Miyama, a village of thatched houses, a long way north. Go for the whole day.|Talk to whoever is fixing a roof.|See why the roof is so steep
*Keep the next cup you break|Practise doing one thing slowly|Learn to bow a little
!The mending|Ask the studio what kind of glue they use|Real lacquer takes weeks and can give a rash. Most day classes use a safer one. Ask if it is fit for food.
@Edo still works here|Tokyo, Japan|Glassblowing|city|blue|with the old workshops of Tokyo
?Under the towers, Tokyo is a city of small workshops. In one of them people cut patterns into coloured glass by eye, the way they did when the city was called Edo.
1 Cut glass.|Sumida, where most of the city's cut glass is made. Watch first.|Cut your own: a star, on a glass you will use.|Hold a glass to the wheel
2 Things made by nobody famous.|The Folk Crafts Museum in Komaba. No big names, only good bowls. Check its dates, it shuts between shows.|Draw three things you would use every day.|Say why a plain thing is good
1 The street of kitchens.|Kappabashi: knives, lacquer and plastic food.|Make a plastic prawn. It goes into warm water and it looks real.|Fool a friend
3 The part that did not burn.|Yanaka on foot: temples, cats, a brush shop.|The sento, the public bath. Wash first, then get in.|Bathe like a local
4 Little Edo.|Kawagoe by train: black clay storehouses and a wooden bell tower.|Sweet potato, in every form.|Spot a fireproof wall
*Draw a star with a ruler, then without|Learn to say sumimasen|Empty half your suitcase
!The glass|Book the cutting lesson|Places are few. Ask if somebody speaks a little English and how long it takes.
@Gold as thin as breath|Kanazawa, Japan|Lacquer work|studio|gold|with the gold beaters of Kanazawa
?Nearly all of Japan's gold leaf is beaten in this one city. A coin of gold becomes a sheet you could cover a floor with, so thin that it moves when you breathe.
1 Do not breathe.|The gold leaf museum: how a lump becomes a sheet.|Lay gold on a small box. Hold your breath.|Move a sheet without touching it
2 The teahouse lanes.|Higashi Chaya at eight, before the shops open.|A lacquer studio. Layer, wait, layer.|Feel a good edge
3 Silence, on purpose.|The D.T. Suzuki Museum: a room, a pool and nothing to read.|The samurai lanes of Nagamachi, with straw on the walls in winter.|Do nothing for twenty minutes
1 Gold and black.|Draw with lacquer, then drop gold dust on it.|Blow away what does not stick.|Draw with dust
4 The market.|Omicho, crab in winter.|Learn to make one good sushi.|Press rice without squashing it
*Sit still for ten minutes a day|Practise tracing thin lines|Bring something plain to cover in gold
!The gold|Ask what you may bring to gild|Some studios let you bring a phone case or a box. Ask about skin trouble with real lacquer.
@The hill that named a clay|Jingdezhen, China|Pottery|mountain|blue|with the porcelain city of Jingdezhen
?The white clay in every fine cup is called kaolin, after Gaoling, a small hill village near here. This one city made the emperor's cups, and it still makes cups all night.
1 The broken ones.|The imperial kiln site. Anything less than perfect was smashed and buried here.|The dawn or weekend markets, where shards and students' work lie side by side.|Date a shard by its blue
1 The wheel, in porcelain.|It feels like cream cheese. Centre it.|Throw a cup, then trim it until light comes through.|Trim thin and stop in time
2 The hill.|Gaoling: the old mines in the woods and the path the clay was carried down.|Yaoli, the old kiln town, by the stream.|Pick up the clay that began it
2 Blue and white.|Paint with cobalt. It looks grey now and blue later.|Leave it for the kiln.|Paint a line in one go
4 The valley of potters.|Sanbao, where walls are built from broken pots.|Tea with somebody who threw the cup.|Hold a cup the right way
*Learn to centre clay before you come|Draw one plum branch each day|Get a phone app that reads Chinese
!The studio|Ask how long firing takes, and who will post it|You will leave before it comes out of the kiln.
@Paper you can sleep on|Jeonju, South Korea|Papermaking|studio|earth|with the paper makers of Jeonju
?Korean paper is so strong that people made floors, doors and even armour from it. Jeonju has made it for centuries, and lets you put your arms in the water.
1 Bark and water.|The hanji museum: paper shoes, paper furniture.|Make a sheet. Rock the frame both ways, which is the Korean trick.|Rock a frame evenly
1 Paper with a use.|Build a small box or a lamp from your paper.|Glue, smooth, wait.|Fold a corner that holds
3 The street of roofs.|The hanok village at seven, before the costumes.|The king's portrait at Gyeonggijeon, and the bamboo behind it.|Name the parts of a roof
2 Ink on it.|Calligraphy on your own sheet.|See how the ink sits differently from shop paper.|Write one word well
4 The bowl.|Bibimbap, where they argue about it.|A kettle of makgeolli, and the dishes that keep arriving.|Mix with chopsticks, not a spoon
*Save good paper for a month|Learn to read Hangul, it takes a weekend|Practise one brush stroke
!The paper|Book the longer paper class, not the ten-minute one|Ask for the one where you beat the bark as well.
@A city built on water|Istanbul, Turkey|Ebru marbling|sea|blue|with the hidden water of Istanbul
?Istanbul drank from secret lakes under its own streets. They are still there, with columns and fish. Then you learn the art that floats: painting on water.
1 Under the street.|The Basilica Cistern at opening time. Find the two heads, one upside down.|The Theodosius cistern nearby, smaller, and often nearly empty.|Hear how big a room is in the dark
1 Paint on water.|Ebru: thick water, ox gall, a horsehair brush. Drop the colour and it floats.|Lay paper on it, and lift.|Make a tulip from three drops
3 The water bridge.|The aqueduct of Valens, with traffic running through it.|The neighbourhood behind it, Zeyrek: wooden houses, and the best view of the old city.|Follow the water uphill
2 Steam.|An old hammam, built by the same architect as the great mosques. Let them scrub.|A second ebru session, slower.|Comb a pattern on purpose
4 The other shore.|The ferry to Uskudar with tea in a small glass.|Walk to Kuzguncuk, where a church, a mosque and a synagogue share a street.|Order tea without words
*Float a drop of oil on water and look|Learn to say tesekkurler|Bring an apron
!The marbling|Book two sessions with one teacher|The first one is luck and the second one is you. Ask for somebody who makes their own colours.
@Follow the hammer|Fez, Morocco|Tile making|city|gold|with the makers of old Fez
?Nine thousand lanes, no cars, and a map that does not help. So follow your ears: copper first, then the chisels of the men who cut stars out of tile.
1 The square that rings.|Place Seffarine. Sit under the tree while they beat copper pots around you.|The tanneries from a roof, with mint under your nose.|Find the square again alone
1 Cut a star.|Ain Nokbi, the potters' quarter outside the walls. Tiles are cut by hand, with a heavy hammer, one chip at a time.|Cut ten. Keep the three good ones.|Chip a straight edge
2 Lay it face down.|Zellij is laid upside down, so nobody sees it until the end.|Fit your pieces into a small panel.|Solve a star backwards
3 The cave houses.|Bhalil, near Sefrou, where families live in rooms cut into the hill. Ask, and somebody will make tea.|Sefrou, and its small button makers.|Sew a silk button
4 The school with the clock.|Bou Inania, and the strange old water clock across the lane.|Bread from the oven your street shares.|Carry bread on a board
*Draw an eight-point star with a compass|Learn to say no thank you, warmly|Pack shoes for cobbles
!The tile cutters|Ask a workshop in Ain Nokbi for two mornings|Chips fly. Ask for glasses, or bring some.
@Tents, glass and mud|Cairo, Egypt|Pottery|desert|gold|with the makers of Cairo and Fayoum
?Behind the pyramids there is a village where a Swiss potter opened a school for children, and they all became potters, and behind the old gate of Cairo there is a street that still sews tents.
1 The tent street.|Khayamiya, behind Bab Zuweila, a street with a roof. Men sew flowers, fast, without a drawing.|Sew one petal, slowly.|Turn an edge with the needle
1 The village by the lake.|The road to Tunis village, in Fayoum, two to three hours. Stay two nights.|Choose a potter. Sit at the wheel.|Centre clay
2 Paint it like they do.|Fish, palm trees, donkeys, in quick lines.|The lake at sunset.|Paint without lifting the brush
3 The children who wove gardens.|The Wissa Wassef centre in Harrania, near Giza: tapestries made with no drawing at all.|Then the pyramids, late, from the back.|Plan a picture from the bottom up
4 Glass from old bottles.|A glass blower in the City of the Dead, if he is working.|Koshary, standing up.|See glass go from orange to green
*Sew one button on well|Learn to say shukran|Ask your hotel for a driver they know
!Fayoum|Book a room in Tunis village|Ask which potter teaches, and if they fire while you are there. The festival in autumn fills every bed.
@The paper road|Samarkand, Uzbekistan;Bukhara, Uzbekistan|Papermaking|desert|blue|along the Silk Road in Uzbekistan
?Everyone knows the silk. But paper came down this road too, and Samarkand made some of the best in the world. One water mill by a stream makes it again.
1 The mill.|Konigil, outside Samarkand. Mulberry bark, boiled, pounded by a water wheel.|Make a sheet, and polish it with a stone.|Polish paper until it shines
2 The three schools.|The Registan as the sun comes up, before the brides.|Shah-i-Zinda, the blue lane of tombs, on foot and slowly.|Find a mistake in the pattern
1 The market of needles.|Urgut, in the hills, for old embroidery. Go early on a market day.|Learn one suzani stitch from somebody who sells them.|Sew a round flower
2 The potter on the road.|The train or road to Bukhara, with a stop at Gijduvan. One family has thrown brown and green plates for generations.|Paint a plate.|Draw with a comb
4 Bukhara at night.|The covered markets: knives, and scissors shaped like birds.|Tea by the old pool.|Choose scissors by the sound
*Polish a sheet of paper with a spoon|Practise a chain stitch|Learn to tear bread, never cut it
!The market days|Ask which days Urgut market runs|It is big on some days and empty on others. Ask your host the week before.
@Wine buried in the ground|Tbilisi, Georgia|Wine making|field|red|with the clay-pot winemakers of Georgia
?Georgians put grapes, skins and all, into a clay pot as big as a person, bury it up to the neck, and wait for spring. They have been doing it for about eight thousand years.
1 Courtyards.|Old Tbilisi, through the gates that are open. Wooden stairs, washing, cats.|The sulphur baths in Abanotubani. Your skin will squeak.|Find three carved doors
1 The pot maker.|The road to Kakheti. In Vardisubani a family builds the giant pots, by hand, a little each day.|Put your head inside one and hum.|Say why it has no flat bottom
2 The cellar.|A family winery. Open the ground, and taste amber wine.|Harvest in autumn, pruning in winter, and always cleaning.|Tell amber from white
3 The table.|Learn to fold khinkali, with as many pleats as you can.|A supra, a long dinner with a toastmaster. Pace yourself. Water is allowed.|Give a toast of your own
4 The town on the wall.|Sighnaghi, and the view to the mountains.|Back to the city by evening.|Order without a menu
*Practise a toast in your own language|Learn to pleat dough|Decide who does not drink, and drive
!The family|Ask two or three small wineries to host you|Say when you are coming, and if you want to work or only taste. Harvest is usually in September and October.
@The side that still makes things|Florence, Italy|Paper marbling|studio|gold|across the river in Florence
?Cross the bridge and keep going. On the other side of the Arno people still weave silk on old looms, cut pictures out of stone and float colour on trays.
1 Ten people, half an hour.|The Brancacci Chapel, by booking only. Adam and Eve, walking out.|The workshops around Santo Spirito. Look through the open doors.|Say what changed in painting here
1 Float it.|Marbled paper: comb the colours on water, and lay the sheet down.|Cover a small notebook with it.|Pull a feather pattern
3 Pictures without paint.|The museum of the Opificio, where every picture is cut from coloured stone.|Cut a practice shape with a wire bow, if a workshop has time.|Find a cloud in a stone
2 The silk mill.|The Antico Setificio, by appointment, with looms from the 1700s.|The garden at Bardini, for the view people queue for elsewhere.|Hear a good loom
4 The clay under the dome.|Impruneta, where the clay for the red roofs comes from.|A plate of something slow.|Knock on a pot and listen
*Learn to fold a neat corner|Look at stones on your walk|Book the chapel early
!The chapel and the mill|Book both before you buy the flight|Each takes only a few people. The chapel is shut on Tuesdays.
@Learn Venice standing up|Venice, Italy|Rowing|sea|blue|on the water in Venice
?Venetians row standing up, facing forward, with one oar. Once you can do it, even badly, the city stops being a picture and turns into a place.
1 Stand up.|A rowing lesson, the Venetian way, in a quiet canal.|Walk home sore. Look at every boat differently.|Keep your feet apart
1 The thing that holds the oar.|The workshop of an oar maker near the Salute. Each rowlock is carved from walnut to fit one person.|The gondola yard at San Trovaso, from across the canal.|Name the places the oar can sit
2 Turn.|The second lesson: how to stop, and how to turn.|Cicheti at the bar, standing, naturally.|Turn without hitting a wall
3 The island that was first.|Torcello, before Venice was Venice. One church, one path and a gold wall.|Burano on the way back, for the lace and not the houses.|Tell needle lace from machine lace
4 The island with cypress trees.|San Francesco del Deserto, where a monk may show you round. Ring first.|Sit on the landing and wait for the boat.|Wait well
*Stand on one leg while you brush your teeth|Learn to swim if you cannot|Pack soft shoes
!The boat|Tell the teacher if you cannot swim|Ask for a life jacket and two lessons on different days.
@The city under the city|Naples, Italy|Clay modelling|city|purple|under and over Naples
?Naples was dug out of itself: the yellow stone for the houses came from below. So there is a second city down there, with skulls that people used to adopt and look after.
1 The adopted dead.|The Fontanelle cemetery, open again since 2026. Book a slot. Shut on Wednesdays.|Walk the Sanita district, and eat where the plates are paper.|Tell why they polished the skulls
1 The street of tiny people.|San Gregorio Armeno, where they make crib figures all year: shepherds, pizza men, footballers.|Start a head, the size of a walnut.|Model a nose that looks Neapolitan
3 Down the steps.|The catacombs of San Gennaro, shown by people from the quarter.|The old water tunnels. Take a jacket.|See which stone the city is made of
2 Dress him.|Paint the face, wire the body, sew the coat.|Put him in a scene with something from your own kitchen.|Finish one small person
4 Faces in a shell.|Torre del Greco, where they carve cameos out of sea shells.|Pizza, folded in four, standing up.|Find the white layer
*Model a face in bread dough|Learn two hand gestures, politely|Pack a light jacket for underground
!Booking|Book the cemetery and the catacombs|Both take small groups at fixed times. Keep the other days loose.
@A city that wears tiles|Lisbon, Portugal|Tile making|city|blue|with the tile painters of Lisbon
?Lisbon puts its paintings on the outside. Whole houses wear them, and so do benches, stations and one monastery that tells animal stories.
1 Read the walls.|Alfama early. Photograph ten patterns and find where each repeats.|Sao Vicente de Fora: fables told in blue tiles, upstairs.|Find the one tile that is upside down
1 Paint one.|Dust a drawing through pinholes onto raw glaze.|Paint in blue. You cannot rub it out.|Paint without going back
3 The palace at the edge of town.|The Fronteira Palace and its garden of tiled battles and monkeys.|The metro as a gallery: get off where the walls are good.|Name your best station
2 Four that match.|Paint four tiles that make one pattern.|The old tile factories and their shops. Ask about seconds.|Match a corner
4 The far side.|The ferry to Cacilhas and grilled fish.|Fado in a small room, and nobody talks.|Listen in a language you do not know
*Collect patterns from floors|Practise a thin brush line|Learn to say obrigado or obrigada
!The tiles|Leave three days between painting and flying|They have to be fired. The national tile museum has been shut for works since November 2025, so check before you count on it.
@The street of guitar makers|Granada, Spain|Guitar making|studio|red|with the makers of Granada
?Everyone walks up this street to the Alhambra. Look left. Behind small windows, people are bending wood into guitars, one at a time, a few each year.
1 Look left.|The Cuesta de Gomerez. Stop at every guitar window. Ask if you may watch.|See a side being bent over heat.|Tell cedar from spruce by smell
1 Sand, listen, sand.|A day at a maker's bench, doing the dull parts.|Tap a top and hear it change.|Hear a note in plain wood
3 The caves.|Sacromonte: houses cut into the hill, and the museum inside them.|Flamenco in a cave. Sit near the feet.|Find the beat with your hands
2 Tiny wood.|Taracea: thousands of chips of wood and bone, glued into stars.|Make a small panel.|Cut a star that closes
4 The green and blue bowls.|The Fajalauza pottery in the Albaicin, with a bird on everything.|The Alhambra at night, if you booked.|Draw the bird
*Tap things in your house and listen|Learn to clap in twelve|Book the Alhambra weeks ahead
!The bench|Write to three makers, in Spanish|Most work alone. Offer to pay for the day, and accept a no.
@Paris with a roof on|Paris, France|Bookbinding|city|purple|in the covered streets of Paris
?Two hundred years ago Paris put glass roofs over its lanes, so that people could stroll in the rain. A few are left, full of old books, canes and stamps.
1 Walk in the dry.|Passage des Panoramas, then Jouffroy, then Verdeau, one after another, like a tunnel.|Galerie Vivienne, for the floor.|Cross half of Paris without an umbrella
1 Sew a book.|A bookbinding class: fold, pierce, sew.|Put a cover on it, and a ribbon.|Sew a spine that opens flat
3 The river they buried.|The Bievre ran through the left bank until it was covered. Follow the marks in the pavement.|The Gobelins, where they still weave tapestries.|Find a street that bends for no reason
2 Fill it.|Draw three shop windows into your own book.|Passage du Grand-Cerf, and lunch at a counter.|Draw glass
4 The train line with no trains.|A stretch of the Petite Ceinture that is open to walkers: weeds, tunnels, lizards.|Bread, cheese, a wall to sit on.|Name a plant that moved in by itself
*Keep good paper scraps|Learn to sew a straight line|Say bonjour before anything else
!The class|Book a class of at least half a day|Ask if they speak some English and if you finish a book on the day.
@Red from an insect|Oaxaca, Mexico|Natural dyeing|desert|red|with the villages around Oaxaca
?The red in old cardinals' robes came from here: a tiny insect that lives on cactus. Crush one and your palm turns crimson. Add lime juice and it changes again.
1 The red.|Teotitlan del Valle. A weaving family will crush the insect in your hand.|Dye three skeins: one plain, one with lime, one with ash.|Get three reds from one insect
1 The loom.|Stand at it, both feet working.|Weave a small square with your own red.|Keep an edge straight
2 Black clay.|San Bartolo Coyotepec: pots rubbed with a stone before firing, until they shine.|Rub one. Keep rubbing.|Shine clay with no glaze
3 Animals that do not exist.|San Martin Tilcajete, carved copal wood with a thousand dots.|Paint dots. It is calming for an hour.|Keep dots the same size
4 Water that turned to stone.|Hierve el Agua early, if it is open. It looks like a frozen waterfall. Two villages disagree about it, so ask the day before.|Mezcal, sipped, or hot chocolate beaten by hand.|Beat chocolate until it foams
*Try onion skin and red cabbage as dye|Learn ten words of Spanish for colours|Save a white T-shirt
!The weavers|Choose a family that uses real dyes|Ask to see the insect and the plants, and ask for two days.
@Thread, salt and a bridge of grass|Cusco, Peru|Weaving|mountain|earth|in the villages above Cusco
?Everyone rushes to one ruin. Around it, women still keep whole histories in cloth, families still own salt pools older than the Incas, and a bridge is still made of grass.
1 Go slowly.|Nothing uphill. You are at 3,400 metres. Tea, soup, a flat walk.|San Blas, the quarter of makers, as far as your breath allows.|Breathe before you climb
1 The thread.|Chinchero: wash wool with a root, spin it while walking, dye it with the same insect as Oaxaca.|Learn to drop a spindle and catch it.|Spin thread that holds
2 The belt.|A loom tied to your own waist. Lean back, and it works.|Weave a bracelet with one pattern.|Read one sign in the cloth
3 The salt.|Maras: thousands of white pools on a hillside, each with an owner.|Moray, the round terraces, nearby.|Taste where the spring is
4 The gold church.|Andahuaylillas: plain outside, and inside it is painted to the last inch.|The grass bridge, Q'eswachaka, is rebuilt every June. It is a very long day, so only go if you slept well.|Say who rebuilds it
*Ask a doctor about altitude before you book|Learn to braid four strands|Walk with a bag for a month
!Altitude|Ask a doctor about 3,400 metres|Plan two quiet days first. Tell the teacher if your head hurts, and go lower if it gets worse.
@Read the doors|Zanzibar, Tanzania|Wood carving|sea|green|with the carvers and boat builders of Zanzibar
?In Stone Town the door came first, then the house. Lotus, fish, chains, brass spikes: each one says who lived there, and where the money came from.
1 Read them.|Walk with somebody who can read doors. Indian ones are arched, Arab ones are square.|Draw three, and guess the owner.|Read a door
1 Cut one.|A carving workshop. Learn the chain pattern, which means safety.|Cut it into a small board.|Cut a chain with even links
2 Boats, by eye.|Nungwi, in the north, where they build dhows on the beach with no plans.|Ask the builder how he knows.|See a curve that is right
3 The sea farmers.|The east coast at low tide, where women grow seaweed on strings.|Make soap from it with them.|Tie a seaweed line
4 The spices, without the show.|A farm inland. Nutmeg, cloves, vanilla on the vine.|The night market, one thing at a time.|Know a clove on the tree
*Look at the front doors on your street|Carve a soap bar|Learn to say asante
!The carver|Ask for two mornings at one workshop|Afternoons are hot and slow. Dress to cover shoulders and knees in town.
@The last kiln, the last village|Singapore|Pottery|forest|earth|with the old Singapore that is left
?People say Singapore has no past left. It has one kiln shaped like a dragon, one village with tin roofs in the middle of the city, and one island where nobody hurried.
1 The dragon.|Thow Kwang: a brick kiln that climbs a hill, fired with wood only a few times a year.|Make a cup by hand.|Say how the heat climbs
1 The island.|The small boat to Pulau Ubin. It leaves when it is full.|Cycle to Chek Jawa at low tide.|Find a crab that waves
2 The village.|Kampong Lorong Buangkok. People live here, so walk quietly and do not photograph homes.|Draw the roofs from memory afterwards.|Be a good guest
3 Tiles and shoes.|Joo Chiat: Peranakan houses, tile by tile.|Sew a few beads, the way brides did for slippers.|Spot a house with two stories to tell
4 The strangest park in Asia.|Haw Par Villa, with its ten courts of hell, and then lunch.|A hawker centre, one dish from each old cook.|Queue for the right stall
*Learn which hawker dish is from where|Pack for heat and rain|Ask when the next firing is
!The kiln|Ask Thow Kwang for class dates|They run on some weekends. Your cup is fired weeks later, so ask if they post it.
@Letters with flowers|Buenos Aires, Argentina|Calligraphy|city|purple|with the sign painters of Buenos Aires
?Old buses here were painted with ribbons, dragons, flowers and advice. It is called fileteado, and it is how the city signs its name.
1 Find it.|San Telmo: shop signs, bar fronts, old carts. Photograph the curls.|The painted house fronts near Abasto, where tango grew up.|Tell good work from a sticker
1 The curl.|A fileteado lesson. One brush, long hair, one stroke. Again.|The leaf, then the flower.|Paint a curl in one move
2 The phrase.|Choose your sentence. It should be short and a little too proud.|Letters, shadow, shine.|Give a letter a shadow
3 The bar.|One of the old protected cafes, with a book and two coffees.|A milonga, early, when they teach.|Walk to a tango
4 The bookshop in a theatre.|El Ateneo, and nobody minds if you read on the stage.|Empanadas: learn the fold that says what is inside.|Seal an empanada
*Write your name in big letters daily|Choose your sentence|Learn to walk slowly with somebody
!The teacher|Ask a working sign painter for two lessons|Bring a small board you can carry home, and leave a day for it to dry.`;
  const EV=['Write five lines before you sleep.','Eat where the makers eat.','An early night. Tomorrow is for your hands.','Walk home the long way.','Look through your photos and delete half of them.','Sit outside and do nothing.'],cap=s=>s[0].toUpperCase()+s.slice(1);
  S.split('\n@').forEach((b,bi)=>{const L=b.replace(/^@/,'').split('\n'),[name,at,skill,motif,colour,what]=L[0].split('|'),A=at.split(';'),town=A[0].split(',')[0],id='t-'+name.toLowerCase().replace(/[^a-z]+/g,'-'),g=c=>(L.find(l=>l[0]===c)||'').slice(1),D=L.filter(l=>/^\d /.test(l)).map((l,i)=>{const[t,am,pm,can]=l.slice(2).split('|');return{p:+l[0],i,t,am,pm,eve:EV[(i+bi)%EV.length],can}}),days={},seq={};
    D.forEach((d,i)=>days['d'+i]={t:d.t,am:d.am,pm:d.pm,eve:d.eve,can:d.can});days.slow={t:'Nothing planned. Walk, sleep, eat.',rest:1};days.more={t:'One more day on the thing you are making.',am:'Go back to the same teacher. Do the part you got wrong.',pm:'Do it again, without being told how.',eve:'Your hands know it now.',can:'Do it while you talk'};days.back={t:'Go back to the place you understood least.',am:'Go at a different hour. It will be a different place.',pm:'Sit down. Stay until somebody talks to you.',eve:'Eat where the locals eat.',can:'Tell its story to a stranger'};
    for(let n=3;n<13;n++){const q=[...D].sort((a,b)=>a.p-b.p||a.i-b.i).slice(0,n).sort((a,b)=>a.i-b.i).map(d=>'d'+d.i);if(n>5)q.splice(3,0,'slow');['more','back','slow','more','back','more'].forEach(x=>{if(q.length<n)q.push(x)});seq[n]=q.join(' ')}
    const[jl,jt,jd]=g('!').split('|');
    T[id]={name,re:new RegExp(name.replace(/^(The|A) /,'').replace(/[^\w ]/g,'.'),'i'),near:new RegExp(A.flatMap(x=>x.split(', ')).join('|'),'i'),at:A,place:A[0],skill:'I want to learn '+skill,motif,colour,title:name,what,why:g('?'),days,seq,need:3,
      first:{t:'take one long walk.',pm:'Walk for an hour without a map. Buy a small notebook.',eve:'Eat early and sleep early.'},last:{t:'Pack what you made.',am:'Go back to the place you liked most, once more.',pm:'Say a proper goodbye to whoever taught you.',eve:'Eat well. You earned it.',can:'Tell the whole story without your phone'},
      home:g('*').split('|'),ask:'What would you change?',replies:['Make it ten days','Bring a friend'],keep:`This story only happens in and around ${town}, so the trip stays there. To go somewhere else, start a new one with the place in it.`,
      jobs:[[jl,jt,jd],['Opening days','Check that each place is open on your days','Small places close for a wedding, a holiday or no reason at all. Look them up the week before, or ring.'],['Getting around','Find one driver or guide for the days outside town','These places are not on the usual route. Ask your host for somebody they know, and agree on the price first.']]}});
  return T})();
// "hidden gems in Jaipur" opens the story of that town
self.TRAILWORDS=/\b(hidden|gems?|secrets?|off ?beat|off the beaten|unusual|themed?|thematic|expeditions?|trails?|less(?:er)?[- ]known|underrated|unexplored)\b/i;

// Understands what people type. Built from the lists in /dict.
const DICT={"items":[{"n":"Surfing","f":"","d":"Varkala, Kerala","o":"Weligama, Sri Lanka","a":["surf","surfing","surfboard","surf board","wave riding","ride wave","ride waves","catch wave","catch waves","stand up wave","bodyboard","boogie board"]},{"n":"Pottery","f":"","d":"Khurja, Uttar Pradesh","o":"Mashiko, Japan","a":["pottery","potter","ceramic","ceramics","clay","throwing pots","make pot","make pots","make bowl","make cup","make mug","make plate","wheel throwing","pottery wheel","potters wheel","stoneware","porcelain","terracotta","terra cotta","earthenware","kiln","glaze pots","raku","mitti","kumhar","perfect bowl"]},{"n":"Kalaripayattu","f":"","d":"Kerala, India","o":"","a":["kalari","kalaripayattu","kalaripayat","kalarippayattu","kalaripayatt","kalaripayattu fight","urumi","kerala martial art"]},{"n":"Coffee","f":"","d":"Chikkamagaluru, Karnataka","o":"Huila, Colombia","a":["coffee","barista","espresso","latte art","cappuccino","roast coffee","coffee roasting","coffee bean","filter coffee","kaapi","kappi","kaappi","cold brew","pour over","flat white"]},{"n":"Fishing","f":"","d":"Kollam, Kerala","o":"Lofoten, Norway","a":["=fish","=fishing","fisherman","fishermen","angling","angler","catch fish","fly fishing","net fishing","fishing net","fishing rod","meen pidikkan","meen pidutham","trawler"]},{"n":"Tea","f":"","d":"Darjeeling, West Bengal","o":"Uji, Japan","a":["=tea","=teas","tea tasting","tea ceremony","matcha","chai","chaya","tea plantation","tea garden","oolong","green tea","black tea","tea leaves","tea sommelier"]},{"n":"Bread","f":"","d":"Pondicherry","o":"Paris, France","a":["bread","sourdough","bakery","baguette","brioche","dough","loaf","focaccia","ciabatta","rye"]},{"n":"Cheese","f":"","d":"Kodaikanal, Tamil Nadu","o":"The Alps, Switzerland","a":["cheese","cheesemaking","cheesemaker","cheese maker","fromage","mozzarella","cheddar","paneer","brie","camembert","parmesan"]},{"n":"Chocolate","f":"","d":"Idukki, Kerala","o":"Oaxaca, Mexico","a":["chocolate","chocolatier","cacao","cocoa","truffles","bean bar","praline","bonbon"]},{"n":"Tango","f":"","d":"","o":"Buenos Aires, Argentina","a":["tango","milonga","argentine tango"]},{"n":"Flamenco","f":"","d":"","o":"Seville, Spain","a":["flamenco","sevillanas","bulerias"]},{"n":"Classical dance","f":"","d":"Chennai, Tamil Nadu","o":"","a":["classical dance","indian classical dance","indian classical dancing","classical dancing","shastriya nritya","natyam","natya"]},{"n":"Indian music","f":"","d":"Varanasi, Uttar Pradesh","o":"","a":["indian music","indian classical music","hindustani","carnatic","karnatic","raga","raag","raagam","shastriya sangeet","classical music india","sargam","swaram"]},{"n":"Scuba diving","f":"","d":"Andaman Islands","o":"Koh Tao, Thailand","a":["scuba","scuba diving","scuba dive","dive","diving","diver","underwater","under water","breathe underwater","deep sea","coral reef","reef"]},{"n":"Photography","f":"","d":"Kolkata, West Bengal","o":"Istanbul, Turkey","a":["photography","photograph","fotography","fotografy","photografi","wildlife photography","bird photography","travel photography","nature photography","photographer","photo","=photos","camera","dslr","mirrorless","take pictures","take better pictures","taking pictures","portrait photography","street photography","photowalk","instagram photos"]},{"n":"Weaving","f":"","d":"Kutch, Gujarat","o":"Oaxaca, Mexico","a":["weave","weaver","weaving","loom","handloom","textile","textiles","fabric","make cloth","ikat","tapestry","shawl","saree weaving","sari weaving","khadi","spinning yarn","charkha"]},{"n":"Climbing","f":"","d":"Hampi, Karnataka","o":"Kalymnos, Greece","a":["climb","climbing","climber","rock climb","rock climbing","boulder","bouldering","abseil","rappel","rappelling","climbing wall"]},{"n":"Yoga","f":"","d":"Rishikesh, Uttarakhand","o":"Bali, Indonesia","a":["yoga","yogi","asana","hatha","ashtanga","vinyasa","pranayama","yogasana","surya namaskar"]},{"n":"Woodwork","f":"","d":"Saharanpur, Uttar Pradesh","o":"Kyoto, Japan","a":["wood","woodwork","woodworking","woodworker","carpenter","carpentry","furniture","make table","make chair","wood carving","woodcarving","carve wood","whittle","whittling","joinery","cabinet making","asari"]},{"n":"Perfume","f":"","d":"Kannauj, Uttar Pradesh","o":"Grasse, France","a":["perfume","perfumer","perfumery","fragrance","scent","make scent","attar","ittar","cologne"]},{"n":"Glassblowing","f":"","d":"Firozabad, Uttar Pradesh","o":"Murano, Italy","a":["glassblowing","glass blowing","glass blower","glassblower","blow glass","blown glass","glass art","glass","molten glass","stained glass"]},{"n":"Leatherwork","f":"","d":"Kolhapur, Maharashtra","o":"Fez, Morocco","a":["leather","leatherwork","leathercraft","make bag","make wallet","make belt","bag making"]},{"n":"Papermaking","f":"","d":"Sanganer, Rajasthan","o":"Echizen, Japan","a":["papermaking","paper making","make paper","handmade paper","washi","bookbinding","book binding","bind books","bind book"]},{"n":"Calligraphy","f":"","d":"Delhi","o":"Istanbul, Turkey","a":["calligraphy","calligrapher","lettering","hand lettering","handwriting","penmanship","brush lettering","write beautifully","beautiful handwriting","khattati","kufic"]},{"n":"Jewellery","f":"","d":"Jaipur, Rajasthan","o":"Florence, Italy","a":["jewellery","jewelry","jeweller","jeweler","goldsmith","silversmith","make ring","make rings","make earrings","make necklace","gemstone","gem cutting","silver work","silver","gold work","enamel","meenakari","kundan"]},{"n":"Boat building","f":"","d":"Beypore, Kerala","o":"Roskilde, Denmark","a":["boat building","boatbuilding","build boat","make boat","boat builder","shipbuilding","build ship","wooden boat","=uru","dhow"]},{"n":"Mural painting","f":"","d":"Guruvayur, Kerala","o":"Florence, Italy","a":["mural","murals","mural painting","kerala mural","temple mural","temple murals","fresco","wall painting","paint wall","chuvarchitram"]},{"n":"Bronze casting","f":"","d":"Swamimalai, Tamil Nadu","o":"Patan, Nepal","a":["bronze","bronze casting","metal casting","lost wax","cast metal","brass casting","panchaloha","dhokra","sculpture metal"]},{"n":"Stone carving","f":"","d":"Mahabalipuram, Tamil Nadu","o":"Carrara, Italy","a":["stone carving","carve stone","stonework","stone sculpture","marble","stone mason","stonemason","masonry","granite carving"]},{"n":"Mosaic","f":"","d":"","o":"Ravenna, Italy","a":["mosaic","mosaics","tile art","tile making"]},{"n":"Instrument making","f":"","d":"","o":"Cremona, Italy","a":["instrument making","make instrument","make instruments","make violin","violin maker","luthier","make guitar","guitar maker","make sitar","build guitar","build violin"]},{"n":"Watchmaking","f":"","d":"","o":"La Chaux-de-Fonds, Switzerland","a":["watchmaking","watch making","watchmaker","make watch","repair watch","fix watch","watch repair","clock","clockmaking","horology"]},{"n":"Sushi","f":"","d":"","o":"Tokyo, Japan","a":["sushi","sashimi","nigiri","maki","omakase"]},{"n":"Pasta","f":"","d":"","o":"Bologna, Italy","a":["pasta","tagliatelle","ravioli","lasagna","lasagne","spaghetti","tortellini","gnocchi","carbonara"]},{"n":"Pizza","f":"","d":"","o":"Naples, Italy","a":["pizza","pizzaiolo","neapolitan","margherita"]},{"n":"Thai cooking","f":"","d":"","o":"Chiang Mai, Thailand","a":["thai food","thai cooking","cook thai","thai cuisine","thai curry","thai dishes","curry paste","pad thai","tom yum","som tam","green curry"]},{"n":"Kerala sadya","f":"","d":"Kochi, Kerala","o":"","a":["sadya","sadhya","onam sadya","kerala food","kerala cooking","cook kerala","kerala cuisine","kerala dishes","malayali food","malabar food","avial","appam","puttu","payasam","thoran","kerala fish curry","naadan food","naadan"]},{"n":"Biryani","f":"","d":"Hyderabad, Telangana","o":"","a":["biryani","biriyani","briyani","biriani","dum biryani","mughlai","awadhi","nawabi food","haleem","pulao"]},{"n":"Fermenting","f":"","d":"Kohima, Nagaland","o":"Jeonju, Korea","a":["ferment","fermenting","fermentation","kimchi","pickle","pickling","pickles","achar","achaar","miso","kombucha","tempeh","kefir","sauerkraut","preserving food"]},{"n":"Olive oil","f":"","d":"","o":"Crete, Greece","a":["olive","olives","olive oil","olive harvest"]},{"n":"Spices","f":"","d":"Thekkady, Kerala","o":"Zanzibar, Tanzania","a":["spice","spices","masala","cardamom","black pepper","pepper farm","cinnamon","saffron","turmeric","spice blending","spice garden"]},{"n":"Gelato","f":"","d":"","o":"Florence, Italy","a":["gelato","ice cream","icecream","sorbet","kulfi"]},{"n":"Beekeeping","f":"","d":"Coorg, Karnataka","o":"Slovenia","a":["=bee","=bees","beekeeping","beekeeper","bee keeping","keep bees","honey","hive","apiary","apiculture"]},{"n":"Sailing","f":"","d":"Goa","o":"Split, Croatia","a":["sail","sailing","sailor","sailboat","yacht","yachting","skipper","catamaran","cross ocean","navigate sea"]},{"n":"Trekking","f":"","d":"Himachal Pradesh","o":"Pokhara, Nepal","a":["trek","trekking","trekker","climb mountain","climb mountains","hike","hiking","hiker","himalaya","himalayas","mountain walk","mountain climbing","mountaineering","mountaineer","backpacking","summit","everest","everest base camp","walk mountains","mountains","camino"]},{"n":"Skiing","f":"","d":"Gulmarg, Kashmir","o":"Niseko, Japan","a":["=ski","=skis","skiing","skier","snow sports","snow"]},{"n":"Horse riding","f":"","d":"Udaipur, Rajasthan","o":"Mongolia","a":["horse","horses","horse riding","horseback","ride horse","ride horses","equestrian","riding school","pony","show jumping","dressage","ghudsawari","horsemanship"]},{"n":"Archery","f":"","d":"Shillong, Meghalaya","o":"Paro, Bhutan","a":["archery","archer","bow arrow","bow and arrow","shoot arrow","shoot arrows","teerandazi","longbow"]},{"n":"Motorcycling","f":"","d":"Spiti, Himachal Pradesh","o":"Ha Giang, Vietnam","a":["motorcycle","motorcycling","motorbike","motor bike","ride motorbike","royal enfield","bullet bike","biker","motorcyclist","scooter","adventure riding","dirt bike","motocross"]},{"n":"Capoeira","f":"","d":"","o":"Salvador, Brazil","a":["capoeira","berimbau"]},{"n":"Karate","f":"","d":"","o":"Okinawa, Japan","a":["karate","kata","black belt"]},{"n":"Paragliding","f":"","d":"Bir, Himachal Pradesh","o":"Pokhara, Nepal","a":["paragliding","paraglide","paraglider","hang gliding","hang glider","para gliding","gliding"]},{"n":"Kayaking","f":"","d":"Alappuzha, Kerala","o":"Krabi, Thailand","a":["kayak","kayaking","kayaker","canoe","canoeing","paddle","paddling"]},{"n":"Salsa","f":"","d":"","o":"Cali, Colombia","a":["salsa","latin dance","latin dancing","mambo"]},{"n":"Chenda","f":"","d":"Thrissur, Kerala","o":"","a":["chenda","chenda melam","kerala style chenda","melam","chendamelam","panchavadyam","thayambaka","kerala drums","idakka","edakka"]},{"n":"Singing","f":"","d":"Chennai, Tamil Nadu","o":"Svaneti, Georgia","a":["sing","singing","singer","song","songs","sing songs","hindi songs","vocal","vocals","vocalist","voice training","choir","choral","karaoke","polyphony","harmony singing","opera","paattu","gaana","gana"]},{"n":"Puppetry","f":"","d":"Jaipur, Rajasthan","o":"Yogyakarta, Indonesia","a":["puppet","puppets","puppetry","puppeteer","kathputli","marionette","shadow puppet","wayang","tholpavakoothu","ventriloquism"]},{"n":"Fado and guitar","f":"","d":"","o":"Lisbon, Portugal","a":["fado","saudade","portuguese guitar"]},{"n":"Stargazing","f":"","d":"Hanle, Ladakh","o":"Atacama Desert, Chile","a":["stargazing","star gazing","stars","astronomy","astronomer","telescope","night sky","constellation","planets","astrophotography","milky way","northern lights","aurora"]},{"n":"Birdwatching","f":"","d":"Thattekad, Kerala","o":"Sinharaja, Sri Lanka","a":["bird","birds","birding","birder","birdwatching","bird watching","bird watcher","ornithology","binoculars"]},{"n":"Farming","f":"","d":"Wayanad, Kerala","o":"Tuscany, Italy","a":["farm","farming","farmer","agriculture","rice field","paddy","paddy field","grow food","grow vegetables","grow own food","organic farming","permaculture","plant crops","krishi","kheti","harvest","tractor","homestead","regenerative"]},{"n":"Wildlife tracking","f":"","d":"Satpura, Madhya Pradesh","o":"South Luangwa, Zambia","a":["wildlife","safari","tracking animals","track animals","track tiger","track tigers","tiger","tigers","animal tracking","elephant","elephants","jungle","leopard","naturalist","wild animals","lion"]},{"n":"Ikebana","f":"","d":"","o":"Kyoto, Japan","a":["ikebana","flower arranging","flower arrangement","arrange flowers","florist","floristry","bouquet","flowers"]},{"n":"Writing","f":"","d":"Pondicherry","o":"Lisbon, Portugal","a":["write book","write novel","write story","write stories","write poetry","write poem","write","writer","writing","creative writing","novel","novelist","author","poet","poetry","poem","poems","memoir","screenplay","screenwriting","script writing","scriptwriting","fiction","journaling","blog","blogging","storytelling written","journalism","journalist"]},{"n":"Chess","f":"","d":"Chennai, Tamil Nadu","o":"Yerevan, Armenia","a":["chess","grandmaster","shatranj","chaturanga"]},{"n":"Muay Thai","f":"","d":"","o":"Thailand","a":["muay thai","muaythai","muay tai","thai boxing","thai kickboxing","muay","mauy thai"]},{"n":"Wine making","f":"","d":"Nashik, Maharashtra","o":"Tuscany, Italy","a":["wine","winemaking","wine making","winery","vineyard","sommelier","wine tasting","grapes","viticulture","vino"]},{"n":"Bharatanatyam","f":"dance","d":"Chennai, Tamil Nadu","o":"","a":["bharatanatyam","bharathanatyam","bharatnatyam","bharata natyam","barathanatyam","bharathanatiyam"]},{"n":"Mohiniyattam","f":"dance","d":"Cheruthuruthy, Kerala","o":"","a":["mohiniyattam","mohiniattam","mohini attam"]},{"n":"Kathakali","f":"dance","d":"Cheruthuruthy, Kerala","o":"","a":["kathakali","katha kali"]},{"n":"Theyyam","f":"dance","d":"Kannur, Kerala","o":"","a":["theyyam","teyyam"]},{"n":"Thiruvathira","f":"dance","d":"Thrissur, Kerala","o":"","a":["thiruvathira","thiruvathirakali","kaikottikali"]},{"n":"Kathak","f":"dance","d":"Lucknow, Uttar Pradesh","o":"","a":["kathak"]},{"n":"Odissi","f":"dance","d":"Bhubaneswar, Odisha","o":"","a":["odissi","orissi"]},{"n":"Kuchipudi","f":"dance","d":"Kuchipudi, Andhra Pradesh","o":"","a":["kuchipudi"]},{"n":"Manipuri dance","f":"dance","d":"Imphal, Manipur","o":"","a":["manipuri dance","manipuri"]},{"n":"Sattriya","f":"dance","d":"Majuli, Assam","o":"","a":["sattriya"]},{"n":"Chhau","f":"dance","d":"Purulia, West Bengal","o":"","a":["chhau"]},{"n":"Bhangra","f":"dance","d":"Amritsar, Punjab","o":"","a":["bhangra","giddha"]},{"n":"Garba","f":"dance","d":"Vadodara, Gujarat","o":"","a":["garba","dandiya","raas"]},{"n":"Ghoomar","f":"dance","d":"Udaipur, Rajasthan","o":"","a":["ghoomar","kalbelia","rajasthani dance"]},{"n":"Bollywood dance","f":"dance","d":"Mumbai, Maharashtra","o":"","a":["bollywood dance","bollywood dancing","bollywood","filmi dance"]},{"n":"Hip hop dance","f":"dance","d":"Mumbai, Maharashtra","o":"New York, USA","a":["hip hop","hiphop","hip hop dance","breakdance","break dance","breaking dance","b boying","bboying","popping locking","krump","street dance","house dance"]},{"n":"Ballet","f":"dance","d":"Mumbai, Maharashtra","o":"St Petersburg, Russia","a":["ballet","ballerina","pointe"]},{"n":"Contemporary dance","f":"dance","d":"Bengaluru, Karnataka","o":"Berlin, Germany","a":["contemporary dance","modern dance","contemporary dancing","jazz dance","interpretive dance"]},{"n":"Ballroom dance","f":"dance","d":"Mumbai, Maharashtra","o":"Vienna, Austria","a":["ballroom","waltz","foxtrot","quickstep","viennese waltz"]},{"n":"Swing dance","f":"dance","d":"Bengaluru, Karnataka","o":"New Orleans, USA","a":["swing dance","swing dancing","lindy hop","jive","charleston","rockabilly"]},{"n":"Samba","f":"dance","d":"","o":"Rio de Janeiro, Brazil","a":["samba"]},{"n":"Rumba","f":"dance","d":"","o":"Havana, Cuba","a":["rumba","cuban dance","son cubano"]},{"n":"Belly dance","f":"dance","d":"","o":"Cairo, Egypt","a":["belly dance","belly dancing","bellydance","bellydancing"]},{"n":"Irish dance","f":"dance","d":"","o":"Galway, Ireland","a":["irish dance","riverdance","step dance"]},{"n":"Tap dance","f":"dance","d":"Mumbai, Maharashtra","o":"New York, USA","a":["tap dance","tap dancing"]},{"n":"Kizomba","f":"dance","d":"","o":"Lisbon, Portugal","a":["kizomba","zouk"]},{"n":"Hula","f":"dance","d":"","o":"Hawaii, USA","a":["hula","hoola","hoola hoop","hula hoop"]},{"n":"Balinese dance","f":"dance","d":"","o":"Ubud, Bali","a":["balinese dance","legong","kecak"]},{"n":"K-pop dance","f":"dance","d":"","o":"Seoul, South Korea","a":["kpop","k pop"]},{"n":"Pole dance","f":"dance","d":"Mumbai, Maharashtra","o":"Bangkok, Thailand","a":["pole dance","pole dancing","pole fitness"]},{"n":"Wedding dance","f":"dance","d":"Mumbai, Maharashtra","o":"Buenos Aires, Argentina","a":["wedding dance","first dance","sangeet dance"]},{"n":"The guitar","f":"music","d":"Shillong, Meghalaya","o":"Granada, Spain","a":["guitar","acoustic guitar","electric guitar","bass guitar","guitarist","classical guitar"]},{"n":"The piano","f":"music","d":"Goa","o":"Vienna, Austria","a":["piano","pianist","keyboard music","organ music","harmonium"]},{"n":"The violin","f":"music","d":"Chennai, Tamil Nadu","o":"Vienna, Austria","a":["violin","fiddle","violinist"]},{"n":"The drums","f":"music","d":"Mumbai, Maharashtra","o":"New Orleans, USA","a":["drums","drum","drummer","drumming","drum kit","percussion","percussionist","cajon","bongo"]},{"n":"The tabla","f":"music","d":"Varanasi, Uttar Pradesh","o":"","a":["tabla","pakhawaj","dholak","dhol"]},{"n":"The sitar","f":"music","d":"Varanasi, Uttar Pradesh","o":"","a":["sitar","sarod","santoor","sarangi"]},{"n":"The veena","f":"music","d":"Thanjavur, Tamil Nadu","o":"","a":["veena","vina"]},{"n":"The mridangam","f":"music","d":"Chennai, Tamil Nadu","o":"","a":["mridangam","mridanga","ghatam","kanjira"]},{"n":"The flute","f":"music","d":"Varanasi, Uttar Pradesh","o":"Galway, Ireland","a":["flute","bansuri","flautist","pullankuzhal","recorder instrument","tin whistle"]},{"n":"The djembe","f":"music","d":"","o":"Dakar, Senegal","a":["djembe","african drums","african drumming"]},{"n":"The saxophone","f":"music","d":"Mumbai, Maharashtra","o":"New Orleans, USA","a":["saxophone","=sax"]},{"n":"The harmonica","f":"music","d":"Kolkata, West Bengal","o":"Memphis, USA","a":["harmonica","mouth organ","blues"]},{"n":"The oud","f":"music","d":"","o":"Cairo, Egypt","a":["=oud","=ney","arabic music","maqam"]},{"n":"The handpan","f":"music","d":"Goa","o":"Bern, Switzerland","a":["handpan","hang drum","singing bowl","singing bowls","didgeridoo"]},{"n":"The bagpipes","f":"music","d":"","o":"Edinburgh, Scotland","a":["bagpipe","bagpipes"]},{"n":"Gamelan","f":"music","d":"","o":"Yogyakarta, Indonesia","a":["gamelan"]},{"n":"Songwriting","f":"music","d":"Shillong, Meghalaya","o":"Nashville, USA","a":["songwriting","song writing","write song","write songs","songwriter","compose","composer","composing","lyrics","lyricist"]},{"n":"DJing and electronic music","f":"music","d":"Goa","o":"Berlin, Germany","a":["=dj","djing","deejay","electronic music","music production","produce music","make beats","beat making","techno","music producer","ableton","synth","synthesizer"]},{"n":"Rap","f":"music","d":"Mumbai, Maharashtra","o":"New York, USA","a":["rap","rapper","rapping","freestyle rap","beatbox","beatboxing"]},{"n":"Qawwali and ghazal","f":"music","d":"Delhi","o":"","a":["qawwali","ghazal","sufi music","sufi singing"]},{"n":"Karnatic singing","f":"music","d":"Chennai, Tamil Nadu","o":"","a":["carnatic singing","carnatic vocal","karnatic vocal","sopanam","sopana sangeetham"]},{"n":"Bollywood singing","f":"music","d":"Mumbai, Maharashtra","o":"","a":["bollywood singing","playback singing","sing bollywood"]},{"n":"Sword fighting","f":"martial","d":"Kerala, India","o":"Bologna, Italy","a":["sword","sword fighting","swordfighting","swordfight","swordsmanship","fencing","fencer","katana","kendo","samurai"]},{"n":"Boxing","f":"martial","d":"Bhiwani, Haryana","o":"Havana, Cuba","a":["box","boxing","boxer","punch","punching"]},{"n":"Kickboxing","f":"martial","d":"Mumbai, Maharashtra","o":"Amsterdam, Netherlands","a":["kickboxing","kick boxing","kickboxer","kickbox"]},{"n":"Kung fu","f":"martial","d":"","o":"Shaolin, China","a":["kung fu","kungfu","shaolin","wushu","wing chun"]},{"n":"Tai chi","f":"martial","d":"","o":"Wudang Mountains, China","a":["tai chi","taichi","qigong","chi gong"]},{"n":"Judo","f":"martial","d":"Patiala, Punjab","o":"Tokyo, Japan","a":["judo"]},{"n":"Aikido","f":"martial","d":"","o":"Iwama, Japan","a":["aikido"]},{"n":"Taekwondo","f":"martial","d":"","o":"Muju, South Korea","a":["taekwondo","tae kwon do"]},{"n":"Brazilian jiu jitsu","f":"martial","d":"Mumbai, Maharashtra","o":"Rio de Janeiro, Brazil","a":["jiu jitsu","jujitsu","jiujitsu","bjj","grappling","submission wrestling"]},{"n":"Wrestling","f":"martial","d":"Kolhapur, Maharashtra","o":"","a":["wrestling","wrestler","kushti","pehlwani","akhada","wrestle"]},{"n":"Mixed martial arts","f":"martial","d":"Mumbai, Maharashtra","o":"Phuket, Thailand","a":["=mma","mixed martial arts","cage fighting","=ufc"]},{"n":"Krav maga","f":"martial","d":"Mumbai, Maharashtra","o":"Tel Aviv, Israel","a":["krav maga"]},{"n":"Self defence","f":"martial","d":"Kerala, India","o":"Chiang Mai, Thailand","a":["self defence","self defense","defend myself","protect myself","atmaraksha"]},{"n":"Silambam","f":"martial","d":"Madurai, Tamil Nadu","o":"","a":["silambam","stick fighting","lathi"]},{"n":"Gatka","f":"martial","d":"Amritsar, Punjab","o":"","a":["gatka"]},{"n":"Thang-ta","f":"martial","d":"Imphal, Manipur","o":"","a":["thang ta","thangta"]},{"n":"Sumo","f":"martial","d":"","o":"Tokyo, Japan","a":["sumo"]},{"n":"Ninjutsu","f":"martial","d":"","o":"Iga, Japan","a":["ninja","ninjutsu"]},{"n":"Swimming","f":"water","d":"Kochi, Kerala","o":"Gili Air, Indonesia","a":["swim","swimming","swimmer","neenthal","neendal","tairna","tairaki","open water swimming","float in water","fear of water","learn to float"]},{"n":"Freediving","f":"water","d":"Andaman Islands","o":"Dahab, Egypt","a":["freediving","free diving","freedive","free dive","apnea","hold breath underwater","mermaid","mermaiding"]},{"n":"Snorkelling","f":"water","d":"Lakshadweep","o":"Gili Islands, Indonesia","a":["snorkel","snorkelling","snorkeling"]},{"n":"Kitesurfing","f":"water","d":"Rameswaram, Tamil Nadu","o":"Kalpitiya, Sri Lanka","a":["kitesurf","kitesurfing","kite surfing","kiteboarding","windsurf","windsurfing","wind surfing","wing foil","wakeboarding"]},{"n":"Rafting","f":"water","d":"Rishikesh, Uttarakhand","o":"Pokhara, Nepal","a":["raft","rafting","white water","whitewater","river rafting"]},{"n":"Snake boat rowing","f":"water","d":"Alappuzha, Kerala","o":"","a":["snake boat","vallam kali","vallamkali","chundan vallam","boat race"]},{"n":"Rowing","f":"water","d":"Alappuzha, Kerala","o":"Oxford, England","a":["rowing","rower","=row","dragon boat"]},{"n":"Driving a boat","f":"water","d":"Goa","o":"Phuket, Thailand","a":["drive boat","motor boat","speedboat","jet ski","houseboat"]},{"n":"Cycling","f":"sport","d":"Munnar, Kerala","o":"Girona, Spain","a":["cycle","cycling","cyclist","bicycle","ride bike","ride cycle","bike touring","bikepacking","mountain bike","mountain biking","road bike"]},{"n":"Running","f":"sport","d":"Ooty, Tamil Nadu","o":"Iten, Kenya","a":["=running","=runner","marathon","half marathon","run marathon","run faster","=jogging","trail running","ultra running","ultramarathon","sprint"]},{"n":"Football","f":"sport","d":"Malappuram, Kerala","o":"Barcelona, Spain","a":["football","soccer","footballer","futsal","goalkeeper"]},{"n":"Cricket","f":"sport","d":"Mumbai, Maharashtra","o":"London, England","a":["cricket","batting","bowling cricket","batsman","spin bowling","leg spin"]},{"n":"Tennis","f":"sport","d":"Pune, Maharashtra","o":"Barcelona, Spain","a":["tennis"]},{"n":"Badminton","f":"sport","d":"Hyderabad, Telangana","o":"Copenhagen, Denmark","a":["badminton","shuttlecock"]},{"n":"Table tennis","f":"sport","d":"Chennai, Tamil Nadu","o":"Beijing, China","a":["table tennis","ping pong"]},{"n":"Golf","f":"sport","d":"Bengaluru, Karnataka","o":"St Andrews, Scotland","a":["golf","golfer","golfing"]},{"n":"Basketball","f":"sport","d":"Ludhiana, Punjab","o":"Kaunas, Lithuania","a":["basketball"]},{"n":"Volleyball","f":"sport","d":"Kozhikode, Kerala","o":"Rio de Janeiro, Brazil","a":["volleyball","beach volleyball"]},{"n":"Hockey","f":"sport","d":"Rourkela, Odisha","o":"Amsterdam, Netherlands","a":["hockey","field hockey","ice hockey"]},{"n":"Rugby","f":"sport","d":"Bhubaneswar, Odisha","o":"New Zealand","a":["rugby"]},{"n":"Polo","f":"sport","d":"Jaipur, Rajasthan","o":"Buenos Aires, Argentina","a":["=polo","horse polo"]},{"n":"Kabaddi","f":"sport","d":"Rohtak, Haryana","o":"","a":["kabaddi","kho kho","gilli danda"]},{"n":"Skateboarding","f":"sport","d":"Kovalam, Kerala","o":"Barcelona, Spain","a":["skate","skateboard","skateboarding","skater","longboard"]},{"n":"Ice skating","f":"sport","d":"Shimla, Himachal Pradesh","o":"Helsinki, Finland","a":["ice skating","ice skate","figure skating"]},{"n":"Roller skating","f":"sport","d":"Bengaluru, Karnataka","o":"Los Angeles, USA","a":["roller skating","roller skate","rollerblade","rollerblading"]},{"n":"Gymnastics","f":"sport","d":"Agartala, Tripura","o":"Bucharest, Romania","a":["gymnastics","gymnast","handstand","backflip","back flip","tumbling","calisthenics"]},{"n":"Parkour","f":"sport","d":"Mumbai, Maharashtra","o":"Lisses, France","a":["parkour","free running","freerunning"]},{"n":"Strength training","f":"sport","d":"Kerala, India","o":"Reykjavik, Iceland","a":["weightlifting","weight lifting","lift weights","powerlifting","strength training","bodybuilding","crossfit","kettlebell","strongman","get strong","build muscle"]},{"n":"Mallakhamb","f":"sport","d":"Ujjain, Madhya Pradesh","o":"","a":["mallakhamb","malkhamb"]},{"n":"Triathlon","f":"sport","d":"Goa","o":"Lanzarote, Spain","a":["triathlon","triathlete","ironman"]},{"n":"Circus skills","f":"stage","d":"Goa","o":"Montreal, Canada","a":["circus","trapeze","acrobat","acrobatics","slackline","slacklining","tightrope","aerial silk","aerial silks","unicycle","clown","clowning"]},{"n":"Juggling","f":"stage","d":"Goa","o":"Montreal, Canada","a":["juggle","juggling","juggler"]},{"n":"Fire dancing","f":"stage","d":"Goa","o":"Koh Phangan, Thailand","a":["fire dancing","fire dance","fire spinning","poi","fire breathing"]},{"n":"Skydiving","f":"adventure","d":"Narnaul, Haryana","o":"Interlaken, Switzerland","a":["skydive","skydiving","sky diving","parachute","base jumping","wingsuit"]},{"n":"Bungee jumping","f":"adventure","d":"Rishikesh, Uttarakhand","o":"Queenstown, New Zealand","a":["bungee","bungee jumping","bungy"]},{"n":"Flying a plane","f":"adventure","d":"Baramati, Maharashtra","o":"Arizona, USA","a":["fly plane","flying plane","fly aeroplane","aeroplane flying","airplane flying","aeroplane","airplane","fly airplane","pilot","flight training","aviation","fly helicopter"]},{"n":"Hot air ballooning","f":"adventure","d":"Pushkar, Rajasthan","o":"Cappadocia, Turkey","a":["hot air balloon","balloon ride","ballooning"]},{"n":"Drone flying","f":"tech","d":"Bengaluru, Karnataka","o":"Reykjavik, Iceland","a":["drone","drones","drone photography"]},{"n":"Caving","f":"adventure","d":"Meghalaya","o":"Slovenia","a":["cave","caves","caving","spelunking","potholing"]},{"n":"Wilderness survival","f":"adventure","d":"Coorg, Karnataka","o":"Lapland, Finland","a":["survival","survive wild","bushcraft","make fire","start fire","wilderness","camp","camping","live off land","build shelter"]},{"n":"Dog sledding","f":"adventure","d":"","o":"Tromso, Norway","a":["dog sledding","dog sled","husky","huskies","sled dogs"]},{"n":"Driving","f":"adventure","d":"Goa","o":"Nurburg, Germany","a":["drive car","=driving","racing driver","race car","rally driving","off roading","offroading","4x4","karting","go karting","drifting"]},{"n":"Foraging","f":"nature","d":"Meghalaya","o":"Tuscany, Italy","a":["forage","foraging","forager","mushroom","mushrooms","truffle hunting","wild food","edible plants","seaweed"]},{"n":"Gardening","f":"nature","d":"Bengaluru, Karnataka","o":"Kyoto, Japan","a":["garden","gardening","gardener","landscaping","bonsai","plants","houseplants","orchid","orchids","terrace garden","topiary"]},{"n":"Tree house building","f":"craft","d":"Wayanad, Kerala","o":"Oregon, USA","a":["tree house","treehouse"]},{"n":"Natural building","f":"craft","d":"Auroville, Tamil Nadu","o":"Cusco, Peru","a":["mud house","mud building","build house","build home","natural building","cob house","bamboo","bamboo building","adobe","thatch","earth building"]},{"n":"Marine conservation","f":"nature","d":"Lakshadweep","o":"Gili Islands, Indonesia","a":["marine biology","coral","turtle","turtles","sea turtles","whale","whales","dolphin","dolphins","ocean conservation","plant coral"]},{"n":"Mahout and elephant care","f":"nature","d":"Kodanad, Kerala","o":"Chiang Mai, Thailand","a":["mahout","elephant care","care elephants"]},{"n":"Dog training","f":"nature","d":"Bengaluru, Karnataka","o":"Wales","a":["train dog","dog training","dog trainer","sheepdog","shepherd","shepherding","herding"]},{"n":"Falconry","f":"nature","d":"","o":"Dubai, UAE","a":["falconry","falcon","hawk","eagle hunting"]},{"n":"Geology and fossils","f":"nature","d":"Spiti, Himachal Pradesh","o":"Lyme Regis, England","a":["fossil","fossils","geology","geologist","volcano","volcanoes","rocks minerals","dinosaur","palaeontology","paleontology"]},{"n":"Archaeology","f":"mind","d":"Dholavira, Gujarat","o":"Athens, Greece","a":["archaeology","archeology","archaeologist","excavation","dig ruins","ancient ruins","history","historian","heritage"]},{"n":"Philosophy","f":"mind","d":"Kochi, Kerala","o":"Athens, Greece","a":["philosophy","philosopher","think better","stoic","stoicism","vedanta","upanishad","advaita"]},{"n":"Meditation","f":"wellness","d":"Igatpuri, Maharashtra","o":"Chiang Mai, Thailand","a":["meditate","meditation","vipassana","mindfulness","mindful","silence","silent retreat","dhyana","dhyan","dhyanam","zazen","zen","quiet mind","slow down","be still","sit still"]},{"n":"Breathwork","f":"wellness","d":"Rishikesh, Uttarakhand","o":"Zakopane, Poland","a":["breathwork","breathing","breath","wim hof","cold plunge","ice bath"]},{"n":"Ayurveda","f":"wellness","d":"Kottakkal, Kerala","o":"Sri Lanka","a":["ayurveda","ayurvedic","panchakarma","herbal medicine","herbalism","herbalist"]},{"n":"Massage","f":"wellness","d":"Kochi, Kerala","o":"Chiang Mai, Thailand","a":["massage","masseur","reflexology","shiatsu","bodywork","uzhichil"]},{"n":"Pilates","f":"wellness","d":"Mumbai, Maharashtra","o":"Lisbon, Portugal","a":["pilates","stretch","flexibility","do splits"]},{"n":"Chanting and Sanskrit","f":"mind","d":"Sringeri, Karnataka","o":"","a":["chant","chanting","mantra","mantras","sanskrit","veda","vedic","samskritam","shloka","sloka","kirtan","bhajan"]},{"n":"Drawing","f":"art","d":"Santiniketan, West Bengal","o":"Florence, Italy","a":["draw","drawing","sketch","sketching","pencil drawing","illustration","illustrator","illustrate","life drawing","charcoal","doodle","comics","comic","manga","cartoon","cartoonist","caricature"]},{"n":"Watercolour","f":"art","d":"Kochi, Kerala","o":"Provence, France","a":["watercolour","watercolor","water colour","water color","gouache","urban sketching"]},{"n":"Oil painting","f":"art","d":"Baroda, Gujarat","o":"Florence, Italy","a":["oil painting","portrait painting","acrylic","acrylic painting","canvas painting","landscape painting","paint portrait","paint portraits"]},{"n":"Madhubani painting","f":"art","d":"Madhubani, Bihar","o":"","a":["madhubani","mithila"]},{"n":"Miniature painting","f":"art","d":"Udaipur, Rajasthan","o":"Isfahan, Iran","a":["miniature painting","rajput painting","mughal painting","pichwai","persian miniature"]},{"n":"Warli and Gond art","f":"art","d":"Palghar, Maharashtra","o":"","a":["warli","gond","tribal art","tribal painting"]},{"n":"Pattachitra","f":"art","d":"Raghurajpur, Odisha","o":"","a":["pattachitra","patachitra","scroll painting"]},{"n":"Tanjore painting","f":"art","d":"Thanjavur, Tamil Nadu","o":"","a":["tanjore painting","thanjavur painting"]},{"n":"Kalamkari","f":"art","d":"Srikalahasti, Andhra Pradesh","o":"","a":["kalamkari"]},{"n":"Thangka painting","f":"art","d":"Dharamshala, Himachal Pradesh","o":"Kathmandu, Nepal","a":["thangka","mandala","mandalas"]},{"n":"Street art","f":"art","d":"Delhi","o":"Lisbon, Portugal","a":["street art","graffiti","spray paint"]},{"n":"Tattooing","f":"style","d":"Mumbai, Maharashtra","o":"Samoa","a":["tattoo","tattooing","tattooist","tattoo artist"]},{"n":"Printmaking","f":"art","d":"Santiniketan, West Bengal","o":"Kyoto, Japan","a":["printmaking","linocut","screen printing","screenprinting","woodblock","etching","lithography","letterpress"]},{"n":"Animation","f":"tech","d":"Bengaluru, Karnataka","o":"Tokyo, Japan","a":["animation","animate","animator","stop motion","claymation","anime","3d modelling","3d modeling","blender"]},{"n":"Filmmaking","f":"stage","d":"Kochi, Kerala","o":"Rome, Italy","a":["film","filmmaking","film making","filmmaker","movie","movies","make film","make movie","documentary","cinematography","cinematographer","videography","videographer","video editing","edit video","direct film","direction","director","cinema","youtube","vlog","vlogging","reels"]},{"n":"Sculpture","f":"art","d":"Santiniketan, West Bengal","o":"Florence, Italy","a":["sculpt","sculpture","sculptor","sculpting","clay sculpture","shilpam"]},{"n":"Origami","f":"craft","d":"","o":"Kyoto, Japan","a":["origami","paper folding","paper craft","papercraft","kirigami"]},{"n":"Knitting and crochet","f":"craft","d":"Himachal Pradesh","o":"Shetland, Scotland","a":["knit","knitting","crochet","crocheting","wool","yarn","macrame","felting"]},{"n":"Embroidery","f":"craft","d":"Lucknow, Uttar Pradesh","o":"Oaxaca, Mexico","a":["embroidery","embroider","chikankari","zardozi","phulkari","kantha","needlework","needlepoint","cross stitch","aari"]},{"n":"Sewing and tailoring","f":"craft","d":"Tiruppur, Tamil Nadu","o":"Naples, Italy","a":["sew","sewing","tailor","tailoring","stitch","stitching","make clothes","make dress","make shirt","make suit","dressmaking","dressmaker","pattern cutting","quilt","quilting","patchwork","thunal","silai"]},{"n":"Fashion design","f":"style","d":"Delhi","o":"Milan, Italy","a":["fashion design","fashion designer","design clothes"]},{"n":"Batik","f":"craft","d":"Santiniketan, West Bengal","o":"Yogyakarta, Indonesia","a":["batik","tie dye","tie and dye","shibori","bandhani","indigo"]},{"n":"Basket weaving","f":"craft","d":"Wayanad, Kerala","o":"Madeira, Portugal","a":["basket","basketry","basket weaving","cane weaving","cane work","mat weaving","coir"]},{"n":"Carpet making","f":"craft","d":"Srinagar, Kashmir","o":"Isfahan, Iran","a":["carpet","carpets","=rug","=rugs","rug making","kilim","carpet weaving"]},{"n":"Blacksmithing","f":"craft","d":"Udaipur, Rajasthan","o":"Sakai, Japan","a":["blacksmith","blacksmithing","forge","forging","knife making","make knife","make knives","knifemaking","bladesmith","make sword","metalwork","metal work","welding","weld","welder"]},{"n":"Candle making","f":"craft","d":"Pondicherry","o":"Marseille, France","a":["candle","candles","candle making"]},{"n":"Soap making","f":"craft","d":"Pondicherry","o":"Marseille, France","a":["soap","soaps","soap making","make soap"]},{"n":"Lacquer work","f":"craft","d":"Channapatna, Karnataka","o":"Hanoi, Vietnam","a":["lacquer","lacquerware","toy making","make toys","wooden toys"]},{"n":"Papier mache","f":"craft","d":"Srinagar, Kashmir","o":"Venice, Italy","a":["papier mache","paper mache","mask making","make masks","make mask"]},{"n":"Kintsugi","f":"craft","d":"","o":"Kyoto, Japan","a":["kintsugi","repair broken pottery","fix broken things","repair things","repair","mending"]},{"n":"Knots and rope work","f":"craft","d":"Beypore, Kerala","o":"Brittany, France","a":["knot","knots","rope","ropework","splicing"]},{"n":"Car and bike repair","f":"craft","d":"Coimbatore, Tamil Nadu","o":"Stuttgart, Germany","a":["mechanic","car repair","fix car","repair car","bike repair","fix bike","engine","engines","restore car","vintage car"]},{"n":"Kite making and flying","f":"craft","d":"Ahmedabad, Gujarat","o":"Weifang, China","a":["kite","kites","kite flying","kite making","patang"]},{"n":"Architecture","f":"art","d":"Ahmedabad, Gujarat","o":"Barcelona, Spain","a":["architecture","architect","design buildings","interior design","interior designer","vastu"]},{"n":"Graphic design","f":"tech","d":"Bengaluru, Karnataka","o":"Basel, Switzerland","a":["graphic design","graphic designer","typography","logo design","ux design","ui design","product design","industrial design"]},{"n":"Coding","f":"tech","d":"Bengaluru, Karnataka","o":"Tallinn, Estonia","a":["code","coding","coder","programming","programmer","software","python","javascript","web design","build app","make app","build website","make website","app development","game design","make game","make video game","game development"]},{"n":"AI and robotics","f":"tech","d":"Bengaluru, Karnataka","o":"Tokyo, Japan","a":["=ai","artificial intelligence","machine learning","robot","robots","robotics","electronics","arduino","data science"]},{"n":"Starting a business","f":"mind","d":"Bengaluru, Karnataka","o":"Lisbon, Portugal","a":["start business","run business","entrepreneur","entrepreneurship","startup","start up","start company","build company","open shop","marketing","=sales","=selling"]},{"n":"Investing basics","f":"mind","d":"Mumbai, Maharashtra","o":"Edinburgh, Scotland","a":["invest","investing","stock market","stocks","trading","finance","money management"]},{"n":"Running a cafe or homestay","f":"mind","d":"Wayanad, Kerala","o":"Tuscany, Italy","a":["run cafe","open cafe","=cafe","open restaurant","run restaurant","run hotel","hospitality","homestay","run homestay","open homestay","bed and breakfast","hotel management"]},{"n":"Teaching","f":"mind","d":"Ladakh","o":"Finland","a":["=teach","teach children","teach kids","become teacher","teaching","montessori","pedagogy"]},{"n":"Public speaking","f":"mind","d":"Mumbai, Maharashtra","o":"Athens, Greece","a":["public speaking","speak public","speak confidently","speaking confidently","speak in public","give speech","speech","debate","debating","oratory","orator","presentation","presentation skills","confidence speaking","stage fear","stage fright"]},{"n":"Negotiation","f":"mind","d":"Delhi","o":"Marrakech, Morocco","a":["negotiate","negotiation","negotiating","bargain","bargaining","haggle","haggling","persuasion"]},{"n":"Leadership","f":"mind","d":"Leh, Ladakh","o":"Iceland","a":["leadership","=lead","leading people","team building","management skills"]},{"n":"Podcasting and radio","f":"stage","d":"Mumbai, Maharashtra","o":"London, England","a":["podcast","podcasting","radio","voice over","voiceover","dubbing"]},{"n":"Acting","f":"stage","d":"Kozhikode, Kerala","o":"London, England","a":["act","acting","=actor","=actress","actors","theatre","theater","drama","play stage","improv","improvisation theatre","mime","natakam","nadakam","natak","musical theatre","cosplay"]},{"n":"Koodiyattam","f":"stage","d":"Cheruthuruthy, Kerala","o":"","a":["koodiyattam","kutiyattam","chakyar koothu","koothu","nangiar koothu"]},{"n":"Commedia and mask theatre","f":"stage","d":"","o":"Venice, Italy","a":["commedia","mask theatre","noh","kabuki"]},{"n":"Stand-up comedy","f":"stage","d":"Mumbai, Maharashtra","o":"Edinburgh, Scotland","a":["comedy","comedian","stand up comedy","standup","standup comedy","be funny","make people laugh","tell jokes","jokes"]},{"n":"Storytelling","f":"stage","d":"Jaipur, Rajasthan","o":"Marrakech, Morocco","a":["storytelling","story telling","storyteller","tell stories","tell story","dastangoi","kathaprasangam","katha"]},{"n":"Magic","f":"stage","d":"Thiruvananthapuram, Kerala","o":"Las Vegas, USA","a":["magic","magician","magic tricks","card tricks","illusion","illusionist","jadoo","mentalism","hypnosis"]},{"n":"Cocktails","f":"drink","d":"Goa","o":"Havana, Cuba","a":["cocktail","cocktails","bartend","bartender","bartending","mixology","mixologist","mocktail"]},{"n":"Beer brewing","f":"drink","d":"Bengaluru, Karnataka","o":"Brussels, Belgium","a":["beer","brew","brewing","brewery","brew beer","craft beer","homebrew","cider","mead"]},{"n":"Whisky","f":"drink","d":"Goa","o":"Islay, Scotland","a":["whisky","whiskey","single malt","scotch","distilling","distillery","distil","distill"]},{"n":"Feni, tequila and other spirits","f":"drink","d":"Goa","o":"Oaxaca, Mexico","a":["=rum","feni","tequila","mezcal","vodka","=gin"]},{"n":"Toddy tapping","f":"drink","d":"Alappuzha, Kerala","o":"","a":["toddy","toddy tapping","kallu","palm wine","neera"]},{"n":"Sake","f":"drink","d":"","o":"Niigata, Japan","a":["sake","shochu"]},{"n":"Barbecue and fire cooking","f":"food","d":"Hyderabad, Telangana","o":"Buenos Aires, Argentina","a":["barbecue","barbeque","bbq","grill","grilling","asado","open fire cooking","cook fire","smoke meat","smoked meat","tandoor","kebab","kebabs","kabab"]},{"n":"Vegan cooking","f":"food","d":"Auroville, Tamil Nadu","o":"Chiang Mai, Thailand","a":["vegan","vegan food","vegetarian","vegetarian cooking","plant based","healthy food","healthy cooking","eat healthy","cook healthy","nutrition"]},{"n":"Street food","f":"food","d":"Delhi","o":"Bangkok, Thailand","a":["street food","chaat","pani puri","vada pav","golgappa"]},{"n":"Seafood","f":"food","d":"Kochi, Kerala","o":"Galicia, Spain","a":["seafood","cook fish","fish curry","meen curry","prawns","crab","lobster","shellfish","oyster","oysters"]},{"n":"Dosa and idli","f":"food","d":"Udupi, Karnataka","o":"","a":["dosa","idli","vada","sambar","dosha","uttapam","chutney","udupi food"]},{"n":"Indian breads","f":"food","d":"Amritsar, Punjab","o":"","a":["roti","chapati","naan","paratha","parotta","porotta","kulcha","bhatura"]},{"n":"Indian sweets","f":"food","d":"Kolkata, West Bengal","o":"","a":["mithai","indian sweets","rasgulla","rosogolla","gulab jamun","jalebi","halwa","ladoo","mysore pak"]},{"n":"Desserts","f":"food","d":"Pondicherry","o":"Vienna, Austria","a":["dessert","desserts","confectionery","sweets","candy","pudding"]},{"n":"Curry","f":"food","d":"Kochi, Kerala","o":"Chiang Mai, Thailand","a":["curry","curries","cook curry","butter chicken","dal"]},{"n":"Ramen and noodles","f":"food","d":"Shillong, Meghalaya","o":"Fukuoka, Japan","a":["ramen","noodle","noodles","udon","soba","pho"]},{"n":"Dumplings","f":"food","d":"Darjeeling, West Bengal","o":"Xi'an, China","a":["dumpling","dumplings","momo","momos","dim sum","gyoza","dimsum"]},{"n":"Tacos","f":"food","d":"","o":"Oaxaca, Mexico","a":["taco","tacos","tortilla","mole sauce","salsa making","guacamole"]},{"n":"Paella and tapas","f":"food","d":"","o":"Valencia, Spain","a":["paella","tapas"]},{"n":"Butchery and charcuterie","f":"food","d":"Nagaland","o":"Parma, Italy","a":["butcher","butchery","charcuterie","sausage","ham curing","jamon","salami"]},{"n":"Food styling and writing","f":"food","d":"Mumbai, Maharashtra","o":"Copenhagen, Denmark","a":["food styling","food photography","food writing","food blog","food critic"]},{"n":"Volunteering","f":"mind","d":"Ladakh","o":"Nepal","a":["volunteer","volunteering","social work","help people","=ngo","teach village"]},{"n":"First aid","f":"mind","d":"Kochi, Kerala","o":"Queenstown, New Zealand","a":["first aid","=cpr","save life","save lives"]},{"n":"Astrology and tarot","f":"mind","d":"Kottayam, Kerala","o":"Istanbul, Turkey","a":["astrology","astrologer","tarot","palmistry","horoscope","jyotish","jyotisham","numerology","birth chart"]},{"n":"Sign language","f":"language","d":"Indore, Madhya Pradesh","o":"London, England","a":["sign language","=isl","=asl"]},{"n":"Memory training","f":"mind","d":"Chennai, Tamil Nadu","o":"Cambridge, England","a":["memory"]},{"n":"Puzzles and Rubik's cube","f":"mind","d":"Chennai, Tamil Nadu","o":"Cambridge, England","a":["rubik","rubiks cube","puzzles","crossword","sudoku"]},{"n":"Vedic maths","f":"mind","d":"Puri, Odisha","o":"","a":["mental maths","vedic maths","abacus"]},{"n":"Board and card games","f":"mind","d":"Kolkata, West Bengal","o":"Essen, Germany","a":["bridge game","play bridge","board games","card games","carrom","poker","backgammon","=go game","mahjong"]},{"n":"Mathematics","f":"mind","d":"Irinjalakuda, Kerala","o":"Cambridge, England","a":["maths","math","mathematics","physics","science","chemistry"]},{"n":"Travel and slow walking","f":"mind","d":"Kerala, India","o":"Santiago de Compostela, Spain","a":["travel","travelling","traveling","solo travel","walk","walking","walker","pilgrimage","explore world"]},{"n":"Block printing and dyeing","f":"craft","d":"Bagru, Rajasthan","o":"Oaxaca, Mexico","a":["block print","block printing","block printer","natural dye","natural dyeing","dye","dyeing","ajrakh","sanganeri"]},{"n":"Silat","f":"martial","d":"","o":"Penang, Malaysia","a":["silat","pencak silat"]},{"n":"Dancehall and Afrobeats","f":"dance","d":"","o":"Lagos, Nigeria","a":["dancehall","afrobeats","afro dance","reggaeton","twerk"]},{"n":"Lavani","f":"dance","d":"Pune, Maharashtra","o":"","a":["lavani"]},{"n":"Lambadi","f":"dance","d":"Warangal, Telangana","o":"","a":["lambadi"]},{"n":"Ottamthullal","f":"stage","d":"Ambalapuzha, Kerala","o":"","a":["ottamthullal","thullal"]},{"n":"Yakshagana","f":"stage","d":"Udupi, Karnataka","o":"","a":["yakshagana"]},{"n":"Baul singing","f":"music","d":"Santiniketan, West Bengal","o":"","a":["baul","baul singing","rabindra sangeet","nazrul geeti"]},{"n":"Motorsport","f":"adventure","d":"Chennai, Tamil Nadu","o":"Silverstone, England","a":["formula one","=f1","motorsport"]},{"n":"Snooker and pool","f":"sport","d":"Mumbai, Maharashtra","o":"Sheffield, England","a":["billiards","snooker","pool table"]},{"n":"Darts","f":"sport","d":"Mumbai, Maharashtra","o":"London, England","a":["darts"]},{"n":"Bowling","f":"sport","d":"Bengaluru, Karnataka","o":"Milwaukee, USA","a":["bowling","bowling alley","ten pin"]},{"n":"Map reading","f":"adventure","d":"Coorg, Karnataka","o":"Dartmoor, England","a":["navigation","compass","map reading","orienteering","geocaching"]},{"n":"Home repair","f":"mind","d":"Kochi, Kerala","o":"Copenhagen, Denmark","a":["housekeeping","declutter","plumbing","electrician","home repair","=paint house"]},{"n":"Cakes","f":"food","d":"Pondicherry","o":"Vienna, Austria","a":["cake","cakes","cupcake","cupcakes","cookie","cookies","wedding cake","decorate cake","cake decorating"]},{"n":"Pastry","f":"food","d":"Pondicherry","o":"Paris, France","a":["pastry","pastries","croissant","viennoiserie","patisserie","macaron","macaroon","tart","eclair","french pastry"]},{"n":"The ukulele","f":"music","d":"Goa","o":"Hawaii, USA","a":["ukulele"]},{"n":"The banjo","f":"music","d":"Shillong, Meghalaya","o":"Asheville, USA","a":["banjo","bluegrass"]},{"n":"The cello","f":"music","d":"Mumbai, Maharashtra","o":"Vienna, Austria","a":["cello","cellist","double bass","viola"]},{"n":"The trumpet","f":"music","d":"Mumbai, Maharashtra","o":"New Orleans, USA","a":["trumpet","trombone","brass band"]},{"n":"The clarinet","f":"music","d":"Mumbai, Maharashtra","o":"Budapest, Hungary","a":["clarinet","oboe"]},{"n":"The accordion","f":"music","d":"Kolkata, West Bengal","o":"Paris, France","a":["accordion"]},{"n":"Jazz","f":"music","d":"Kolkata, West Bengal","o":"New Orleans, USA","a":["jazz","jazz music"]},{"n":"Snowboarding","f":"sport","d":"Gulmarg, Kashmir","o":"Niseko, Japan","a":["snowboard","snowboarding"]},{"n":"Shoemaking","f":"craft","d":"Kolhapur, Maharashtra","o":"Florence, Italy","a":["shoemaking","make shoes","make shoe","shoemaker","cobbler","kolhapuri","make sandals"]},{"n":"Bachata","f":"dance","d":"","o":"Santo Domingo, Dominican Republic","a":["bachata","merengue"]},{"n":"Cha cha","f":"dance","d":"","o":"Havana, Cuba","a":["cha cha","cha cha cha"]},{"n":"Paddleboarding","f":"water","d":"Varkala, Kerala","o":"Gili Islands, Indonesia","a":["paddleboard","paddle board","paddleboarding","stand up paddle","=sup"]},{"n":"Mehndi","f":"style","d":"Jaipur, Rajasthan","o":"Marrakech, Morocco","a":["mehndi","henna","mehendi","mylanchi"]},{"n":"Squash","f":"sport","d":"Chennai, Tamil Nadu","o":"Cairo, Egypt","a":["squash"]},{"n":"Pickleball and padel","f":"sport","d":"Mumbai, Maharashtra","o":"Madrid, Spain","a":["pickleball","padel","racket sport"]},{"n":"Make-up","f":"style","d":"Mumbai, Maharashtra","o":"Paris, France","a":["makeup","make up","makeup artist","make up artist","mua","do makeup","cosmetics","contouring","lipstick","eyeliner","face painting"]},{"n":"Bridal make-up","f":"style","d":"Kochi, Kerala","o":"Istanbul, Turkey","a":["bridal makeup","bridal make up","bridal","wedding makeup","wedding make up"]},{"n":"Special effects make-up","f":"style","d":"Hyderabad, Telangana","o":"London, England","a":["sfx makeup","sfx","special effects makeup","special effects make up","prosthetics","prosthetic makeup","horror makeup","film makeup"]},{"n":"Theatre and Kathakali make-up","f":"style","d":"Cheruthuruthy, Kerala","o":"","a":["chutti","kathakali makeup","kathakali make up","stage makeup","theatre makeup"]},{"n":"Hairdressing","f":"style","d":"Mumbai, Maharashtra","o":"London, England","a":["hairdressing","hairdresser","hair styling","hairstyling","hair stylist","=hair","cut hair","haircut","hairstyle","hair colour","hair color","salon"]},{"n":"Braiding","f":"style","d":"Goa","o":"Accra, Ghana","a":["braid","braiding","braids","hair braiding","cornrows","dreadlocks","locs"]},{"n":"Barbering","f":"style","d":"Mumbai, Maharashtra","o":"Istanbul, Turkey","a":["barber","barbering","shave","shaving","beard","beard styling","fade haircut"]},{"n":"Nail art","f":"style","d":"Mumbai, Maharashtra","o":"Seoul, South Korea","a":["=nail","=nails","nail art","manicure","pedicure"]},{"n":"Skincare","f":"style","d":"Kochi, Kerala","o":"Seoul, South Korea","a":["skincare","skin care","facial","beautician","beauty therapy","k beauty","make cosmetics","natural skincare"]},{"n":"Personal styling","f":"style","d":"Mumbai, Maharashtra","o":"Milan, Italy","a":["styling","stylist","personal styling","dress better","dress well","wardrobe","image consulting"]},{"n":"Saree draping","f":"style","d":"Kanchipuram, Tamil Nadu","o":"","a":["saree draping","sari draping","drape saree","drape sari","wear saree","wear sari","turban tying","tie turban"]},{"n":"Modelling","f":"style","d":"Mumbai, Maharashtra","o":"Milan, Italy","a":["modelling","modeling","catwalk","ramp walk","runway"]},{"n":"Costume design","f":"style","d":"Mumbai, Maharashtra","o":"Venice, Italy","a":["costume","costumes","costume design","costume designer","cosplay costume"]},{"n":"Grooming and etiquette","f":"style","d":"Dehradun, Uttarakhand","o":"Switzerland","a":["grooming","etiquette","table manners","finishing school","manners","poise","posture"]},{"n":"Founders and startups","f":"inspire","d":"Bengaluru, Karnataka","o":"Tallinn, Estonia","a":["startup visit","startup visits","founder trip","founders trip","founders","meet founders","visit startups","silicon valley","innovation trip"]},{"n":"Buildings that move you","f":"inspire","d":"Ahmedabad, Gujarat","o":"Barcelona, Spain","a":["architecture tour","architecture trip","see architecture","great buildings","beautiful buildings"]},{"n":"Schools that do it differently","f":"inspire","d":"Ladakh","o":"Finland","a":["school visit","school visits","see schools","education trip","visit schools","alternative schools","alternative education"]},{"n":"Art and museums","f":"inspire","d":"Kochi, Kerala","o":"Florence, Italy","a":["museum","museums","gallery","galleries","art trip","biennale","exhibition"]},{"n":"Festivals","f":"inspire","d":"Thrissur, Kerala","o":"Rio de Janeiro, Brazil","a":["festival","festivals","pooram","carnival","holi","diwali"]},{"n":"Film and story places","f":"inspire","d":"Hyderabad, Telangana","o":"New Zealand","a":["film locations","movie locations","film sets","film tour"]},{"n":"Books and writers","f":"inspire","d":"Kolkata, West Bengal","o":"Edinburgh, Scotland","a":["literary","literary trip","book towns","bookshops","literature festival","writers homes"]},{"n":"Villages that work","f":"inspire","d":"Mawlynnong, Meghalaya","o":"Ikaria, Greece","a":["village stay","model village","community living","commune","intentional community","ecovillage"]},{"n":"Living lightly","f":"inspire","d":"Sikkim","o":"Costa Rica","a":["sustainability","sustainable","green living","climate","climate change","zero waste","eco trip"]},{"n":"People who changed things","f":"inspire","d":"Wardha, Maharashtra","o":"Cape Town, South Africa","a":["social change","changemakers","social impact","activism","activist","gandhi","mandela","social entrepreneurship"]},{"n":"Space and science","f":"inspire","d":"Thiruvananthapuram, Kerala","o":"Geneva, Switzerland","a":["space","space trip","rocket","rockets","rocket launch","=isro","=nasa","=cern","astronaut","science trip"]},{"n":"Sacred places","f":"inspire","d":"Varanasi, Uttar Pradesh","o":"Kyoto, Japan","a":["sacred places","temple trip","temples","monastery","monasteries","monk","monks","faith journey","holy places"]},{"n":"Women who lead","f":"inspire","d":"Kudumbashree villages, Kerala","o":"Reykjavik, Iceland","a":["women leaders","women leadership","women who lead","women entrepreneurs"]},{"n":"Cities of the future","f":"inspire","d":"Chandigarh","o":"Singapore","a":["smart city","smart cities","urban planning","city planning","future cities","public transport"]},{"n":"Music cities","f":"inspire","d":"Shillong, Meghalaya","o":"Memphis, USA","a":["music trip","music city","music cities","music festival","concert trip","live music"]},{"n":"Sport's great places","f":"inspire","d":"Kolkata, West Bengal","o":"Olympia, Greece","a":["sports trip","stadium","stadiums","olympics","football trip","cricket trip"]},{"n":"Craft villages","f":"inspire","d":"Raghurajpur, Odisha","o":"Kyoto, Japan","a":["craft village","craft villages","artisan villages","meet artisans","see craft"]},{"n":"Farms and food heroes","f":"inspire","d":"Araku, Andhra Pradesh","o":"San Sebastian, Spain","a":["food trip","food tour","food trail","culinary trip","farm to table","meet farmers"]},{"n":"Open water diver","f":"cert","d":"Andaman Islands","o":"Koh Tao, Thailand","a":["open water diver","padi","scuba certification","scuba certificate","diving licence","diving license","dive certification"]},{"n":"Yoga teacher training","f":"cert","d":"Rishikesh, Uttarakhand","o":"Bali, Indonesia","a":["yoga teacher","yoga teacher training","yoga ttc","=ttc","200 hour yoga","yoga certification","yoga instructor"]},{"n":"WSET wine award","f":"cert","d":"Mumbai, Maharashtra","o":"London, England","a":["wset","wine certification","wine certificate","sommelier certification"]},{"n":"Barista certificate","f":"cert","d":"Bengaluru, Karnataka","o":"Melbourne, Australia","a":["barista certification","barista certificate","=sca"]},{"n":"Competent Crew sailing","f":"cert","d":"","o":"Solent, England","a":["competent crew","=rya","sailing licence","sailing license","sailing certificate","sailing certification"]},{"n":"Mountaineer training","f":"cert","d":"Uttarkashi, Uttarakhand","o":"","a":["=bmc","=nim","mountaineer training","mountaineering training","mountaineering certificate","mountaineering certification"]},{"n":"Drone pilot certificate","f":"cert","d":"Bengaluru, Karnataka","o":"","a":["drone pilot","drone licence","drone license","remote pilot","drone certificate","drone certification"]},{"n":"Wilderness first responder","f":"cert","d":"","o":"Kathmandu, Nepal","a":["wilderness first responder","=wfr","wilderness medicine","wilderness first aid"]},{"n":"Freediver certificate","f":"cert","d":"","o":"Dahab, Egypt","a":["freediving certification","freediving certificate"]},{"n":"Paragliding pilot","f":"cert","d":"Bir, Himachal Pradesh","o":"Pokhara, Nepal","a":["paragliding pilot","paragliding licence","paragliding license","paragliding certificate","solo paragliding"]},{"n":"Skydiving licence","f":"cert","d":"","o":"Empuriabrava, Spain","a":["skydiving licence","skydiving license","skydiving certificate","accelerated freefall"]},{"n":"Surf instructor","f":"cert","d":"","o":"Bali, Indonesia","a":["surf instructor","surfing instructor","surf certification","surf coach"]},{"n":"Language exam","f":"cert","d":"Delhi","o":"Salamanca, Spain","a":["language exam","language certificate","=dele","=delf","=jlpt","=ielts","=toefl","goethe exam","language certification"]},{"n":"Teaching English","f":"cert","d":"Delhi","o":"London, England","a":["=celta","=tefl","=tesol","teaching english","english teacher"]},{"n":"Massage certificate","f":"cert","d":"Kochi, Kerala","o":"Chiang Mai, Thailand","a":["massage certificate","massage certification","massage therapist"]},{"n":"Permaculture design certificate","f":"cert","d":"Auroville, Tamil Nadu","o":"Byron Bay, Australia","a":["permaculture design","=pdc","permaculture certificate"]},{"n":"Private pilot licence","f":"cert","d":"Baramati, Maharashtra","o":"Arizona, USA","a":["private pilot","=ppl","pilot licence","pilot license","flying licence","flying license"]},{"n":"Lifeguard","f":"cert","d":"Goa","o":"Sydney, Australia","a":["lifeguard","lifesaving","lifeguard certificate"]},{"n":"First aid certificate","f":"cert","d":"Kochi, Kerala","o":"London, England","a":["first aid certificate","first aid certification"]},{"n":"Gemmology","f":"cert","d":"Jaipur, Rajasthan","o":"Antwerp, Belgium","a":["gemmology","gemology","gemmologist","gemologist","diamond grading"]},{"n":"Make-up diploma","f":"cert","d":"Mumbai, Maharashtra","o":"London, England","a":["makeup diploma","makeup certification","makeup certificate","beauty diploma","beauty certification"]},{"n":"Thai massage","f":"wellness","d":"","o":"Chiang Mai, Thailand","a":["thai massage","nuad thai"]}],"groups":[{"n":"Dance","q":"Which dance is calling you?","o":["Classical dance","Bharatanatyam","Kathak","Mohiniyattam","Kathakali","Bhangra","Garba","Bollywood dance","Salsa","Tango","Flamenco","Hip hop dance","Ballet","Contemporary dance","Swing dance","Samba","Belly dance","Ballroom dance"],"a":["dance","dancing","dancer","dances","nritya","nrityam","naach","nach","nachna","nritham","dance form","choreography","choreographer","move to music","नृत्य","नाच","नाचना","डांस","നൃത്തം","ഡാൻസ്","நடனம்"]},{"n":"Indian classical dance","q":"Which classical form?","o":["Bharatanatyam","Mohiniyattam","Kathakali","Kathak","Odissi","Kuchipudi","Manipuri dance","Sattriya","Koodiyattam"],"a":["classical dance form","indian classical dance forms","indian dance","indian dances"]},{"n":"Folk dance","q":"Which folk dance?","o":["Bhangra","Garba","Ghoomar","Thiruvathira","Theyyam","Chhau","Irish dance","Hula","Balinese dance"],"a":["folk dance","folk dancing","traditional dance","tribal dance"]},{"n":"Couple dancing","q":"Which dance for two?","o":["Tango","Salsa","Ballroom dance","Swing dance","Kizomba","Wedding dance"],"a":["couple dance","couple dancing","partner dance","partner dancing","dance with wife","dance with husband","dance with partner"]},{"n":"Music","q":"What do you want to play?","o":["Singing","The guitar","The piano","The tabla","The sitar","The flute","The violin","Chenda","The drums","Indian music","The veena","Songwriting","DJing and electronic music","Fado and guitar","The djembe","The saxophone"],"a":["music","musical","musician","instrument","musical instrument","play instrument","play music","sangeet","sangeetam","sangeetham","gaana bajana","band","play something","संगीत","സംഗീതം","இசை"]},{"n":"Drumming","q":"Which drum?","o":["Chenda","The tabla","The drums","The mridangam","The djembe"],"a":["drum circle","rhythm","beats"]},{"n":"Martial arts","q":"Which way of fighting?","o":["Kalaripayattu","Muay Thai","Karate","Boxing","Brazilian jiu jitsu","Judo","Kung fu","Taekwondo","Silambam","Wrestling","Capoeira","Tai chi","Sword fighting","Self defence"],"a":["martial art","martial arts","fight","fighting","fighter","combat","combat sport","yudh kala","ayodhana kala","adimurai","मार्शल आर्ट"]},{"n":"Cooking","q":"Whose kitchen do you want to stand in?","o":["Kerala sadya","Biryani","Thai cooking","Pasta","Sushi","Bread","Pizza","Street food","Seafood","Dosa and idli","Curry","Indian sweets","Spices","Fermenting","Barbecue and fire cooking","Vegan cooking","Chocolate","Cheese"],"a":["cook","cooking","chef","culinary","food","foods","cuisine","recipe","recipes","kitchen","dish","dishes","meal","meals","khana","khana banana","khana pakana","rasoi","pachakam","paachakam","samayal","make dinner","make food","cook food","cook dish","cook something","gastronomy","foodie","खाना","खाना बनाना","പാചകം","சமையல்"]},{"n":"Baking and sweets","q":"What comes out of the oven?","o":["Bread","Cakes","Pastry","Desserts","Chocolate","Gelato","Indian sweets"],"a":["bake","baker","baking","sweet things","something sweet","bake sweets"]},{"n":"Drinks","q":"What are you pouring?","o":["Coffee","Tea","Wine making","Cocktails","Beer brewing","Whisky","Toddy tapping","Sake"],"a":["drink","drinks","beverage","beverages","alcohol","spirits","liquor"]},{"n":"Art","q":"What do you want to make?","o":["Drawing","Watercolour","Oil painting","Mural painting","Madhubani painting","Miniature painting","Pottery","Sculpture","Printmaking","Calligraphy","Street art","Photography","Thangka painting"],"a":["art","arts","artist","artistic","fine art","fine arts","kala","chitrakala","कला","കല"]},{"n":"Painting","q":"What kind of painting?","o":["Watercolour","Oil painting","Mural painting","Madhubani painting","Miniature painting","Tanjore painting","Thangka painting","Pattachitra","Warli and Gond art","Street art"],"a":["paint","painting","painter","paintings","chitram","chitra","chitrakari","pentil","colours","colors","चित्रकला","ചിത്രരചന","indian painting","traditional painting","folk art","folk painting"]},{"n":"Craft","q":"What should your hands make?","o":["Pottery","Woodwork","Weaving","Leatherwork","Jewellery","Glassblowing","Block printing and dyeing","Embroidery","Basket weaving","Blacksmithing","Papermaking","Bronze casting","Stone carving","Candle making","Soap making","Knitting and crochet"],"a":["with hands","use hands","work hands","using hands","something hands","craft","crafts","handicraft","handicrafts","handcraft","handmade","artisan","artisans","make things","make something","making things","build something","build things","create something","create things","=diy","hastakala","karigari"]},{"n":"Fabric and thread","q":"Loom, needle or dye?","o":["Weaving","Embroidery","Sewing and tailoring","Batik","Knitting and crochet","Carpet making","Kalamkari","Fashion design"],"a":["cloth","clothes","thread","garment","garments","saree","sari","sarees"]},{"n":"Carving and sculpture","q":"Which material?","o":["Stone carving","Woodwork","Bronze casting","Sculpture","Pottery"],"a":["carve","carving","carver","statue","statues","idol making"]},{"n":"Metalwork","q":"Fine or heavy?","o":["Blacksmithing","Jewellery","Bronze casting"],"a":["metal","metals","iron","steel","copper","brass"]},{"n":"Printing","q":"Which kind of print?","o":["Printmaking","Block printing and dyeing","Batik"],"a":["print","printing"]},{"n":"Water","q":"How do you want to meet the water?","o":["Swimming","Surfing","Scuba diving","Kayaking","Sailing","Freediving","Snorkelling","Kitesurfing","Rafting","Fishing","Snake boat rowing"],"a":["water","water sport","water sports","watersport","watersports","sea","ocean","beach","river","backwater","backwaters","lake","island","boat","boats","boating","ship","वाटर"]},{"n":"Sport","q":"Which game?","o":["Football","Cricket","Tennis","Badminton","Swimming","Running","Cycling","Climbing","Golf","Volleyball","Boxing","Yoga","Kabaddi","Skateboarding"],"a":["sport","sports","sporty","athlete","athletic","athletics","play game","khel","kayikam","ball game","खेल"]},{"n":"Fitness","q":"What would make you want to move?","o":["Yoga","Strength training","Muay Thai","Kalaripayattu","Trekking","Swimming","Running","Pilates","Surfing","Classical dance"],"a":["fit","fitness","exercise","workout","work out","gym","lose weight","weight loss","get shape","get in shape","health","healthy","stronger","body"]},{"n":"Adventure","q":"What kind of brave?","o":["Trekking","Paragliding","Scuba diving","Climbing","Motorcycling","Skydiving","Rafting","Wilderness survival","Caving","Skiing","Bungee jumping","Horse riding"],"a":["adventure","adventures","adventurous","thrill","thrilling","adrenaline","extreme","extreme sport","extreme sports","outdoors","outdoor","something crazy","something wild","explore","exploring"]},{"n":"Flying","q":"How do you want to leave the ground?","o":["Paragliding","Hot air ballooning","Flying a plane","Skydiving","Drone flying","Kite making and flying"],"a":["fly","flying","flight","sky","parakkan"]},{"n":"Snow","q":"What will you do on snow?","o":["Skiing","Snowboarding","Trekking","Dog sledding","Ice skating"],"a":["winter","winter sport","winter sports","ice"]},{"n":"Riding","q":"Riding what?","o":["Horse riding","Motorcycling","Cycling","Surfing"],"a":["ride","riding","rider","=bike","=bikes","biking"]},{"n":"Nature","q":"What do you want to know better?","o":["Birdwatching","Wildlife tracking","Farming","Gardening","Foraging","Stargazing","Beekeeping","Marine conservation","Trekking"],"a":["nature","natural world","forest","forests","environment","ecology","conservation","animal","animals","trees","countryside","village life","rural","prakriti","प्रकृति"]},{"n":"Growing things","q":"A field, a garden or a hive?","o":["Farming","Gardening","Beekeeping","Coffee","Tea","Spices","Olive oil"],"a":["grow","growing","grow things","plant","planting","soil","self sufficient","sustainable living","off grid"]},{"n":"Calm","q":"What helps you go quiet?","o":["Yoga","Meditation","Ikebana","Tai chi","Pottery","Calligraphy","Breathwork","Fishing","Stargazing"],"a":["calm","peace","peaceful","relax","relaxing","relaxation","stress","stressed","burnout","burnt out","anxiety","anxious","spiritual","spirituality","wellness","wellbeing","retreat","slow living","disconnect","digital detox","healing","heal","detox","shanti"]},{"n":"Language","q":"Which language?","o":["Spanish","Japanese","French","Italian","Hindi","Malayalam","Tamil","Portuguese","Arabic","Korean","German","Greek","Sign language"],"a":["language","languages","new language","another language","foreign language","linguistics","=speak","=speaking","bhasha","basha","polyglot","भाषा","ഭാഷ"]},{"n":"Performing","q":"Which stage is yours?","o":["Acting","Stand-up comedy","Singing","Classical dance","Storytelling","Puppetry","Magic","Kathakali","Circus skills","Filmmaking"],"a":["perform","performing","performer","performance","performing art","performing arts","stage","entertain","entertainer"]},{"n":"Kerala traditions","q":"Which one draws you in?","o":["Kathakali","Kalaripayattu","Mohiniyattam","Chenda","Theyyam","Koodiyattam","Mural painting","Kerala sadya","Snake boat rowing","Ayurveda","Boat building"],"a":["kerala tradition","kerala traditions","kerala art","kerala arts","kerala art form","kerala culture","kerala art forms"]},{"n":"Indian traditions","q":"Which one draws you in?","o":["Classical dance","Indian music","Yoga","Block printing and dyeing","Miniature painting","Kalaripayattu","Pottery","Weaving","Chanting and Sanskrit","Bronze casting"],"a":["indian culture","indian art","indian arts","indian tradition","indian traditions","indian craft","indian crafts","traditional art","traditional arts","tradition","culture","roots"]},{"n":"Something creative","q":"Where does your mind wander?","o":["Photography","Writing","Drawing","Pottery","Filmmaking","Songwriting","Watercolour","Woodwork","Perfume"],"a":["creative","creativity","create","creator","imagination","design","designer","designing"]},{"n":"Stories","q":"How will you tell it?","o":["Writing","Storytelling","Filmmaking","Photography","Acting","Podcasting and radio"],"a":["story","stories","kadha","kahani","kavitha","literature","shayari"]},{"n":"Work and ideas","q":"What would help most?","o":["Public speaking","Starting a business","Coding","Graphic design","Running a cafe or homestay","Negotiation","Leadership"],"a":["business","career","job","office","professional skill","new career","change career","tech","technology","computer","computers"]},{"n":"Style and beauty","q":"What do you want to be good at?","o":["Make-up","Hairdressing","Bridal make-up","Special effects make-up","Nail art","Skincare","Barbering","Personal styling","Fashion design","Saree draping","Mehndi","Modelling","Costume design","Tattooing"],"a":["beauty","beautiful look","look good","style","stylish","fashion","glamour","makeover","personal care","parlour","parlor","beauty parlour","sringaram","soundaryam"]},{"n":"Inspiration","q":"What do you want to be moved by?","o":["Founders and startups","People who changed things","Art and museums","Buildings that move you","Schools that do it differently","Villages that work","Living lightly","Festivals","Space and science","Women who lead","Craft villages","Farms and food heroes","Books and writers","Sacred places","Cities of the future"],"a":["inspire","inspiration","inspirational","inspired","motivation","motivate","motivated","inspiration trip","inspiration trips","learning journey","learning journeys","exposure trip","exposure visit","study tour","field trip","study trip","see how others do it","new ideas","open my mind","open mind","new perspective","perspective","feel alive","stuck","feeling stuck","find purpose","purpose","meaning","prerna","prachodanam"]},{"n":"Get certified","q":"Which one do you want on the wall?","o":["Open water diver","Yoga teacher training","WSET wine award","Barista certificate","Paragliding pilot","Drone pilot certificate","Mountaineer training","Wilderness first responder","Competent Crew sailing","Freediver certificate","Teaching English","Language exam","Massage certificate","Permaculture design certificate","Lifeguard","First aid certificate","Gemmology","Make-up diploma","Private pilot licence"],"a":["certificate","certificates","certification","certifications","certified","qualification","qualifications","qualified","diploma","diplomas","licence","license","accredited","accreditation","credential","credentials","get certified","pramanpatra"]}],"cui":[{"n":"Italian","p":"Bologna, Italy","a":["italian"]},{"n":"French","p":"Lyon, France","a":["french"]},{"n":"Japanese","p":"Osaka, Japan","a":["japanese"]},{"n":"Chinese","p":"Chengdu, China","a":["chinese","sichuan","szechuan","cantonese"]},{"n":"Korean","p":"Jeonju, South Korea","a":["korean"]},{"n":"Vietnamese","p":"Hoi An, Vietnam","a":["vietnamese"]},{"n":"Indonesian","p":"Ubud, Bali","a":["indonesian","balinese"]},{"n":"Malaysian","p":"Penang, Malaysia","a":["malaysian","nyonya","peranakan"]},{"n":"Singaporean","p":"Singapore","a":["singaporean"]},{"n":"Sri Lankan","p":"Galle, Sri Lanka","a":["sri lankan"]},{"n":"Mexican","p":"Oaxaca, Mexico","a":["mexican"]},{"n":"Peruvian","p":"Lima, Peru","a":["peruvian"]},{"n":"Spanish","p":"San Sebastian, Spain","a":["spanish","basque"]},{"n":"Portuguese","p":"Porto, Portugal","a":["portuguese"]},{"n":"Greek","p":"Crete, Greece","a":["greek"]},{"n":"Turkish","p":"Gaziantep, Turkey","a":["turkish"]},{"n":"Lebanese","p":"Beirut, Lebanon","a":["lebanese","middle eastern","arabic","arab"]},{"n":"Moroccan","p":"Fez, Morocco","a":["moroccan"]},{"n":"Ethiopian","p":"Addis Ababa, Ethiopia","a":["ethiopian"]},{"n":"Persian","p":"Isfahan, Iran","a":["persian","iranian"]},{"n":"Georgian","p":"Tbilisi, Georgia","a":["georgian"]},{"n":"German","p":"Bavaria, Germany","a":["german"]},{"n":"British","p":"Cornwall, England","a":["british","english"]},{"n":"American","p":"New Orleans, USA","a":["american","cajun","creole","southern"]},{"n":"Mediterranean","p":"Crete, Greece","a":["mediterranean"]},{"n":"Nepali","p":"Kathmandu, Nepal","a":["nepali","nepalese"]},{"n":"Burmese","p":"Yangon, Myanmar","a":["burmese"]},{"n":"Continental","p":"Lyon, France","a":["continental","european"]},{"n":"Asian","p":"Penang, Malaysia","a":["asian"]},{"n":"Indian","p":"Delhi","a":["indian","desi"]},{"n":"North Indian","p":"Delhi","a":["north indian"]},{"n":"South Indian","p":"Chennai, Tamil Nadu","a":["south indian"]},{"n":"Punjabi","p":"Amritsar, Punjab","a":["punjabi"]},{"n":"Bengali","p":"Kolkata, West Bengal","a":["bengali"]},{"n":"Tamil","p":"Madurai, Tamil Nadu","a":["tamil","chettinad","chettinadu"]},{"n":"Goan","p":"Goa","a":["goan"]},{"n":"Gujarati","p":"Ahmedabad, Gujarat","a":["gujarati"]},{"n":"Rajasthani","p":"Jodhpur, Rajasthan","a":["rajasthani","marwari"]},{"n":"Kashmiri","p":"Srinagar, Kashmir","a":["kashmiri","wazwan"]},{"n":"Maharashtrian","p":"Pune, Maharashtra","a":["maharashtrian","marathi","malvani"]},{"n":"Andhra","p":"Vijayawada, Andhra Pradesh","a":["andhra","telugu"]},{"n":"Odia","p":"Puri, Odisha","a":["odia","oriya"]},{"n":"Naga","p":"Kohima, Nagaland","a":["naga","north east","northeast indian","assamese"]},{"n":"Karnataka","p":"Mysuru, Karnataka","a":["kannada","karnataka","coorgi","mangalorean"]}],"lang":[{"n":"Spanish","p":"Oaxaca, Mexico","a":["spanish","espanol"]},{"n":"French","p":"Montpellier, France","a":["french","francais"]},{"n":"Italian","p":"Siena, Italy","a":["italian","italiano"]},{"n":"Japanese","p":"Fukuoka, Japan","a":["japanese","nihongo"]},{"n":"Korean","p":"Busan, South Korea","a":["korean","hangul"]},{"n":"Mandarin","p":"Taipei, Taiwan","a":["mandarin","chinese","putonghua"]},{"n":"Cantonese","p":"Hong Kong","a":["cantonese"]},{"n":"German","p":"Freiburg, Germany","a":["german","deutsch"]},{"n":"Portuguese","p":"Coimbra, Portugal","a":["portuguese"]},{"n":"Arabic","p":"Amman, Jordan","a":["arabic"]},{"n":"Turkish","p":"Izmir, Turkey","a":["turkish"]},{"n":"Greek","p":"Thessaloniki, Greece","a":["greek"]},{"n":"Russian","p":"Almaty, Kazakhstan","a":["russian"]},{"n":"Thai","p":"Chiang Mai, Thailand","a":["thai"]},{"n":"Vietnamese","p":"Da Nang, Vietnam","a":["vietnamese"]},{"n":"Indonesian","p":"Yogyakarta, Indonesia","a":["indonesian","bahasa","malay"]},{"n":"Swahili","p":"Zanzibar, Tanzania","a":["swahili"]},{"n":"Persian","p":"Isfahan, Iran","a":["persian","farsi"]},{"n":"Hebrew","p":"Haifa, Israel","a":["hebrew"]},{"n":"Dutch","p":"Utrecht, Netherlands","a":["dutch"]},{"n":"Swedish","p":"Uppsala, Sweden","a":["swedish","norwegian","danish"]},{"n":"Finnish","p":"Tampere, Finland","a":["finnish"]},{"n":"Polish","p":"Krakow, Poland","a":["=polish"]},{"n":"Irish","p":"Connemara, Ireland","a":["irish","gaelic"]},{"n":"English","p":"Dublin, Ireland","a":["english"]},{"n":"Nepali","p":"Pokhara, Nepal","a":["nepali"]},{"n":"Hindi","p":"Varanasi, Uttar Pradesh","a":["hindi","हिन्दी","हिंदी"]},{"n":"Urdu","p":"Lucknow, Uttar Pradesh","a":["urdu"]},{"n":"Malayalam","p":"Thrissur, Kerala","a":["malayalam","മലയാളം"]},{"n":"Tamil","p":"Madurai, Tamil Nadu","a":["tamil","தமிழ்"]},{"n":"Telugu","p":"Vijayawada, Andhra Pradesh","a":["telugu"]},{"n":"Kannada","p":"Mysuru, Karnataka","a":["kannada"]},{"n":"Bengali","p":"Kolkata, West Bengal","a":["bengali","bangla"]},{"n":"Marathi","p":"Pune, Maharashtra","a":["marathi"]},{"n":"Gujarati","p":"Ahmedabad, Gujarat","a":["gujarati"]},{"n":"Punjabi","p":"Amritsar, Punjab","a":["punjabi"]},{"n":"Konkani","p":"Goa","a":["konkani"]},{"n":"Kashmiri","p":"Srinagar, Kashmir","a":["kashmiri"]}]};
// Skills the team added at the desk. The last list is remembered and added further down, so it is there at once on the next visit.
const EXTRA=l=>(Array.isArray(l)?l:[]).filter(x=>x&&typeof x.n==='string'&&typeof x.f==='string'&&(x.d||x.o)&&Array.isArray(x.a)).map(x=>{const t={cui:'cui',lang:'lang'}[x.f]||'items',L=DICT[t],n=t==='items'?x.n:x.n.replace(/ (cooking|food|cuisine|language)$/i,'');if(L.some(i=>i.n.toLowerCase()===n.toLowerCase()))return null;return[t,L.push(t==='items'?{n,f:x.f,d:String(x.d||''),o:String(x.o||''),a:x.a.map(String)}:{n,p:String(x.o||x.d),a:x.a.map(String)})-1]}).filter(Boolean);
// The long list: skills added from the world skills list. name|family|place|flags|group|searches|extra words. Flags: d India, o elsewhere, y any place will do, c keep the capital letter, l longer than one trip.
self.LONGC=new Set();
{const G=["", "Air, snow and edge", "Bake, preserve and farm to table", "Camera and screen", "Clay and glass", "Climb, walk and train", "Cloth and thread", "Dance", "Draw and paint", "Fight and defend", "Go and see", "Grow and care", "In and on water", "Look and care", "Metal and jewellery", "Music", "Official awards", "One dish, done properly", "Outdoors craft", "Paper, scent and small things", "Play a sport", "Pour", "Quiet the mind", "Read the planet", "Speak a language", "Stage and voice", "Wood", "Work and think"],V={"Surfing":673000,"Coffee":30400000,"Bread":1000000,"Cheese":1220000,"Chocolate":3350000,"Tango":4090000,"Flamenco":368000,"Scuba diving":301000,"Climbing":301000,"Calligraphy":673000,"Sushi":9140000,"Pasta":2240000,"Pizza":13600000,"Thai cooking":1000000,"Biryani":823000,"Olive oil":673000,"Gelato":1500000,"Sailing":550000,"Trekking":368000,"Skiing":368000,"Horse riding":368000,"Archery":246000,"Karate":450000,"Paragliding":450000,"Kayaking":6120000,"Salsa":673000,"Stargazing":201000,"Birdwatching":110000,"Writing":2740000,"Muay Thai":1220000,"Hip hop dance":368000,"Ballet":450000,"Samba":1500000,"Belly dance":165000,"guitar":1220000,"piano":2240000,"violin":673000,"drums":550000,"tabla":301000,"sitar":301000,"flute":450000,"saxophone":550000,"harmonica":301000,"DJing and electronic music":1500000,"Rap":450000,"Boxing":1830000,"Kickboxing":450000,"Tai chi":823000,"Judo":450000,"Sumo":165000,"Swimming":823000,"Snorkelling":823000,"Kitesurfing":246000,"Rafting":673000,"Rowing":246000,"Cycling":368000,"Running":1220000,"Cricket":37200000,"Tennis":4090000,"Badminton":1500000,"Golf":2740000,"Basketball":2240000,"Volleyball":1500000,"Rugby":1220000,"Skateboarding":823000,"Ice skating":550000,"Roller skating":135000,"Gymnastics":450000,"Parkour":368000,"Strength training":165000,"Triathlon":368000,"Skydiving":368000,"Bungee jumping":450000,"Hot air ballooning":301000,"Breathwork":301000,"Ayurveda":450000,"Massage":11100000,"Pilates":2740000,"Chanting and Sanskrit":110000,"Street art":165000,"Printmaking":33100,"Knitting and crochet":1220000,"Embroidery":550000,"Sewing and tailoring":450000,"Fashion design":90500,"Coding":450000,"Cocktails":1220000,"Beer brewing":1220000,"Seafood":1500000,"Curry":6120000,"Ramen and noodles":4090000,"Dumplings":2740000,"Tacos":3350000,"Paella and tapas":1220000,"First aid":550000,"Silat":110000,"Bowling":1830000,"Cakes":2240000,"Pastry":673000,"ukulele":1000000,"banjo":301000,"cello":550000,"trumpet":450000,"clarinet":301000,"accordion":301000,"Jazz":673000,"Snowboarding":673000,"Bachata":301000,"Paddleboarding":201000,"Make-up":1000000,"Bridal make-up":74000,"Hairdressing":1000000,"Nail art":550000,"Costume design":8100,"Chinese cooking":2240000,"Mexican cooking":1000000},clash='gliding;stretching;directing;collage;recorder;marimba;harmonica;sherry;directing;botany;ecology;climate;nutrition;journaling;improvisation;debate;busking;conducting;drawing;backpacking;composting;massage'.split(';');const A=[];
`Raku pottery|craft|Kyoto, Japan|o|4||
Bizen pottery|craft|Bizen, Japan|oc|4||
Majolica tiles|craft|Faenza, Italy|oc|4||
Azulejo tile painting|craft|Lisbon, Portugal|o|4||paint azulejo tile
Delft blue painting|craft|Delft, Netherlands|oc|4||paint delft blue
Talavera pottery|craft|Puebla, Mexico|oc|4||
Barro negro black pottery|craft|Oaxaca, Mexico|o|4||
Moroccan zellige|craft|Fez, Morocco|oc|4||
Iznik tile painting|craft|Iznik, Turkey|oc|4||paint iznik tile
Celadon pottery|craft|Icheon, South Korea|o|4||
Porcelain making|craft|Jingdezhen, China|o|4||make porcelain
Blue pottery|craft|Jaipur, Rajasthan|d|4||
Longpi black pottery|craft|Ukhrul, Manipur|d|4||
Terracotta horses|craft|Bishnupur, West Bengal|d|4||
Kulhad making|craft|Varanasi, Uttar Pradesh|d|4||make kulhad
Hand building clay|craft|Oaxaca, Mexico|oy|4||
Slip casting|craft|Stoke-on-Trent, England|oy|4||cast slip
Wood firing|craft|Shigaraki, Japan|oy|4||
Murano glass|craft|Venice, Italy|oc|4||
Stained glass|craft|Chartres, France|oy|4||
Glass fusing|craft|Seattle, USA|oy|4||
Lampworking beads|craft|Venice, Italy|oy|4||
Neon sign making|craft|Hong Kong|oy|4||make neon sign
Enamelling|craft|Limoges, France|oy|4||
Tile making|craft|Athangudi, Tamil Nadu|dy|4||make tile
Concrete casting|craft|Copenhagen, Denmark|oy|4||cast concrete
Wood carving|craft|Ubud, Indonesia|oy|26||carve wood
Spoon carving|craft|Stockholm, Sweden|oy|26||carve spoon
Green woodworking|craft|Ledbury, England|oy|26||
Timber framing|craft|Vermont, USA|oy|26||
Japanese joinery|craft|Kyoto, Japan|oc|26||
Shou sugi ban charred timber|craft|Kyoto, Japan|o|26||
Furniture making|craft|Devon, England|oy|26||make furniture
Chair making|craft|High Wycombe, England|oy|26||make chair
Marquetry|craft|Sorrento, Italy|oy|26||
Woodturning|craft|Seiffen, Germany|oy|26||
Bamboo building|craft|Ubud, Indonesia|oy|26||build bamboo
Bamboo weaving|craft|Beppu, Japan|oy|26||weave bamboo
Canoe building|craft|Maine, USA|oy|26||build canoe
Dhow building|craft|Sur, Oman|o|26||build dhow
Uru boat building|craft|Beypore, Kerala|d|26||build uru boat
Viking ship building|craft|Roskilde, Denmark|oc|26||build viking ship
Surfboard shaping|craft|Byron Bay, Australia|oy|26||
Skateboard making|craft|San Francisco, USA|oy|26||make skateboard
Toy making|craft|Channapatna, Karnataka|dy|26||make toy
Cuckoo clock carving|craft|Triberg, Germany|o|26||carve cuckoo clock
Bow making|craft|Mittenwald, Germany|oy|26||make bow
Guitar making|craft|Granada, Spain|oy|26||make guitar
Violin making|craft|Cremona, Italy|oy|26||make violin
Ukulele making|craft|Honolulu, USA|oy|26||make ukulele
Didgeridoo making|craft|Arnhem Land, Australia|o|26||make didgeridoo
Totem carving|craft|Haida Gwaii, Canada|o|26||carve totem
Maori carving|craft|Rotorua, New Zealand|oc|26||carve maori
Whittling|craft|Lapland, Finland|oy|26||
Upholstery|craft|London, England|oy|26||
Furniture restoration|craft|Paris, France|oy|26||restore furniture
Picture framing|craft|Florence, Italy|oy|26||
Gilding|craft|Florence, Italy|oy|26||
Veneer and inlay|craft|Mysuru, Karnataka|dy|26||
Sankheda lacquer furniture|craft|Sankheda, Gujarat|dc|26||
Etikoppaka toys|craft|Etikoppaka, Andhra Pradesh|dc|26||
Kondapalli toys|craft|Kondapalli, Andhra Pradesh|dc|26||
Khatamband ceilings|craft|Srinagar, Kashmir|d|26||
Walnut wood carving|craft|Srinagar, Kashmir|d|26||carve walnut wood
Knife making|craft|Sheffield, England|oy|14||make knife
Katana forging|craft|Seki, Japan|o|14||
Damascus steel|craft|Solingen, Germany|oc|14||
Khukuri making|craft|Bhojpur, Nepal|o|14||make khukuri
Kris forging|craft|Yogyakarta, Indonesia|o|14||
Welding|craft|Detroit, USA|oy|14||
Silversmithing|craft|Taxco, Mexico|oy|14||
Navajo silverwork|craft|Gallup, USA|oc|14||
Goldsmithing|craft|Florence, Italy|oy|14||
Stone setting|craft|Jaipur, Rajasthan|dy|14||
Gem cutting|craft|Idar-Oberstein, Germany|oy|14||cut gem
Opal cutting|craft|Lightning Ridge, Australia|o|14||cut opal
Filigree jewellery|craft|Cuttack, Odisha|d|14||
Tarakasi silver filigree|craft|Cuttack, Odisha|dc|14||
Bidriware|craft|Bidar, Karnataka|d|14||
Dhokra casting|craft|Bastar, Chhattisgarh|dc|14||cast dhokra
Aranmula mirror making|craft|Aranmula, Kerala|dc|14||make aranmula mirror
Kundan jewellery|craft|Jaipur, Rajasthan|d|14||
Temple jewellery|craft|Nagercoil, Tamil Nadu|d|14||
Bell metal casting|craft|Mannar, Kerala|d|14||cast bell metal
Swamimalai bronze|craft|Swamimalai, Tamil Nadu|dc|14||
Tibetan metalwork|craft|Patan, Nepal|oc|14||
Celtic jewellery|craft|Galway, Ireland|oc|14||
Pewter casting|craft|Kuala Lumpur, Malaysia|oy|14||cast pewter
Coin engraving|craft|Vienna, Austria|oy|14||
Lock making|craft|Aligarh, Uttar Pradesh|dy|14||make lock
Horseshoeing|craft|Hereford, England|oy|14||
Armour making|craft|Leeds, England|oy|14||make armour
Wire sculpture|craft|Cape Town, South Africa|oy|14||
Beadwork|craft|Nairobi, Kenya|oy|14||
Zulu beadwork|craft|Durban, South Africa|oc|14||
Maasai beadwork|craft|Narok, Kenya|oc|14||
Kente weaving|craft|Bonwire, Ghana|o|6||weave kente
Ikat weaving|craft|Pochampally, Telangana|d|6||weave ikat
Patola weaving|craft|Patan, Gujarat|d|6||weave patola
Banarasi weaving|craft|Varanasi, Uttar Pradesh|dc|6||weave banarasi
Kanchipuram silk weaving|craft|Kanchipuram, Tamil Nadu|dc|6||weave kanchipuram silk
Jamdani weaving|craft|Dhaka, Bangladesh|o|6||weave jamdani
Pashmina weaving|craft|Srinagar, Kashmir|d|6||weave pashmina
Kani shawls|craft|Kanihama, Kashmir|dc|6||
Harris tweed weaving|craft|Isle of Harris, Scotland|oc|6||weave harris tweed
Navajo weaving|craft|Chinle, USA|oc|6||weave navajo
Andean backstrap weaving|craft|Cusco, Peru|oc|6||weave andean backstrap
Oaxacan rug weaving|craft|Teotitlan del Valle, Mexico|oc|6||weave oaxacan rug
Kilim weaving|craft|Cappadocia, Turkey|o|6||weave kilim
Bhuj embroidery|craft|Bhuj, Gujarat|dc|6||
Chikankari|craft|Lucknow, Uttar Pradesh|d|6||
Zardozi|craft|Lucknow, Uttar Pradesh|d|6||
Kantha stitch|craft|Santiniketan, West Bengal|d|6||
Phulkari|craft|Patiala, Punjab|d|6||
Aari embroidery|craft|Srinagar, Kashmir|dc|6||
Toda embroidery|craft|Ooty, Tamil Nadu|dc|6||
Suzani embroidery|craft|Bukhara, Uzbekistan|o|6||
Sashiko mending|craft|Tokyo, Japan|o|6||
Shibori dyeing|craft|Arimatsu, Japan|o|6||dye shibori
Indigo dyeing|craft|Tokushima, Japan|o|6||dye indigo
Bandhani tie dye|craft|Jamnagar, Gujarat|d|6||
Ajrakh block printing|craft|Bhuj, Gujarat|dc|6||print ajrakh block
Bagru printing|craft|Bagru, Rajasthan|dc|6||print bagru
Dabu printing|craft|Akola, Rajasthan|d|6||print dabu
Bagh printing|craft|Bagh, Madhya Pradesh|dc|6||print bagh
Natural dyeing|craft|Auroville, Tamil Nadu|dy|6||dye natural
Adire cloth|craft|Abeokuta, Nigeria|oc|6||
Batik tulis|craft|Yogyakarta, Indonesia|o|6||
Songket weaving|craft|Kuala Terengganu, Malaysia|o|6||weave songket
Kimono making|craft|Kyoto, Japan|o|6||make kimono
Hanbok making|craft|Seoul, South Korea|o|6||make hanbok
Ao dai tailoring|craft|Hoi An, Vietnam|o|6||
Lace making|craft|Bruges, Belgium|oy|6||make lace
Bobbin lace|craft|Idrija, Slovenia|oy|6||
Needlepoint|craft|Paris, France|oy|6||
Tapestry weaving|craft|Aubusson, France|oy|6||weave tapestry
Macrame|craft|Lisbon, Portugal|oy|6|301000|
Quilting|craft|Lancaster, USA|oy|6||
Hawaiian quilting|craft|Honolulu, USA|oc|6||
Felting|craft|Bishkek, Kyrgyzstan|oy|6||
Spinning wool|craft|Shetland, Scotland|oy|6||
Fair Isle knitting|craft|Shetland, Scotland|oc|6||knit fair isle
Icelandic sweater knitting|craft|Reykjavik, Iceland|oc|6||knit icelandic sweater
Crochet|craft|Cork, Ireland|oy|6|1220000|
Hat making|craft|Cuenca, Ecuador|oy|6||make hat
Panama hat weaving|craft|Montecristi, Ecuador|oc|6||weave panama hat
Bag making|craft|Florence, Italy|oy|6||make bag
Kolhapuri chappal making|craft|Kolhapur, Maharashtra|dc|6||make kolhapuri chappal
Mojari making|craft|Jodhpur, Rajasthan|d|6||make mojari
Glove making|craft|Naples, Italy|oy|6||make glove
Bespoke tailoring|craft|London, England|oy|6|673000|
Neapolitan tailoring|craft|Naples, Italy|oc|6||
Corset making|craft|London, England|oy|6||make corset
Lingerie sewing|craft|Paris, France|oy|6||
Pattern cutting|craft|Milan, Italy|oy|6||cut pattern
Khadi spinning|craft|Wardha, Maharashtra|d|6||
Silk farming|craft|Ramanagara, Karnataka|dy|6||farm silk
Coir making|craft|Alappuzha, Kerala|d|6||make coir
Screen printing|craft|Berlin, Germany|oy|6|135000|print screen
Doll making|craft|Hakata, Japan|oy|6||make doll
Washi paper making|craft|Echizen, Japan|o|19||make washi paper
Hanji paper craft|craft|Jeonju, South Korea|o|19||
Lokta paper making|craft|Kathmandu, Nepal|o|19||make lokta paper
Ebru marbling|craft|Istanbul, Turkey|o|19||
Paper marbling|craft|Florence, Italy|oy|19||
Bookbinding|craft|Edinburgh, Scotland|oy|19|110000|
Letterpress|craft|Mainz, Germany|oy|19|22200|
Paper cutting|craft|Chateau-d'Oex, Switzerland|oy|19||cut paper
Chinese paper cutting|craft|Xi'an, China|oc|19||cut chinese paper
Quilling|craft|London, England|oy|19||
Papier mache masks|craft|Venice, Italy|oy|19||
Attar making|craft|Kannauj, Uttar Pradesh|d|19||make attar
Incense making|craft|Mysuru, Karnataka|dy|19||make incense
Kodo incense|craft|Kyoto, Japan|o|19||
Natural cosmetics|craft|Marrakech, Morocco|oy|19||
Essential oil distilling|craft|Provence, France|oy|19||distil essential oil
Marseille soap|craft|Marseille, France|oc|19||
Aleppo soap|craft|Gaziantep, Turkey|oc|19||
Fountain pen making|craft|Hamburg, Germany|oy|19||make fountain pen
Umbrella making|craft|Bo Sang, Thailand|oy|19||make umbrella
Fan making|craft|Kyoto, Japan|oy|19||make fan
Lantern making|craft|Hoi An, Vietnam|oy|19||make lantern
Mask making|craft|Venice, Italy|oy|19||make mask
Noh mask carving|craft|Kyoto, Japan|oc|19||carve noh mask
Chhau mask making|craft|Purulia, West Bengal|d|19||make chhau mask
Leather puppets|craft|Dharmavaram, Andhra Pradesh|dy|19||
Taxidermy|craft|London, England|oy|19||
Model making|craft|London, England|oy|19||make model
Miniature making|craft|London, England|oy|19||make miniature
Terrarium making|craft|Singapore|oy|19||make terrarium
Bonsai|craft|Omiya, Japan|oy|19||
Kokedama|craft|Kyoto, Japan|o|19||
Wreath making|craft|London, England|oy|19||make wreath
Floristry|craft|Amsterdam, Netherlands|oy|19|49500|
Resin art|craft|Bali, Indonesia|oy|19||
Cane weaving|craft|Kozhikode, Kerala|dy|19||weave cane
Shell craft|craft|Kanyakumari, Tamil Nadu|dy|19||
Rangoli and kolam|craft|Madurai, Tamil Nadu|d|19||
Sand art|craft|Puri, Odisha|dy|19||
Ice sculpture|craft|Harbin, China|oy|19||
Pyrography|craft|Transylvania, Romania|oy|19||
Scrapbooking|craft|Salt Lake City, USA|oy|19||
Clock repair|craft|La Chaux-de-Fonds, Switzerland|oy|19||
Camera repair|craft|Tokyo, Japan|oy|19||
Bicycle building|craft|Portland, USA|oy|19||build bicycle
Classic car restoration|craft|Modena, Italy|oy|19||restore classic car
Motorcycle building|craft|Los Angeles, USA|oy|19||build motorcycle
Boat repair|craft|Falmouth, England|oy|19||
3D printing|tech|Shenzhen, China|oyc|19||print 3d
Laser cutting|tech|Berlin, Germany|oy|19||cut laser
Electronics|tech|Shenzhen, China|oy|19||
Stone walling|craft|Yorkshire, England|oy|19||
Thatching|craft|Devon, England|oy|19||
Lime plaster|craft|Marrakech, Morocco|oy|19||
Tadelakt plaster|craft|Marrakech, Morocco|o|19||
Mud houses|craft|Auroville, Tamil Nadu|dy|19||
Earthbag building|craft|Auroville, Tamil Nadu|dy|19||build earthbag
Yurt building|craft|Kyzyl-Tuu, Kyrgyzstan|oy|19||build yurt
Igloo building|craft|Lapland, Finland|o|19||build igloo
Tiny house building|craft|Portland, USA|oy|19||build tiny house
Interior design|art|Milan, Italy|oy|19|550000|
Landscape design|art|London, England|oy|19|74000|
Restoration of old buildings|craft|Rome, Italy|oy|19||
Art conservation|art|Florence, Italy|oy|19||
Life drawing|art|Florence, Italy|oy|8||draw life
Portrait painting|art|Florence, Italy|oy|8||paint portrait
Landscape painting|art|Provence, France|oy|8||paint landscape
Plein air painting|art|Cornwall, England|oy|8||paint plein air
Fresco painting|art|Florence, Italy|oy|8||paint fresco
Icon painting|art|Mount Athos, Greece|oy|8||paint icon
Botanical illustration|art|London, England|oy|8||
Urban sketching|art|Lisbon, Portugal|oy|8||
Acrylic painting|art|Ubud, Indonesia|oy|8||paint acrylic
Pastel drawing|art|Paris, France|oy|8||draw pastel
Charcoal drawing|art|Florence, Italy|oy|8||draw charcoal
Comic drawing|art|Angouleme, France|oy|8||draw comic
Manga drawing|art|Tokyo, Japan|o|8||draw manga
Cartooning|art|Brussels, Belgium|oy|8||
Illustration|art|London, England|oy|8|301000|
Concept art|art|Los Angeles, USA|oy|8|60500|
Digital painting|art|Seoul, South Korea|oy|8|33100|paint digital
Sumi-e ink painting|art|Kyoto, Japan|o|8||paint sumi-e ink
Chinese brush painting|art|Hangzhou, China|oc|8||paint chinese brush
Arabic calligraphy|art|Istanbul, Turkey|oc|8||
Japanese calligraphy|art|Kyoto, Japan|oc|8||
Chinese calligraphy|art|Xi'an, China|oc|8||
Tibetan calligraphy|art|Dharamshala, Himachal Pradesh|dc|8||
Mughal miniature|art|Jaipur, Rajasthan|dc|8||
Pichwai painting|art|Nathdwara, Rajasthan|d|8||paint pichwai
Phad painting|art|Bhilwara, Rajasthan|d|8||paint phad
Cheriyal scrolls|art|Hyderabad, Telangana|dc|8||
Kerala mural painting|art|Guruvayur, Kerala|dc|8||paint kerala mural
Kalamezhuthu|art|Thrissur, Kerala|d|8||
Aboriginal dot painting|art|Alice Springs, Australia|o|8||paint aboriginal dot
Balinese painting|art|Ubud, Indonesia|oc|8||paint balinese
Tinga Tinga painting|art|Dar es Salaam, Tanzania|oc|8||paint tinga tinga
Mandala art|art|Kathmandu, Nepal|o|8||
Huichol yarn painting|art|Puerto Vallarta, Mexico|oc|8||paint huichol yarn
Alebrijes|art|Oaxaca, Mexico|o|8||
Ukiyo-e woodblock|art|Tokyo, Japan|o|8||
Linocut|art|Edinburgh, Scotland|oy|8||
Etching|art|Amsterdam, Netherlands|oy|8||
Lithography|art|Paris, France|oy|8||
Sign painting|art|London, England|oy|8||paint sign
Face painting|art|London, England|oy|8||paint face
Body painting|art|Seeboden, Austria|oy|8||paint body
Traditional tattooing|art|Apia, Samoa|o|8||
Sak yant tattooing|art|Nakhon Pathom, Thailand|o|8||
Lettering|art|San Francisco, USA|oy|8|9900|
Clay modelling|art|Kolkata, West Bengal|d|8||
Durga idol making|art|Kolkata, West Bengal|dc|8||make durga idol
Marble carving|art|Carrara, Italy|oy|8||carve marble
Mamallapuram stone carving|art|Mahabalipuram, Tamil Nadu|dc|8||carve mamallapuram stone
Art journaling|art|Lisbon, Portugal|oy|8||
Colour theory|art|Paris, France|oy|8||
Art history|art|Florence, Italy|oy|8||
Curating|art|London, England|oy|8||
Wildlife photography|art|Nairobi, Kenya|oy|3|74000|
Street photography|art|New York, USA|oy|3|74000|
Landscape photography|art|Lofoten, Norway|oy|3|74000|
Astrophotography|art|Atacama Desert, Chile|oy|3|33100|
Northern lights photography|art|Tromso, Norway|o|3||
Underwater photography|art|Bali, Indonesia|oy|3||
Portrait photography|art|Paris, France|oy|3|135000|
Food photography|art|Copenhagen, Denmark|oy|3|40500|
Travel photography|art|Marrakech, Morocco|oy|3|22200|
Wedding photography|art|Udaipur, Rajasthan|dy|3|90500|
Film photography|art|Berlin, Germany|oy|3|22200|
Darkroom printing|art|London, England|oy|3||print darkroom
Drone photography|art|Reykjavik, Iceland|oy|3||
Fashion photography|art|Milan, Italy|oy|3|27100|
Photo editing|art|Berlin, Germany|oy|3||edit photo
Video editing|stage|Mumbai, Maharashtra|dy|3||edit video
Documentary making|stage|Copenhagen, Denmark|oy|3||make documentary
Screenwriting|stage|Los Angeles, USA|oy|3|74000|
Cinematography|stage|Lodz, Poland|oy|3||
Directing|stage|Prague, Czechia|oy|3||
Stop motion animation|stage|Bristol, England|oy|3|165000|
Anime|stage|Tokyo, Japan|o|3||
Visual effects|stage|Vancouver, Canada|oy|3|22200|
Sound design|stage|Berlin, Germany|oy|3|14800|
Smartphone filmmaking|stage|Lagos, Nigeria|oy|3||
Vlogging|stage|Bali, Indonesia|oy|3||
Game design|tech|Montreal, Canada|oy|3|49500|
UX design|tech|San Francisco, USA|oyc|3|60500|
Web design|tech|Berlin, Germany|oy|3|201000|
Type design|art|The Hague, Netherlands|oy|3||
Motion graphics|tech|London, England|oy|3||
Film scoring|stage|Los Angeles, USA|oy|3||
Tuscan|cui|Florence, Italy|oc|0||
Sicilian|cui|Palermo, Italy|oc|0||
Roman|cui|Rome, Italy|oc|0||
Provencal|cui|Aix-en-Provence, France|oc|0||
Basque|cui|San Sebastian, Spain|oc|0||
Catalan|cui|Barcelona, Spain|oc|0||
Andalusian|cui|Seville, Spain|oc|0||
Cretan|cui|Chania, Greece|oc|0||
Alentejo|cui|Evora, Portugal|oc|0||
Oaxacan|cui|Oaxaca, Mexico|oc|0||
Yucatan|cui|Merida, Mexico|oc|0||
Cajun and Creole|cui|New Orleans, USA|oc|0||
Texas barbecue|food|Austin, USA|oc|0||cook texas barbecue;make texas barbecue
Soul food|cui|Atlanta, USA|o|0||
Jamaican|cui|Kingston, Jamaica|oc|0||
Cuban|cui|Havana, Cuba|oc|0||
Brazilian|cui|Salvador, Brazil|oc|0||
Argentine asado|food|Buenos Aires, Argentina|oc|0||cook argentine asado;make argentine asado
Colombian|cui|Cartagena, Colombia|oc|0||
Ecuadorian|cui|Quito, Ecuador|oc|0||
Chilean|cui|Santiago, Chile|oc|0||
Bolivian|cui|La Paz, Bolivia|oc|0||
West African|cui|Accra, Ghana|o|0||
Nigerian|cui|Lagos, Nigeria|oc|0||
Senegalese|cui|Dakar, Senegal|oc|0||
Cape Malay|cui|Cape Town, South Africa|oc|0||
Swahili|cui|Zanzibar, Tanzania|oc|0||
Egyptian|cui|Cairo, Egypt|oc|0||
Tunisian|cui|Tunis, Tunisia|oc|0||
Armenian|cui|Yerevan, Armenia|oc|0||
Azerbaijani|cui|Baku, Azerbaijan|oc|0||
Uzbek|cui|Samarkand, Uzbekistan|oc|0||
Bangladeshi|cui|Dhaka, Bangladesh|oc|0||
Bhutanese|cui|Paro, Bhutan|oc|0||
Tibetan|cui|Dharamshala, Himachal Pradesh|dc|0||
Isaan|cui|Khon Kaen, Thailand|oc|0||
Northern Thai|cui|Chiang Mai, Thailand|o|0||
Laotian|cui|Luang Prabang, Laos|oc|0||
Khmer|cui|Siem Reap, Cambodia|oc|0||
Hue royal|cui|Hue, Vietnam|oc|0||
Nyonya|cui|Malacca, Malaysia|oc|0||
Balinese|cui|Ubud, Indonesia|oc|0||
Padang|cui|Padang, Indonesia|oc|0||
Filipino|cui|Pampanga, Philippines|oc|0||
Sichuan|cui|Chengdu, China|oc|0||
Cantonese|cui|Guangzhou, China|oc|0||
Yunnan|cui|Dali, China|oc|0||
Shanghainese|cui|Shanghai, China|oc|0||
Taiwanese|cui|Taipei, Taiwan|oc|0||
Kaiseki|cui|Kyoto, Japan|o|0||
Okinawan|cui|Okinawa, Japan|oc|0||
Shojin ryori temple food|food|Koyasan, Japan|o|0||
Korean temple food|food|Seoul, South Korea|oc|0||
Hawaiian|cui|Honolulu, USA|oc|0||
Maori hangi|food|Rotorua, New Zealand|oc|0||cook maori hangi;make maori hangi
Nordic|cui|Copenhagen, Denmark|oc|0||
Swedish|cui|Stockholm, Sweden|oc|0||
Polish|cui|Krakow, Poland|oc|0||
Hungarian|cui|Budapest, Hungary|oc|0||
Irish|cui|Ballymaloe, Ireland|oc|0||
Scottish|cui|Edinburgh, Scotland|oc|0||
Welsh|cui|Cardiff, Wales|oc|0||
Austrian|cui|Vienna, Austria|oc|0||
Swiss|cui|Gruyeres, Switzerland|oc|0||
Balkan|cui|Sarajevo, Bosnia and Herzegovina|oc|0||
Croatian|cui|Split, Croatia|oc|0||
Chettinad|cui|Karaikudi, Tamil Nadu|dc|0||
Malabar|cui|Kozhikode, Kerala|dc|0||
Hyderabadi|cui|Hyderabad, Telangana|dc|0||
Awadhi|cui|Lucknow, Uttar Pradesh|dc|0||
Mughlai|cui|Delhi|dc|0||
Mangalorean|cui|Mangaluru, Karnataka|dc|0||
Coorgi|cui|Coorg, Karnataka|dc|0||
Assamese|cui|Guwahati, Assam|dc|0||
Parsi|cui|Mumbai, Maharashtra|dc|0||
Sindhi|cui|Mumbai, Maharashtra|dc|0||
Bihari|cui|Patna, Bihar|dc|0||
Garhwali|cui|Rishikesh, Uttarakhand|dc|0||
Udupi|cui|Udupi, Karnataka|dc|0||
Syrian Christian|cui|Kottayam, Kerala|dc|0||
Khasi|cui|Shillong, Meghalaya|dc|0||
Jain|cui|Ahmedabad, Gujarat|dc|0||
Raw food|food|Ubud, Indonesia|oy|0||cook raw food;make raw food
Ayurvedic cooking|food|Rishikesh, Uttarakhand|dyc|0||cook ayurvedic
Macrobiotic|cui|Tokyo, Japan|o|0||
Pad Thai|food|Bangkok, Thailand|o|17|1220000|cook pad thai;make pad thai
Pho|food|Hanoi, Vietnam|o|17||cook pho;make pho
Banh mi|food|Hoi An, Vietnam|o|17|1000000|cook banh mi;make banh mi
Laksa|food|Penang, Malaysia|o|17||cook laksa;make laksa
Hainanese chicken rice|food|Singapore|oc|17||
Satay|food|Yogyakarta, Indonesia|o|17||cook satay;make satay
Rendang|food|Padang, Indonesia|o|17||cook rendang;make rendang
Soba noodles|food|Nagano, Japan|o|17||cook soba noodles;make soba noodles
Udon|food|Takamatsu, Japan|o|17||cook udon;make udon
Okonomiyaki|food|Osaka, Japan|o|17||cook okonomiyaki;make okonomiyaki
Tempura|food|Tokyo, Japan|o|17||cook tempura;make tempura
Wagashi sweets|food|Kyoto, Japan|o|17||cook wagashi sweets;make wagashi sweets
Hand pulled noodles|food|Lanzhou, China|o|17||
Dim sum|food|Hong Kong|o|17|1220000|cook dim sum;make dim sum
Xiaolongbao|food|Shanghai, China|o|17||cook xiaolongbao;make xiaolongbao
Peking duck|food|Beijing, China|oc|17||cook peking duck;make peking duck
Hot pot|food|Chongqing, China|o|17||cook hot pot;make hot pot
Kimchi|food|Jeonju, South Korea|o|17|1500000|cook kimchi;make kimchi
Bibimbap|food|Jeonju, South Korea|o|17|673000|cook bibimbap;make bibimbap
Momos|food|Kathmandu, Nepal|o|17||cook momos;make momos
Khachapuri|food|Batumi, Georgia|o|17||cook khachapuri;make khachapuri
Falafel and hummus|food|Amman, Jordan|o|17|1500000|
Baklava|food|Gaziantep, Turkey|o|17|1220000|cook baklava;make baklava
Turkish kebab|food|Adana, Turkey|oc|17|5000000|cook turkish kebab;make turkish kebab
Tagine|food|Marrakech, Morocco|o|17||cook tagine;make tagine
Couscous|food|Marrakech, Morocco|o|17|1000000|cook couscous;make couscous
Injera|food|Addis Ababa, Ethiopia|o|17||cook injera;make injera
Jollof rice|food|Accra, Ghana|o|17||cook jollof rice;make jollof rice
Bunny chow|food|Durban, South Africa|o|17||cook bunny chow;make bunny chow
Braai|food|Cape Town, South Africa|o|17||cook braai;make braai
Croissants|food|Paris, France|o|17|1830000|cook croissants;make croissants
Macarons|food|Paris, France|o|17|823000|cook macarons;make macarons
Crepes|food|Rennes, France|o|17|1220000|cook crepes;make crepes
French sauces|food|Lyon, France|oc|17||cook french sauces;make french sauces
Bouillabaisse|food|Marseille, France|o|17||cook bouillabaisse;make bouillabaisse
Cassoulet|food|Toulouse, France|o|17||cook cassoulet;make cassoulet
Risotto|food|Milan, Italy|o|17|1220000|cook risotto;make risotto
Fresh pesto|food|Genoa, Italy|o|17||cook fresh pesto;make fresh pesto
Tiramisu|food|Treviso, Italy|o|17|2740000|cook tiramisu;make tiramisu
Focaccia|food|Genoa, Italy|o|17|1220000|cook focaccia;make focaccia
Arancini|food|Catania, Italy|o|17||cook arancini;make arancini
Cannoli|food|Palermo, Italy|o|17|673000|cook cannoli;make cannoli
Paella|food|Valencia, Spain|o|17|1220000|cook paella;make paella
Pintxos|food|San Sebastian, Spain|o|17||cook pintxos;make pintxos
Churros|food|Madrid, Spain|o|17|1220000|cook churros;make churros
Pastel de nata|food|Lisbon, Portugal|o|17||
Moussaka|food|Athens, Greece|o|17|673000|cook moussaka;make moussaka
Strudel|food|Vienna, Austria|o|17||cook strudel;make strudel
Sachertorte|food|Vienna, Austria|o|17||cook sachertorte;make sachertorte
Pretzels|food|Munich, Germany|o|17||cook pretzels;make pretzels
Sausage making|food|Nuremberg, Germany|o|17||make sausage
Pierogi|food|Krakow, Poland|o|17||cook pierogi;make pierogi
Goulash|food|Budapest, Hungary|o|17||cook goulash;make goulash
Fondue|food|Fribourg, Switzerland|o|17||cook fondue;make fondue
Belgian waffles|food|Liege, Belgium|oc|17|3350000|cook belgian waffles;make belgian waffles
Smorrebrod|food|Copenhagen, Denmark|o|17||cook smorrebrod;make smorrebrod
Mexican mole|food|Puebla, Mexico|o|17||cook mexican mole;make mexican mole
Tamales|food|Oaxaca, Mexico|o|17|823000|cook tamales;make tamales
Tortillas|food|Oaxaca, Mexico|o|17||cook tortillas;make tortillas
Ceviche|food|Lima, Peru|o|17|1220000|cook ceviche;make ceviche
Empanadas|food|Salta, Argentina|o|17||cook empanadas;make empanadas
Arepas|food|Bogota, Colombia|o|17|673000|cook arepas;make arepas
Feijoada|food|Rio de Janeiro, Brazil|o|17||cook feijoada;make feijoada
Jerk cooking|food|Port Antonio, Jamaica|o|17||cook jerk
Gumbo|food|New Orleans, USA|o|17||cook gumbo;make gumbo
Poke bowls|food|Honolulu, USA|o|17|1000000|cook poke bowls;make poke bowls
Malabar parotta|food|Kozhikode, Kerala|dc|17||cook malabar parotta;make malabar parotta
Appam and stew|food|Kottayam, Kerala|d|17||
Fish molee|food|Alappuzha, Kerala|d|17||cook fish molee;make fish molee
Idli batter|food|Chennai, Tamil Nadu|d|17||cook idli batter;make idli batter
Chaat|food|Delhi|d|17||cook chaat;make chaat
Tandoori cooking|food|Amritsar, Punjab|d|17||cook tandoori
Dhokla|food|Ahmedabad, Gujarat|d|17||cook dhokla;make dhokla
Rasgulla|food|Kolkata, West Bengal|d|17||cook rasgulla;make rasgulla
Mysore pak|food|Mysuru, Karnataka|dc|17||cook mysore pak;make mysore pak
Banana chips|food|Kozhikode, Kerala|d|17||cook banana chips;make banana chips
Pickles and achar|food|Guntur, Andhra Pradesh|d|17||
Papad making|food|Bikaner, Rajasthan|d|17||make papad
Omelettes|food|Mont Saint-Michel, France|oy|17|823000|cook omelettes;make omelettes
Soups and broths|food|Lyon, France|oy|17||
Sourdough|food|San Francisco, USA|oy|2||cook sourdough;make sourdough
Cake decorating|food|London, England|oy|2||cook cake decorating;make cake decorating
Wedding cakes|food|London, England|oy|2||cook wedding cakes;make wedding cakes
Sugar craft|food|London, England|oy|2||cook sugar craft;make sugar craft
Chocolate truffles|food|Brussels, Belgium|oy|2||cook chocolate truffles;make chocolate truffles
Bean to bar chocolate|food|Villa Tunari, Bolivia|o|2||
Cacao farming|food|Guayaquil, Ecuador|oy|2||farm cacao
Parmesan making|food|Parma, Italy|o|2||make parmesan
Mozzarella making|food|Paestum, Italy|o|2||make mozzarella
Halloumi making|food|Larnaca, Cyprus|o|2||make halloumi
Feta making|food|Ioannina, Greece|o|2||make feta
Goat cheese|food|Loire Valley, France|oy|2||cook goat cheese;make goat cheese
Yak cheese|food|Ilam, Nepal|o|2||cook yak cheese;make yak cheese
Paneer and ghee|food|Anand, Gujarat|dy|2||
Yoghurt making|food|Sofia, Bulgaria|oy|2||make yoghurt
Kombucha|food|Portland, USA|oy|2|1500000|cook kombucha;make kombucha
Miso making|food|Nagano, Japan|o|2||make miso
Soy sauce brewing|food|Shodoshima, Japan|o|2||brew soy sauce
Tofu making|food|Kyoto, Japan|o|2|1220000|make tofu
Tempeh making|food|Malang, Indonesia|o|2||make tempeh
Natto making|food|Mito, Japan|o|2||make natto
Fish sauce|food|Phu Quoc, Vietnam|o|2||cook fish sauce;make fish sauce
Balsamic vinegar|food|Modena, Italy|o|2||cook balsamic vinegar;make balsamic vinegar
Prosciutto curing|food|Parma, Italy|o|2||cook prosciutto curing;make prosciutto curing
Jamon carving|food|Jabugo, Spain|o|2||carve jamon
Salt harvesting|food|Guerande, France|oy|2||cook salt harvesting;make salt harvesting
Smoking fish|food|Bergen, Norway|oy|2||cook smoking fish;make smoking fish
Jam making|food|Provence, France|oy|2|1000000|make jam
Pickling|food|Seoul, South Korea|oy|2|1000000|cook pickling;make pickling
Truffle hunting|food|Alba, Italy|o|2||cook truffle hunting;make truffle hunting
Mushroom foraging|food|Tampere, Finland|oy|2||forage mushroom
Seaweed foraging|food|Galway, Ireland|oy|2||forage seaweed
Saffron harvesting|food|Pampore, Kashmir|d|2|823000|cook saffron harvesting;make saffron harvesting
Vanilla farming|food|Sambava, Madagascar|o|2||farm vanilla
Pepper farming|food|Kampot, Cambodia|o|2||farm pepper
Cardamom farming|food|Idukki, Kerala|d|2||farm cardamom
Cinnamon peeling|food|Galle, Sri Lanka|o|2||cook cinnamon peeling;make cinnamon peeling
Coconut climbing|food|Kollam, Kerala|d|2||cook coconut climbing;make coconut climbing
Rice planting|food|Kuttanad, Kerala|d|2||cook rice planting;make rice planting
Maple syrup making|food|Quebec City, Canada|o|2||make maple syrup
Honey tasting|food|Slovenia|oy|2|1220000|taste honey
Argan oil|food|Essaouira, Morocco|o|2||cook argan oil;make argan oil
Olive harvest|food|Kalamata, Greece|oy|2||cook olive harvest;make olive harvest
Oyster shucking|food|Galway, Ireland|oy|2||cook oyster shucking;make oyster shucking
Sushi rice|food|Tokyo, Japan|o|2||cook sushi rice;make sushi rice
Fish filleting|food|Tokyo, Japan|oy|2||cook fish filleting;make fish filleting
Knife skills|food|Paris, France|oy|2||cook knife skills;make knife skills
Sauce making|food|Lyon, France|oy|2||make sauce
Food plating|food|Copenhagen, Denmark|oy|2||cook food plating;make food plating
Molecular gastronomy|food|Girona, Spain|oy|2||cook molecular gastronomy;make molecular gastronomy
Sous vide|food|Lyon, France|oy|2||cook sous vide;make sous vide
Smoking meat|food|Kansas City, USA|oy|2||cook smoking meat;make smoking meat
Camp cooking|food|Yosemite, USA|oy|2||cook camp
Dutch oven cooking|food|Drakensberg, South Africa|oyc|2||cook dutch oven
Food criticism|food|Paris, France|oy|2||cook food criticism;make food criticism
Nutrition|food|Okinawa, Japan|oy|2||cook nutrition;make nutrition
Wine tasting|drink|Bordeaux, France|oy|21|110000|taste wine
Sommelier training|drink|Bordeaux, France|oy|21||
Champagne making|drink|Epernay, France|oc|21||make champagne
Port wine|drink|Porto, Portugal|o|21||
Sherry wine|drink|Jerez, Spain|o|21||
Chianti wine|drink|Siena, Italy|oc|21||
Georgian qvevri wine|drink|Kakheti, Georgia|oc|21||
Natural wine|drink|Loire Valley, France|oy|21||
Vineyard harvest|drink|Mendoza, Argentina|o|21||
Gin distilling|drink|London, England|o|21||distil gin
Tequila|drink|Tequila, Mexico|o|21|1500000|
Mezcal|drink|Oaxaca, Mexico|o|21||
Rum making|drink|Bridgetown, Barbados|o|21||make rum
Cognac blending|drink|Cognac, France|o|21||
Pisco|drink|Ica, Peru|o|21||
Bourbon|drink|Louisville, USA|o|21||
Japanese whisky|drink|Osaka, Japan|oc|21||
Irish whiskey|drink|Dublin, Ireland|oc|21||
Soju and makgeolli|drink|Seoul, South Korea|o|21||
Baijiu|drink|Chengdu, China|o|21||
Arrack|drink|Colombo, Sri Lanka|o|21||
Belgian beer|drink|Brussels, Belgium|oc|21||
Bavarian brewing|drink|Munich, Germany|oc|21||brew bavarian
Cider making|drink|Hereford, England|oy|21|1500000|make cider
Sidra pouring|drink|Oviedo, Spain|o|21||
Mead making|drink|Krakow, Poland|oy|21||make mead
Bartending|drink|Barcelona, Spain|oy|21||
Flair bartending|drink|Las Vegas, USA|oy|21||
Latte art|drink|Melbourne, Australia|oy|21||
Coffee roasting|drink|Melbourne, Australia|oy|21||roast coffee
Coffee farming|drink|Huila, Colombia|oy|21||farm coffee
Coffee cupping|drink|Addis Ababa, Ethiopia|oy|21||
Ethiopian coffee ceremony|drink|Addis Ababa, Ethiopia|oc|21||
Turkish coffee|drink|Istanbul, Turkey|oc|21||
Kerala filter coffee|drink|Wayanad, Kerala|dc|21||
Japanese tea ceremony|drink|Kyoto, Japan|oc|21||
Gongfu tea|drink|Chaozhou, China|o|21||
Matcha making|drink|Uji, Japan|o|21|3350000|make matcha
Darjeeling tea|drink|Darjeeling, West Bengal|dc|21||
Ceylon tea|drink|Nuwara Eliya, Sri Lanka|oc|21||
Moroccan mint tea|drink|Marrakech, Morocco|oc|21||
Afternoon tea|drink|London, England|o|21||
Yerba mate|drink|Buenos Aires, Argentina|o|21|673000|
Kava|drink|Suva, Fiji|o|21||
Herbal teas|drink|Kathmandu, Nepal|oy|21||
Savate|martial|Paris, France|o|9||
Eskrima|martial|Cebu, Philippines|o|9||
Arnis|martial|Manila, Philippines|o|9||
Vovinam|martial|Ho Chi Minh City, Vietnam|o|9||
Bokator|martial|Siem Reap, Cambodia|o|9||
Hapkido|martial|Seoul, South Korea|o|9||
Taekkyeon|martial|Chungju, South Korea|o|9||
Wing Chun|martial|Foshan, China|o|9||
Shaolin kung fu|martial|Shaolin, China|oc|9||
Wudang kung fu|martial|Wudang Mountains, China|oc|9||
Baguazhang|martial|Beijing, China|o|9||
Sanda|martial|Beijing, China|o|9||
Kendo|martial|Kyoto, Japan|o|9||
Iaido|martial|Tokyo, Japan|o|9||
Kyudo archery|martial|Kyoto, Japan|o|9||
Jujutsu|martial|Tokyo, Japan|o|9||
Naginata|martial|Kyoto, Japan|o|9||
Goju ryu karate|martial|Okinawa, Japan|o|9||
Shotokan karate|martial|Tokyo, Japan|oc|9||
Kyokushin karate|martial|Tokyo, Japan|o|9||
Fencing|martial|Paris, France|oy|9||
Historical European swordsmanship|martial|Dijon, France|o|9||
Glima|martial|Reykjavik, Iceland|o|9||
Schwingen|martial|Interlaken, Switzerland|o|9||
Oil wrestling|martial|Edirne, Turkey|o|9||
Mongolian wrestling|martial|Ulaanbaatar, Mongolia|oc|9||
Senegalese wrestling|martial|Dakar, Senegal|oc|9||
Lucha libre|martial|Mexico City, Mexico|o|9||
Kushti|martial|Kolhapur, Maharashtra|d|9||
Mardani khel|martial|Kolhapur, Maharashtra|d|9||
Pencak silat|martial|Bandung, Indonesia|o|9||
Sikaran|martial|Rizal, Philippines|o|9||
Qigong|martial|Wudang Mountains, China|o|9|301000|
Stage combat|martial|London, England|oy|9||
Stunt training|martial|Los Angeles, USA|oy|9||
Whip cracking|martial|Sydney, Australia|oy|9||
Knife throwing|martial|Texas, USA|oy|9||
Axe throwing|martial|Toronto, Canada|oy|9||
Horseback archery|martial|Cholpon-Ata, Kyrgyzstan|o|9||
Padel|sport|Marbella, Spain|oy|20||
Pickleball|sport|Miami, USA|oy|20||
Beach volleyball|sport|Rio de Janeiro, Brazil|oy|20||
Futsal|sport|Sao Paulo, Brazil|oy|20||
Sepak takraw|sport|Bangkok, Thailand|o|20||
Pelota|sport|Bilbao, Spain|o|20||
Hurling|sport|Kilkenny, Ireland|o|20||
Gaelic football|sport|Dublin, Ireland|oc|20||
Shinty|sport|Inverness, Scotland|o|20||
Curling|sport|Stirling, Scotland|o|20|1000000|
Highland games|sport|Braemar, Scotland|o|20||
Lawn bowls|sport|Edinburgh, Scotland|oy|20||
Croquet|sport|London, England|oy|20||
Netball|sport|Sydney, Australia|oy|20||
Baseball|sport|Santo Domingo, Dominican Republic|oy|20|1500000|
Softball|sport|Tokyo, Japan|oy|20||
American football|sport|Dallas, USA|oc|20||
Australian rules football|sport|Melbourne, Australia|oc|20||
Lacrosse|sport|Baltimore, USA|oy|20|450000|
Ice hockey|sport|Toronto, Canada|oy|20||
Handball|sport|Copenhagen, Denmark|oy|20||
Water polo|sport|Budapest, Hungary|oy|20|246000|
Ultimate frisbee|sport|Medellin, Colombia|oy|20||
Disc golf|sport|Tampere, Finland|oy|20||
Petanque|sport|Marseille, France|oy|20||
Bocce|sport|Rome, Italy|oy|20||
Kho kho|sport|Pune, Maharashtra|d|20||
Carrom|sport|Mumbai, Maharashtra|dy|20||
Billiards|sport|Sheffield, England|oy|20||
Racquetball|sport|San Diego, USA|oy|20||
Eton fives|sport|Eton, England|oyc|20||
Table football|sport|Hamburg, Germany|oy|20||
Esports|sport|Seoul, South Korea|oy|20||
Drone racing|sport|Zurich, Switzerland|oy|20||
Kart racing|sport|Milan, Italy|oy|20||
Rally driving|sport|Jyvaskyla, Finland|oy|20||
Ice driving|sport|Lapland, Finland|o|20||
Off road driving|sport|Moab, USA|oy|20||
Dirt biking|sport|Baja California, Mexico|oy|20||
Motorcycle track riding|sport|Barcelona, Spain|oy|20||ride motorcycle track
Mountain biking|sport|Whistler, Canada|oy|20|450000|
Road cycling|sport|Mallorca, Spain|oy|20||
BMX|sport|Los Angeles, USA|oy|20|201000|
Track cycling|sport|Manchester, England|oy|20||
Unicycling|sport|Tokyo, Japan|oy|20||
Inline skating|sport|Paris, France|oy|20||
Speed skating|sport|Heerenveen, Netherlands|oy|20||
Roller derby|sport|Austin, USA|oy|20||
Longboarding|sport|Lisbon, Portugal|oy|20||
Trampolining|sport|Beijing, China|oy|20||
Tumbling|sport|Bucharest, Romania|oy|20||
Cheerleading|sport|Dallas, USA|oy|20||
Aerobics|sport|Sofia, Bulgaria|oy|20|201000|
Equestrian show jumping|sport|Aachen, Germany|oy|20||
Dressage|sport|Lisbon, Portugal|oy|20||
Andalusian horsemanship|sport|Jerez, Spain|oc|20||
Gaucho riding|sport|Salta, Argentina|o|20||ride gaucho
Cowboy skills|sport|Cody, USA|o|20||
Rodeo|sport|Calgary, Canada|o|20||
Camel riding|sport|Jaisalmer, Rajasthan|dy|20||ride camel
Camel racing|sport|Dubai, UAE|o|20||
Sport fishing|sport|Cabo San Lucas, Mexico|oy|20||
Fly fishing|sport|Queenstown, New Zealand|oy|20||
Ice fishing|sport|Lapland, Finland|oy|20|246000|
Chinese net fishing|sport|Kochi, Kerala|dc|20||
Bouldering|adventure|Fontainebleau, France|oy|5|368000|
Sport climbing|adventure|Kalymnos, Greece|oy|5||
Trad climbing|adventure|Sheffield, England|oy|5||
Big wall climbing|adventure|Yosemite, USA|o|5||
Ice climbing|adventure|Ouray, USA|oy|5||
Mountaineering|adventure|Chamonix, France|oy|5|301000|
High altitude trekking|adventure|Namche Bazaar, Nepal|oy|5||
Via ferrata|adventure|Cortina d'Ampezzo, Italy|oy|5||
Canyoning|adventure|Interlaken, Switzerland|oy|5|165000|
Coasteering|adventure|Pembrokeshire, Wales|oy|5||
Slacklining|adventure|Munich, Germany|oy|5|110000|
Highlining|adventure|Moab, USA|oy|5||
Zip lining|adventure|Monteverde, Costa Rica|oy|5|301000|
Rope access|adventure|Aberdeen, Scotland|oy|5||
Trail running|sport|Chamonix, France|oy|5|135000|
Marathon training|sport|Iten, Kenya|oy|5|1830000|marathon;run marathon
Ultra running|sport|Chamonix, France|oy|5||
Sprinting|sport|Kingston, Jamaica|oy|5|450000|
Nordic walking|adventure|Helsinki, Finland|oyc|5||
Long distance walking|adventure|Santiago de Compostela, Spain|oy|5||
Shikoku pilgrimage walking|adventure|Tokushima, Japan|oc|5||
Orienteering|adventure|Uppsala, Sweden|oy|5||
Backpacking|adventure|Patagonia, Argentina|oy|5||
Bikepacking|adventure|Bishkek, Kyrgyzstan|oy|5||
Bicycle touring|adventure|Amsterdam, Netherlands|oy|5||
Crossfit|sport|Reykjavik, Iceland|oy|5|1220000|
Calisthenics|sport|Venice Beach, USA|oy|5|1000000|
Bodybuilding|sport|Los Angeles, USA|oy|5|368000|
Powerlifting|sport|Reykjavik, Iceland|oy|5|165000|
Olympic weightlifting|sport|Sofia, Bulgaria|oyc|5||
Strongman training|sport|Reykjavik, Iceland|o|5||
Handstands|sport|Bali, Indonesia|oy|5||
Acroyoga|sport|Koh Phangan, Thailand|oy|5|40500|
Aerial yoga|sport|Ubud, Indonesia|oy|5|110000|
Aerial silks|stage|Montreal, Canada|oy|5||
Trapeze|stage|Montreal, Canada|oy|5||
Contortion|sport|Ulaanbaatar, Mongolia|oy|5||
Tightrope walking|stage|Paris, France|oy|5||
Stilt walking|stage|Brussels, Belgium|oy|5||
Poi spinning|stage|Rotorua, New Zealand|oy|5||
Mobility training|sport|Copenhagen, Denmark|oy|5|201000|
Barre|sport|London, England|oy|5|368000|
Gyrotonic|sport|Berlin, Germany|oy|5||
Alexander technique|sport|London, England|oyc|5||
Zumba|sport|Cali, Colombia|oyc|5|368000|
Primal movement|sport|Costa Rica|oy|5||
Cold water swimming|adventure|Helsinki, Finland|oy|5||
Ice baths|adventure|Zakopane, Poland|oy|5||
Longboard surfing|water|Weligama, Sri Lanka|oy|12||
Bodyboarding|water|Gran Canaria, Spain|oy|12||
Windsurfing|water|Tarifa, Spain|oy|12|450000|
Wing foiling|water|Tarifa, Spain|oy|12||
Kite foiling|water|Tarifa, Spain|oy|12||
Wakeboarding|water|Orlando, USA|oy|12||
Water skiing|water|Orlando, USA|oy|12||
Wakesurfing|water|Austin, USA|oy|12||
Skimboarding|water|Laguna Beach, USA|oy|12||
Parasailing|water|Goa|dy|12|246000|
Flyboarding|water|Dubai, UAE|oy|12||
Jet skiing|water|Miami, USA|oy|12||
Springboard diving|water|Beijing, China|oy|12||
Open water swimming|water|Dover, England|oy|12||
Technical diving|water|Dahab, Egypt|oy|12||
Wreck diving|water|Coron, Philippines|oy|12||
Night diving|water|Koh Tao, Thailand|oy|12||
Coral planting|water|Gili Islands, Indonesia|oy|12||
Ama diving|water|Toba, Japan|o|12||
Haenyeo diving|water|Jeju, South Korea|o|12||
Pearl diving|water|Manama, Bahrain|o|12||
Spearfishing|water|Honolulu, USA|o|12||
Mermaid swimming|water|Manila, Philippines|oy|12||
Whitewater kayaking|water|Queenstown, New Zealand|oy|12||
Sea kayaking|water|Halong Bay, Vietnam|oy|12||
Canoeing|water|Ontario, Canada|oy|12|450000|
Outrigger canoe paddling|water|Honolulu, USA|o|12||
Packrafting|water|Anchorage, USA|oy|12||
Dragon boat racing|water|Hong Kong|oy|12||
Gondola rowing|water|Venice, Italy|o|12||
Kettuvallam houseboat handling|water|Alappuzha, Kerala|d|12||
Punting|water|Cambridge, England|o|12||
Yacht racing|water|Auckland, New Zealand|oy|12||
Yachtmaster|cert|Southampton, England|oycl|12||
Catamaran sailing|water|Phuket, Thailand|oy|12||
Dinghy sailing|water|Falmouth, England|oy|12||
Tall ship sailing|water|Bremerhaven, Germany|o|12||
Traditional Polynesian navigation|water|Hilo, USA|o|12||
Celestial navigation|water|Falmouth, England|oy|12||
Ice sailing|water|Lake Balaton, Hungary|o|12||
Powerboat racing|water|Como, Italy|oy|12||
Hang gliding|adventure|Rio de Janeiro, Brazil|oy|1||
Gliding|adventure|Omarama, New Zealand|oy|1||
Paramotoring|adventure|Albuquerque, USA|oy|1||
Indoor skydiving|adventure|Dubai, UAE|oy|1||
Helicopter flying|adventure|Queenstown, New Zealand|oy|1||fly helicopter
Seaplane flying|adventure|Vancouver, Canada|oy|1||fly seaplane
Aerobatic flying|adventure|Seville, Spain|oy|1||fly aerobatic
Microlight flying|adventure|Pokhara, Nepal|oy|1||fly microlight
Ski touring|adventure|Chamonix, France|oy|1||
Cross country skiing|adventure|Lillehammer, Norway|oy|1||
Ski jumping|adventure|Lahti, Finland|o|1||
Freestyle skiing|adventure|Whistler, Canada|oy|1||
Heli skiing|adventure|Revelstoke, Canada|o|1||
Telemark skiing|adventure|Morgedal, Norway|o|1||
Ski instructor training|adventure|Queenstown, New Zealand|oy|1||
Snowboard instructor training|adventure|Whistler, Canada|oy|1||
Snowshoeing|adventure|Chamonix, France|oy|1||
Sledging and luge|adventure|Innsbruck, Austria|oy|1||
Bobsleigh|adventure|St Moritz, Switzerland|o|1||
Snowmobiling|adventure|Lapland, Finland|o|1|165000|
Avalanche safety|adventure|Davos, Switzerland|oy|1||
Polar expedition training|adventure|Longyearbyen, Norway|o|1||
Reindeer herding|adventure|Kautokeino, Norway|o|1||
Volcano boarding|adventure|Leon, Nicaragua|o|1||
Sandboarding|adventure|Huacachina, Peru|oy|1||
Glacier walking|adventure|Skaftafell, Iceland|o|1||
Bushcraft|adventure|Lapland, Finland|oy|18||
Fire making|adventure|Lapland, Finland|oy|18||make fire
Shelter building|adventure|Lapland, Finland|oy|18||build shelter
Desert survival|adventure|Wadi Rum, Jordan|oy|18||
Jungle survival|adventure|Taman Negara, Malaysia|o|18||
Sea survival|adventure|Southampton, England|oy|18||
Bedouin desert life|adventure|Wadi Rum, Jordan|oc|18||
Nomad herding|adventure|Kharkhorin, Mongolia|o|18||
Eagle hunting|adventure|Olgii, Mongolia|o|18||
Husky mushing|adventure|Alta, Norway|o|18||
Wild camping|adventure|Highlands, Scotland|oy|18|11100000|
Campfire cooking|adventure|Kruger, South Africa|oy|18||cook campfire
Safari guiding|adventure|Hoedspruit, South Africa|o|18|4090000|
Mountain guiding|adventure|Kathmandu, Nepal|oy|18||
Ski patrol|adventure|Whistler, Canada|oy|18||
Lighthouse keeping|adventure|Bergen, Norway|oy|18||
Animal tracking|adventure|Hoedspruit, South Africa|oy|18||
Permaculture|nature|Auroville, Tamil Nadu|dy|11||
Organic farming|nature|Kerala, India|dy|11||farm organic
Biodynamic farming|nature|Dornach, Switzerland|oy|11||farm biodynamic
Regenerative farming|nature|Vermont, USA|oy|11||farm regenerative
Urban farming|nature|Havana, Cuba|oy|11||farm urban
Hydroponics|nature|Amsterdam, Netherlands|oy|11||
Vertical farming|nature|Singapore|oy|11||farm vertical
Mushroom growing|nature|Portland, USA|oy|11||grow mushroom
Composting|nature|Kerala, India|dy|11||
Seed saving|nature|Dehradun, Uttarakhand|dy|11||
Food forests|nature|Chiang Mai, Thailand|oy|11||
Agroforestry|nature|San Jose, Costa Rica|oy|11||
Tree surgery|nature|London, England|oy|11||
Tree planting|nature|Eugene, USA|oy|11||
Forest management|nature|Freiburg, Germany|oy|11||
Rewilding|nature|Sussex, England|oy|11||
Beach cleaning and ocean plastic|nature|Bali, Indonesia|oy|11||
Miyawaki forests|nature|Yokohama, Japan|oc|11||
Japanese gardening|nature|Kyoto, Japan|oc|11||
English gardening|nature|London, England|oc|11||
Orchid growing|nature|Chiang Mai, Thailand|oy|11||grow orchid
Tulip growing|nature|Lisse, Netherlands|o|11||grow tulip
Topiary|nature|Levens, England|oy|11||
Medicinal plants|nature|Kottakkal, Kerala|dy|11||
Herbalism|nature|Asheville, USA|oy|11||
Botany|nature|London, England|oy|11||
Goat farming|nature|Provence, France|oy|11||farm goat
Sheep shearing|nature|Christchurch, New Zealand|oy|11||
Sheepdog handling|nature|Bala, Wales|o|11||
Horse whispering|nature|Cody, USA|oy|11||
Horse grooming|nature|Lambourn, England|oy|11||
Veterinary volunteering|nature|Goa|dy|11||
Wildlife rehabilitation|nature|San Jose, Costa Rica|oy|11||
Sloth care|nature|Puerto Viejo, Costa Rica|o|11||
Turtle conservation|nature|Tortuguero, Costa Rica|o|11||
Orangutan conservation|nature|Kumai, Indonesia|o|11||
Whale watching and research|nature|Husavik, Iceland|o|11||
Shark conservation|nature|Gansbaai, South Africa|o|11||
Elephant conservation|nature|Chiang Mai, Thailand|oy|11||
Tiger tracking|nature|Ranthambore, Rajasthan|d|11||
Snow leopard tracking|nature|Leh, Ladakh|d|11||
Gorilla tracking|nature|Musanze, Rwanda|o|11||
Butterfly farming|nature|Penang, Malaysia|oy|11||farm butterfly
Fish farming|nature|Bergen, Norway|oy|11||farm fish
Aquaponics|nature|Honolulu, USA|oy|11||
Seaweed farming|nature|Zanzibar, Tanzania|oy|11||farm seaweed
Pearl farming|nature|Broome, Australia|oy|11||farm pearl
Oyster farming|nature|Arcachon, France|oy|11||farm oyster
Parrot training|nature|Sydney, Australia|oy|11||
Astronomy|nature|Mauna Kea, USA|oy|23|450000|
Volcanology|nature|Hilo, USA|o|23||
Glaciology|nature|Longyearbyen, Norway|o|23||
Marine biology|nature|Panama City, Panama|oy|23||
Oceanography|nature|San Diego, USA|oy|23||
Ecology|nature|San Jose, Costa Rica|oy|23||
Ornithology|nature|Quito, Ecuador|oy|23||
Entomology|nature|San Jose, Costa Rica|oy|23||
Palaeontology|nature|Drumheller, Canada|oy|23||
Dinosaur digging|nature|Drumheller, Canada|o|23||
Fossil hunting|nature|Lyme Regis, England|oy|23||
Meteorite hunting|nature|Atacama Desert, Chile|o|23||
Gold panning|nature|Dawson City, Canada|o|23||
Gem hunting|nature|Ratnapura, Sri Lanka|oy|23||
Weather forecasting|nature|Reading, England|oy|23||
Mapping and GIS|nature|Zurich, Switzerland|oy|23||
Climate science|nature|Bergen, Norway|oy|23||
Renewable energy|nature|Copenhagen, Denmark|oy|23||
Zero waste living|nature|Kamikatsu, Japan|oy|23||
Nature journaling|nature|Yosemite, USA|oy|23||
Forest bathing|nature|Yakushima, Japan|oy|23||
Soundscape recording|nature|Quito, Ecuador|oy|23||
Astro tourism guiding|nature|Hanle, Ladakh|d|23||
Argentine folk dance|dance|Salta, Argentina|oc|7||
Cuban salsa|dance|Havana, Cuba|oc|7||
Colombian salsa|dance|Cali, Colombia|oc|7||
Merengue|dance|Santo Domingo, Dominican Republic|o|7||merengue dance
Forro|dance|Recife, Brazil|o|7||forro dance
Zouk|dance|Rio de Janeiro, Brazil|o|7||zouk dance
Cumbia|dance|Barranquilla, Colombia|o|7||cumbia dance
Milonga|dance|Buenos Aires, Argentina|o|7||milonga dance
Reggaeton dance|dance|San Juan, Puerto Rico|o|7||
Soca dance|dance|Port of Spain, Trinidad and Tobago|o|7||
Viennese waltz|dance|Vienna, Austria|oc|7||
Lindy hop|dance|Herrang, Sweden|o|7||
Charleston|dance|New York, USA|o|7||charleston dance
Boogie woogie|dance|Munich, Germany|o|7||
Line dancing|dance|Nashville, USA|o|7||
Square dance|dance|Asheville, USA|o|7||
Clogging|dance|Asheville, USA|o|7||clogging dance
Scottish ceilidh dance|dance|Edinburgh, Scotland|oc|7||
Morris dancing|dance|Oxford, England|o|7||
Polka|dance|Prague, Czechia|o|7||polka dance
Greek folk dance|dance|Athens, Greece|oc|7||
Zeibekiko|dance|Athens, Greece|o|7||zeibekiko dance
Bulgarian folk dance|dance|Plovdiv, Bulgaria|oc|7||
Georgian dance|dance|Tbilisi, Georgia|oc|7||
Whirling dervish|dance|Konya, Turkey|o|7||
Uzbek dance|dance|Tashkent, Uzbekistan|oc|7||
Sevillanas|dance|Seville, Spain|o|7||sevillanas dance
Jota|dance|Zaragoza, Spain|o|7||jota dance
Tarantella|dance|Lecce, Italy|o|7||tarantella dance
Sabar dance|dance|Dakar, Senegal|o|7||
Gumboot dance|dance|Johannesburg, South Africa|o|7||
Amapiano dance|dance|Johannesburg, South Africa|o|7||
Azonto|dance|Accra, Ghana|o|7||azonto dance
Khmer classical dance|dance|Phnom Penh, Cambodia|oc|7||
Thai classical dance|dance|Bangkok, Thailand|oc|7||
Javanese dance|dance|Yogyakarta, Indonesia|oc|7||
Kandyan dance|dance|Kandy, Sri Lanka|oc|7||
Nihon buyo|dance|Kyoto, Japan|oc|7||
Butoh|dance|Tokyo, Japan|o|7||butoh dance
Korean fan dance|dance|Seoul, South Korea|oc|7||
Lion dance|dance|Hong Kong|o|7||
Chinese classical dance|dance|Beijing, China|oc|7||
Haka|dance|Rotorua, New Zealand|o|7||haka dance
Tahitian dance|dance|Papeete, French Polynesia|oc|7||
Tinikling|dance|Leyte, Philippines|o|7||tinikling dance
Bihu|dance|Guwahati, Assam|d|7||bihu dance
Kolattam|dance|Hyderabad, Telangana|d|7||kolattam dance
Dandiya|dance|Ahmedabad, Gujarat|d|7||dandiya dance
Kalbelia|dance|Jodhpur, Rajasthan|d|7||kalbelia dance
Giddha|dance|Patiala, Punjab|d|7||giddha dance
Rouf|dance|Srinagar, Kashmir|d|7||rouf dance
Karakattam|dance|Madurai, Tamil Nadu|d|7||karakattam dance
Kavadi attam|dance|Palani, Tamil Nadu|d|7||
Oppana|dance|Malappuram, Kerala|d|7||oppana dance
Margamkali|dance|Kottayam, Kerala|d|7||margamkali dance
Kolkali|dance|Kozhikode, Kerala|d|7||kolkali dance
Mudiyettu|dance|Ernakulam, Kerala|d|7||mudiyettu dance
Padayani|dance|Pathanamthitta, Kerala|d|7||padayani dance
Bhavai|dance|Mehsana, Gujarat|d|7||bhavai dance
Dollu kunitha|dance|Shivamogga, Karnataka|d|7||
Gotipua|dance|Raghurajpur, Odisha|d|7||gotipua dance
Breakdancing|dance|New York, USA|oy|7||
House dance|dance|Chicago, USA|oy|7||
Krump|dance|Los Angeles, USA|oy|7||krump dance
Voguing|dance|New York, USA|oy|7||voguing dance
Waacking|dance|Los Angeles, USA|oy|7||waacking dance
Twerking|dance|New Orleans, USA|oy|7||twerking dance
Jazz dance|dance|New York, USA|oy|7||
Musical theatre dance|dance|London, England|oy|7||
Modern dance|dance|New York, USA|oy|7||
Contact improvisation|dance|Freiburg, Germany|oy|7||
Tanztheater|dance|Wuppertal, Germany|oy|7||tanztheater dance
Dance teaching|dance|London, England|oy|7||
Choreography|dance|Brussels, Belgium|oy|7||choreography dance
Burlesque|dance|Paris, France|oy|7||burlesque dance
Heels dance|dance|Los Angeles, USA|oy|7||
First dance|dance|Vienna, Austria|oy|7||
Shuffle dance|dance|Melbourne, Australia|oy|7||
West coast swing|dance|Los Angeles, USA|oy|7||
Quickstep|dance|Blackpool, England|oy|7||quickstep dance
Foxtrot|dance|Blackpool, England|oy|7||foxtrot dance
Paso doble|dance|Madrid, Spain|oy|7||
Jive|dance|Blackpool, England|oy|7||jive dance
Flamenco guitar|music|Granada, Spain|o|15||
Classical guitar|music|Granada, Spain|o|15||
Blues guitar|music|Clarksdale, USA|o|15||
Slide guitar|music|Clarksdale, USA|o|15||
Electric guitar|music|London, England|oy|15|550000|
Bass guitar|music|London, England|oy|15|246000|
Fingerstyle guitar|music|Nashville, USA|oy|15||
Portuguese guitar|music|Coimbra, Portugal|oc|15||
Mandolin|music|Naples, Italy|oy|15|301000|
Bluegrass|music|Nashville, USA|o|15||
Bouzouki|music|Athens, Greece|o|15||
Saz|music|Istanbul, Turkey|o|15||
Santoor|music|Srinagar, Kashmir|d|15||
Sarod|music|Kolkata, West Bengal|d|15||
Sarangi|music|Jodhpur, Rajasthan|d|15||
Esraj|music|Santiniketan, West Bengal|d|15||
Dilruba|music|Amritsar, Punjab|d|15||
Harmonium|music|Kolkata, West Bengal|d|15||
Bansuri|music|Varanasi, Uttar Pradesh|d|15||
Shehnai|music|Varanasi, Uttar Pradesh|d|15||
Nadaswaram|music|Thanjavur, Tamil Nadu|d|15||
Ghatam|music|Chennai, Tamil Nadu|d|15||
Kanjira|music|Chennai, Tamil Nadu|d|15||
Morsing|music|Jodhpur, Rajasthan|d|15||
Edakka|music|Thrissur, Kerala|d|15||
Maddalam|music|Palakkad, Kerala|d|15||
Thavil|music|Thanjavur, Tamil Nadu|d|15||
Dhol|music|Amritsar, Punjab|d|15||
Pakhawaj|music|Nathdwara, Rajasthan|d|15||
Parai|music|Madurai, Tamil Nadu|d|15||
Nagara|music|Guwahati, Assam|d|15||
Khol|music|Imphal, Manipur|d|15||
Rabab|music|Srinagar, Kashmir|d|15||
Erhu|music|Beijing, China|o|15||
Guzheng|music|Xi'an, China|o|15||
Pipa|music|Shanghai, China|o|15||
Dizi|music|Hangzhou, China|o|15||
Koto|music|Kyoto, Japan|o|15||
Shamisen|music|Tokyo, Japan|o|15||
Shakuhachi|music|Kyoto, Japan|o|15||
Taiko drumming|music|Sado, Japan|o|15||
Gayageum|music|Seoul, South Korea|o|15||
Janggu|music|Seoul, South Korea|o|15||
Dan bau|music|Hanoi, Vietnam|o|15||
Angklung|music|Bandung, Indonesia|o|15||
Morin khuur|music|Ulaanbaatar, Mongolia|o|15||
Kora|music|Banjul, Gambia|o|15||
Mbira|music|Harare, Zimbabwe|o|15||
Talking drum|music|Oyo, Nigeria|o|15||
Afro Cuban percussion|music|Havana, Cuba|o|15||
Samba drumming|music|Rio de Janeiro, Brazil|o|15||
Berimbau|music|Salvador, Brazil|o|15||
Bossa nova|music|Rio de Janeiro, Brazil|o|15|301000|
Charango|music|Cusco, Peru|o|15||
Pan flute|music|La Paz, Bolivia|o|15||
Andean music|music|Cusco, Peru|oc|15||
Steelpan|music|Port of Spain, Trinidad and Tobago|o|15||
Reggae|music|Kingston, Jamaica|o|15|368000|
Mariachi|music|Guadalajara, Mexico|o|15||
Didgeridoo|music|Darwin, Australia|o|15|301000|
Irish fiddle|music|Galway, Ireland|oc|15||
Tin whistle|music|Galway, Ireland|o|15||
Bodhran|music|Galway, Ireland|o|15||
Irish harp|music|Dublin, Ireland|oc|15||
Scottish fiddle|music|Shetland, Scotland|oc|15||
Hardanger fiddle|music|Bergen, Norway|o|15||
Nyckelharpa|music|Uppsala, Sweden|o|15||
Alphorn|music|Interlaken, Switzerland|o|15||
Yodelling|music|Appenzell, Switzerland|o|15|368000|
Hurdy gurdy|music|Lyon, France|o|15||
Church organ|music|Leipzig, Germany|o|15||
Harpsichord|music|Leipzig, Germany|oy|15||
Harp|music|Dublin, Ireland|oy|15|301000|
Viola|music|Vienna, Austria|oy|15|368000|
Double bass|music|Prague, Czechia|oy|15||
French horn|music|Vienna, Austria|oyc|15||
Trombone|music|New Orleans, USA|oy|15|368000|
Tuba|music|Munich, Germany|oy|15|368000|
Oboe|music|Berlin, Germany|oy|15|368000|
Bassoon|music|Berlin, Germany|oy|15||
Piccolo|music|Paris, France|oy|15|550000|
Recorder|music|Amsterdam, Netherlands|oy|15|368000|
Marimba|music|Oaxaca, Mexico|oy|15||
Cajon|music|Lima, Peru|oy|15|246000|
Conga|music|Havana, Cuba|oy|15||
Bongo|music|Havana, Cuba|oy|15|550000|
Darbuka|music|Cairo, Egypt|oy|15||
Singing bowls|music|Kathmandu, Nepal|oy|15||
Synthesizers|music|Berlin, Germany|oy|15||
Modular synthesis|music|Berlin, Germany|oy|15||
Beatmaking|music|Atlanta, USA|oy|15||
Music production|music|Berlin, Germany|oy|15|301000|
Mixing and mastering|music|London, England|oy|15||
Techno production|music|Berlin, Germany|oy|15||
Turntablism|music|New York, USA|oy|15||
Beatboxing|music|London, England|oy|15|246000|
Opera singing|music|Verona, Italy|oy|15|2240000|sing opera
Gospel singing|music|New York, USA|oy|15||sing gospel
Jazz singing|music|New Orleans, USA|oy|15||sing jazz
Dhrupad|music|Varanasi, Uttar Pradesh|d|15||
Khayal|music|Pune, Maharashtra|d|15||
Thumri|music|Varanasi, Uttar Pradesh|d|15||
Qawwali|music|Delhi|d|15||
Sufi singing|music|Ajmer, Rajasthan|dc|15||sing sufi
Kirtan|music|Vrindavan, Uttar Pradesh|d|15|74000|
Rabindra Sangeet|music|Santiniketan, West Bengal|dc|15||
Bhangra singing|music|Amritsar, Punjab|d|15||sing bhangra
Manganiyar music|music|Jaisalmer, Rajasthan|dc|15||
Sopana sangeetham|music|Guruvayur, Kerala|d|15||
Mappila songs|music|Malappuram, Kerala|d|15||
Vanchipattu|music|Alappuzha, Kerala|d|15||
Gregorian chant|music|Solesmes, France|oc|15||
Bulgarian choir singing|music|Sofia, Bulgaria|oc|15||sing bulgarian choir
Georgian polyphony|music|Svaneti, Georgia|oc|15||
Corsican polyphony|music|Calvi, France|oc|15||
Joik|music|Kautokeino, Norway|o|15||
Arabic maqam singing|music|Cairo, Egypt|oc|15||sing arabic maqam
Rebetiko|music|Athens, Greece|o|15||
Fado|music|Lisbon, Portugal|o|15||
Enka|music|Tokyo, Japan|o|15||
K-pop singing|music|Seoul, South Korea|oc|15||sing k-pop
Choir singing|music|Tallinn, Estonia|oy|15||sing choir
Conducting|music|Vienna, Austria|oy|15||
Music theory|music|Vienna, Austria|oy|15|450000|
Music therapy|music|Vienna, Austria|oy|15||
Sight reading|music|London, England|oy|15||
Improvisation|music|New York, USA|oy|15||
Busking|music|Dublin, Ireland|oy|15||
Songwriting for film|music|Mumbai, Maharashtra|dy|15||
Piano tuning|music|Vienna, Austria|oy|15||
Kabuki|stage|Tokyo, Japan|o|25||
Noh theatre|stage|Kyoto, Japan|oc|25||
Bunraku puppets|stage|Osaka, Japan|o|25||
Rakugo storytelling|stage|Tokyo, Japan|o|25||
Peking opera|stage|Beijing, China|oc|25||
Wayang kulit shadow puppets|stage|Yogyakarta, Indonesia|o|25||
Water puppetry|stage|Hanoi, Vietnam|o|25||
Rajasthani puppetry|stage|Udaipur, Rajasthan|dc|25||
Tholpavakoothu|stage|Palakkad, Kerala|d|25||
Tolu bommalata|stage|Nimmalakunta, Andhra Pradesh|d|25||
Nautanki|stage|Kanpur, Uttar Pradesh|d|25||
Jatra|stage|Kolkata, West Bengal|d|25||
Tamasha|stage|Pune, Maharashtra|d|25||
Therukoothu|stage|Kanchipuram, Tamil Nadu|d|25||
Chakyar koothu|stage|Thrissur, Kerala|d|25||
Commedia dell arte|stage|Venice, Italy|o|25||
Mime|stage|Paris, France|o|25||
Clowning|stage|Paris, France|o|25||
Method acting|stage|New York, USA|o|25||act method
Shakespeare acting|stage|Stratford-upon-Avon, England|oc|25||act shakespeare
Improv comedy|stage|Chicago, USA|oy|25||
Sketch comedy|stage|London, England|oy|25||
Musical theatre|stage|London, England|oy|25||
Voice acting|stage|Los Angeles, USA|oy|25||act voice
Voice training|stage|London, England|oy|25||
Accent training|stage|London, England|oy|25||
Dubbing|stage|Mumbai, Maharashtra|dy|25||
Screen acting|stage|Mumbai, Maharashtra|dy|25||act screen
Theatre directing|stage|Berlin, Germany|oy|25||
Stage design|stage|Prague, Czechia|oy|25|12100|
Stage lighting|stage|London, England|oy|25||
Ventriloquism|stage|Las Vegas, USA|oy|25||
Mentalism|stage|Las Vegas, USA|oy|25||
Close up magic|stage|Barcelona, Spain|oy|25||
Street performance|stage|Edinburgh, Scotland|oy|25||
Slam poetry|stage|Chicago, USA|oy|25||
Irish storytelling|stage|Galway, Ireland|oc|25||
Kathaprasangam|stage|Kollam, Kerala|d|25||
Harikatha|stage|Chennai, Tamil Nadu|d|25||
Dastangoi|stage|Delhi|d|25||
Debate|stage|Oxford, England|oy|25||
Toastmaster speaking|stage|London, England|oy|25||
TV presenting|stage|London, England|oyc|25||
Event hosting|stage|Dubai, UAE|oy|25||
Cosplay|stage|Tokyo, Japan|oy|25||
Drag performance|stage|Berlin, Germany|oy|25||
Fashion modelling|stage|Milan, Italy|oy|25||
Welsh|lang|Caernarfon, Wales|oc|24||
Scottish Gaelic|lang|Isle of Skye, Scotland|oc|24||
Basque|lang|Bilbao, Spain|oc|24||
Catalan|lang|Barcelona, Spain|oc|24||
Galician|lang|Santiago de Compostela, Spain|oc|24||
Danish|lang|Copenhagen, Denmark|oc|24||
Norwegian|lang|Oslo, Norway|oc|24||
Icelandic|lang|Reykjavik, Iceland|oc|24||
Hungarian|lang|Budapest, Hungary|oc|24||
Czech|lang|Prague, Czechia|oc|24||
Slovak|lang|Bratislava, Slovakia|oc|24||
Romanian|lang|Bucharest, Romania|oc|24||
Bulgarian|lang|Sofia, Bulgaria|oc|24||
Serbian|lang|Belgrade, Serbia|oc|24||
Croatian|lang|Zagreb, Croatia|oc|24||
Slovenian|lang|Ljubljana, Slovenia|oc|24||
Albanian|lang|Tirana, Albania|oc|24||
Estonian|lang|Tallinn, Estonia|oc|24||
Latvian|lang|Riga, Latvia|oc|24||
Lithuanian|lang|Vilnius, Lithuania|oc|24||
Georgian|lang|Tbilisi, Georgia|oc|24||
Armenian|lang|Yerevan, Armenia|oc|24||
Azerbaijani|lang|Baku, Azerbaijan|oc|24||
Kazakh|lang|Almaty, Kazakhstan|oc|24||
Uzbek|lang|Samarkand, Uzbekistan|oc|24||
Mongolian|lang|Ulaanbaatar, Mongolia|oc|24||
Tibetan|lang|Dharamshala, Himachal Pradesh|dc|24||
Sinhala|lang|Colombo, Sri Lanka|oc|24||
Khmer|lang|Siem Reap, Cambodia|oc|24||
Lao|lang|Luang Prabang, Laos|oc|24||
Malay|lang|Kuala Lumpur, Malaysia|oc|24||
Tagalog|lang|Manila, Philippines|oc|24||
Javanese|lang|Yogyakarta, Indonesia|oc|24||
Hawaiian|lang|Hilo, USA|oc|24||
Maori|lang|Rotorua, New Zealand|oc|24||
Samoan|lang|Apia, Samoa|oc|24||
Amharic|lang|Addis Ababa, Ethiopia|oc|24||
Zulu|lang|Durban, South Africa|oc|24||
Xhosa|lang|Cape Town, South Africa|oc|24||
Afrikaans|lang|Cape Town, South Africa|oc|24||
Yoruba|lang|Ibadan, Nigeria|oc|24||
Wolof|lang|Dakar, Senegal|oc|24||
Twi|lang|Kumasi, Ghana|oc|24||
Moroccan Arabic|lang|Fez, Morocco|oc|24||
Egyptian Arabic|lang|Cairo, Egypt|oc|24||
Levantine Arabic|lang|Amman, Jordan|oc|24||
Quechua|lang|Cusco, Peru|oc|24||
Nahuatl|lang|Puebla, Mexico|oc|24||
Guarani|lang|Asuncion, Paraguay|oc|24||
Brazilian Portuguese|lang|Rio de Janeiro, Brazil|oc|24||
Latin|lang|Rome, Italy|oc|24||
Ancient Greek|lang|Athens, Greece|oc|24||
Pali|lang|Kandy, Sri Lanka|oc|24||
Odia|lang|Bhubaneswar, Odisha|dc|24||
Assamese|lang|Guwahati, Assam|dc|24||
Tulu|lang|Mangaluru, Karnataka|dc|24||
Sindhi|lang|Ahmedabad, Gujarat|dc|24||
Maithili|lang|Madhubani, Bihar|dc|24||
Esperanto|lang|Bialystok, Poland|o|24||
Braille|mind|Paris, France|oyc|24||
Morse code|mind|Bletchley, England|oyc|24||
Hieroglyphs|mind|Luxor, Egypt|o|24||
Kanji|mind|Kyoto, Japan|oc|24||
Vipassana|wellness|Igatpuri, Maharashtra|dc|22|165000|
Zen meditation|wellness|Kyoto, Japan|oc|22||
Tibetan Buddhist meditation|wellness|Dharamshala, Himachal Pradesh|dc|22||
Thai forest meditation|wellness|Ubon Ratchathani, Thailand|oc|22||
Transcendental meditation|wellness|Rishikesh, Uttarakhand|d|22|673000|
Mindfulness|wellness|Plum Village, France|oy|22||
Silent retreat|wellness|Chiang Mai, Thailand|oy|22||
Journaling|wellness|Ubud, Indonesia|oy|22||
Kundalini yoga|wellness|Rishikesh, Uttarakhand|dc|22|74000|
Ashtanga yoga|wellness|Mysuru, Karnataka|dc|22|110000|
Iyengar yoga|wellness|Pune, Maharashtra|dc|22|40500|
Sivananda yoga|wellness|Neyyar Dam, Kerala|dc|22||
Hatha yoga|wellness|Rishikesh, Uttarakhand|dc|22|165000|
Isha yoga|wellness|Coimbatore, Tamil Nadu|dc|22||
Vinyasa yoga|wellness|Ubud, Indonesia|oy|22|110000|
Yin yoga|wellness|Koh Phangan, Thailand|oy|22|135000|
Prenatal yoga|wellness|Ubud, Indonesia|oy|22|49500|
Yoga nidra|wellness|Rishikesh, Uttarakhand|dy|22|165000|
Pranayama|wellness|Rishikesh, Uttarakhand|dy|22|90500|
Sound healing|wellness|Ubud, Indonesia|oy|22|49500|
Reiki|wellness|Kyoto, Japan|oyc|22|368000|
Shiatsu|wellness|Tokyo, Japan|o|22||
Balinese massage|wellness|Ubud, Indonesia|oc|22||
Lomi lomi massage|wellness|Kauai, USA|o|22||
Swedish massage|wellness|Stockholm, Sweden|oc|22||
Kerala massage|wellness|Kovalam, Kerala|dc|22||
Kalari massage|wellness|Thrissur, Kerala|d|22||
Hammam ritual|wellness|Marrakech, Morocco|o|22||
Finnish sauna|wellness|Tampere, Finland|oc|22||
Onsen bathing|wellness|Beppu, Japan|o|22||
Temazcal|wellness|Tulum, Mexico|o|22||
Reflexology|wellness|Taipei, Taiwan|oy|22|246000|
Aromatherapy|wellness|Grasse, France|oy|22||
Digital detox|wellness|Kerala, India|dy|22||
Laughter yoga|wellness|Mumbai, Maharashtra|dy|22||
Forest therapy guiding|wellness|Yakushima, Japan|o|22||
Camino pilgrimage|wellness|Santiago de Compostela, Spain|oc|22||
Stoicism|wellness|Athens, Greece|oy|22||
Buddhist philosophy|wellness|Bodh Gaya, Bihar|dyc|22||
Vedanta|wellness|Rishikesh, Uttarakhand|d|22||
Sufism|wellness|Konya, Turkey|oy|22||
Taoism|wellness|Wudang Mountains, China|o|22||
Existentialism|wellness|Paris, France|oy|22||
Ethics|wellness|Oxford, England|oy|22||
Copywriting|mind|New York, USA|oy|27||
Travel writing|mind|Lisbon, Portugal|oy|27||write travel
Novel writing|mind|Paris, France|oy|27||write novel
Writing poetry|mind|Dublin, Ireland|oy|27|673000|
Haiku|mind|Matsuyama, Japan|oy|27||
Memoir writing|mind|Santa Fe, USA|oy|27|135000|write memoir
Journalism|mind|London, England|oy|27||
Podcasting|mind|New York, USA|oy|27||
Data science|tech|San Francisco, USA|oy|27||
Python|tech|Bengaluru, Karnataka|dyc|27|4090000|
Blockchain|tech|Zug, Switzerland|oy|27||
Machine learning|tech|Montreal, Canada|oy|27||
Hardware hacking|tech|Shenzhen, China|oy|27||
Design thinking|mind|Stanford, USA|oy|27||
Hospitality management|mind|Lausanne, Switzerland|oy|27||
Event planning|mind|Dubai, UAE|oy|27||
Wedding planning|mind|Udaipur, Rajasthan|dy|27|201000|
Social entrepreneurship|mind|Dhaka, Bangladesh|oy|27||
Kaizen and Toyota way|mind|Toyota, Japan|o|27||
Ikigai|mind|Okinawa, Japan|o|27||
Diplomacy|mind|Geneva, Switzerland|oy|27||
Mediation|mind|Geneva, Switzerland|oy|27||
Human rights|mind|The Hague, Netherlands|oy|27||
Critical thinking|mind|Oxford, England|oy|27||
Formal logic|mind|Vienna, Austria|oy|27||
Game theory|mind|Princeton, USA|oy|27||
Go game|mind|Seoul, South Korea|oy|27||
Mahjong|mind|Hong Kong|o|27||
Backgammon|mind|Istanbul, Turkey|oy|27||
Poker|mind|Las Vegas, USA|oy|27||
Contract bridge|mind|London, England|oy|27||
Dungeons and Dragons|mind|Lake Geneva, USA|oyc|27||
Escape room design|mind|Budapest, Hungary|oy|27||
Abacus|mind|Tokyo, Japan|oy|27||
Genealogy|mind|Dublin, Ireland|oy|27||
Egyptology|mind|Luxor, Egypt|o|27||
Museum work|mind|London, England|oy|27||
Heritage walks|mind|Delhi|dy|27||
Tour guiding|mind|Rome, Italy|oy|27||
Teaching abroad|mind|Bangkok, Thailand|oy|27||
Montessori teaching|mind|Perugia, Italy|oc|27||
Reggio Emilia teaching|mind|Reggio Emilia, Italy|oc|27||
Waldorf teaching|mind|Stuttgart, Germany|oc|27||
Finnish teaching methods|mind|Helsinki, Finland|oc|27||
Butler training|mind|London, England|oy|27||
Etiquette|mind|Montreux, Switzerland|oy|27||
Flight attendant training|mind|Dubai, UAE|oy|27||
Yacht crew training|mind|Antibes, France|oy|27||
Astrology|mind|Varanasi, Uttar Pradesh|dy|27||
Vedic astrology|mind|Varanasi, Uttar Pradesh|dc|27|110000|
Tarot|mind|London, England|oy|27||
Palmistry|mind|Kochi, Kerala|dy|27||
Numerology|mind|Mumbai, Maharashtra|dy|27||
Feng shui|mind|Hong Kong|o|27||
Vastu|mind|Thrissur, Kerala|d|27||
Kohl and Berber make-up|style|Marrakech, Morocco|o|13||
Geisha make-up|style|Kyoto, Japan|o|13||
K-beauty skincare|style|Seoul, South Korea|oc|13||
Eyebrow threading|style|Mumbai, Maharashtra|dy|13||
Facial massage|style|Tokyo, Japan|oy|13||
Hair colouring|style|London, England|oy|13||
Balayage|style|Paris, France|oy|13||
Afro hair braiding|style|Accra, Ghana|o|13||
Dreadlocks|style|Kingston, Jamaica|oy|13||
Wig making|style|London, England|oy|13||make wig
Beard grooming|style|Istanbul, Turkey|oy|13|550000|
Turkish barbering|style|Istanbul, Turkey|oc|13||
Turban tying|style|Jodhpur, Rajasthan|d|13||
Sari pleating|style|Kolkata, West Bengal|d|13||
Kimono dressing|style|Kyoto, Japan|o|13||
Hijab styling|style|Istanbul, Turkey|oy|13||
Colour analysis|style|Seoul, South Korea|oy|13||
Fashion styling|style|Milan, Italy|oy|13||
Fashion illustration|style|Paris, France|oy|13||
Vintage shopping|style|Tokyo, Japan|oy|13||
Sneaker design|style|Portland, USA|oy|13||
Sustainable fashion|style|Copenhagen, Denmark|oy|13||
Textile design|style|Ahmedabad, Gujarat|dy|13|22200|
Perfume appreciation|style|Paris, France|oy|13||
Watch collecting|style|Geneva, Switzerland|oy|13||
Runway walking|style|Milan, Italy|oy|13||
Special occasion hair|style|London, England|oy|13||
Prosthetic make-up|style|London, England|oy|13||
Theatre wigs and make-up|style|London, England|oy|13||
PADI rescue diver|cert|Koh Tao, Thailand|oyc|16||
PADI divemaster|cert|Koh Tao, Thailand|oycl|16||
PADI instructor course|cert|Koh Tao, Thailand|oycl|16||
SSI open water|cert|Gili Islands, Indonesia|oyc|16||
AIDA freediving|cert|Dahab, Egypt|oyc|16||
RYA day skipper|cert|Southampton, England|oyc|16||
RYA powerboat|cert|Southampton, England|oyc|16||
IKO kitesurf instructor|cert|Tarifa, Spain|oyc|16||
ISA surf instructor|cert|Weligama, Sri Lanka|oyc|16||
BASI ski instructor|cert|Zermatt, Switzerland|oycl|16||
200 hour yoga teacher training|cert|Rishikesh, Uttarakhand|dycl|16||
300 hour yoga teacher training|cert|Rishikesh, Uttarakhand|dycl|16||
500 hour yoga teacher training|cert|Rishikesh, Uttarakhand|dycl|16||
Pilates instructor certification|cert|London, England|oycl|16||
Personal trainer certification|cert|Los Angeles, USA|oyl|16||
Muay Thai instructor certification|cert|Bangkok, Thailand|oy|16||
CELTA|cert|London, England|oycl|16||
DELE Spanish exam|cert|Salamanca, Spain|oyc|16||
DELF French exam|cert|Lyon, France|oyc|16||
JLPT Japanese exam|cert|Tokyo, Japan|oyc|16||
TOPIK Korean exam|cert|Seoul, South Korea|oyc|16||
Goethe German exam|cert|Berlin, Germany|oyc|16||
HSK Chinese exam|cert|Beijing, China|oyc|16||
WSET level 2|cert|London, England|oyc|16||
WSET level 3|cert|London, England|oyc|16||
Certified sommelier|cert|London, England|oy|16||
Cicerone beer certification|cert|Chicago, USA|oy|16||
SCA barista skills|cert|Milan, Italy|oyc|16||
Q grader coffee|cert|Addis Ababa, Ethiopia|oy|16||
Le Cordon Bleu diploma|cert|Paris, France|oycl|16||
Culinary diploma|cert|Lyon, France|oyl|16||
Pastry diploma|cert|Paris, France|oyl|16||
GIA graduate gemologist|cert|Carlsbad, USA|oycl|16||
Aerial yoga teacher training|cert|Goa|dy|16||
Breathwork facilitator training|cert|Ubud, Indonesia|oy|16||
Sound healing certification|cert|Kathmandu, Nepal|oy|16||
Reiki master certification|cert|Kyoto, Japan|oyc|16||
Thai massage certification|cert|Chiang Mai, Thailand|oyc|16||
Ayurveda certificate course|cert|Kerala, India|dyc|16||
FGASA field guide|cert|Hoedspruit, South Africa|ocl|16||
Tour guide licence|cert|Rome, Italy|oy|16||
Mountain leader award|cert|Snowdonia, Wales|o|16||
Commercial pilot licence|cert|Phoenix, USA|oyl|16||
Glider pilot licence|cert|Omarama, New Zealand|oyl|16||
Paraglider pilot licence|cert|Bir, Himachal Pradesh|dy|16||
USPA skydiving licence|cert|Empuriabrava, Spain|oyc|16||
Lifeguard certification|cert|Sydney, Australia|oy|16||
Superyacht crew STCW|cert|Antibes, France|oy|16||
Dog trainer certification|cert|London, England|oyl|16||
Northern lights|inspire|Tromso, Norway|o|10|823000|
Cherry blossom|inspire|Kyoto, Japan|o|10||
Great migration|inspire|Serengeti, Tanzania|o|10||
Carnival|inspire|Rio de Janeiro, Brazil|o|10|1220000|
Holi festival|inspire|Mathura, Uttar Pradesh|dc|10||
Diwali|inspire|Varanasi, Uttar Pradesh|dc|10||
Thrissur Pooram|inspire|Thrissur, Kerala|dc|10||
Onam|inspire|Kochi, Kerala|dc|10||
Day of the Dead|inspire|Oaxaca, Mexico|o|10||
Oktoberfest|inspire|Munich, Germany|oc|10|1000000|
La Tomatina|inspire|Bunol, Spain|oc|10|301000|
Edinburgh Fringe|inspire|Edinburgh, Scotland|oc|10||
Burning Man|inspire|Black Rock City, USA|o|10||
Glastonbury|inspire|Glastonbury, England|oc|10||
Ancient Egypt|inspire|Luxor, Egypt|oc|10||
Machu Picchu|inspire|Cusco, Peru|oc|10||
Angkor Wat|inspire|Siem Reap, Cambodia|oc|10||
Petra|inspire|Wadi Musa, Jordan|oc|10||
Silk Road|inspire|Samarkand, Uzbekistan|o|10||
Viking history|inspire|Oslo, Norway|oc|10||
Samurai history|inspire|Kanazawa, Japan|o|10||
Renaissance art|inspire|Florence, Italy|o|10||
Impressionist painters|inspire|Giverny, France|o|10||
Bauhaus|inspire|Dessau, Germany|oc|10||
Gaudi architecture|inspire|Barcelona, Spain|oc|10||
Modernist architecture|inspire|Chandigarh, India|dy|10||
Laurie Baker buildings|inspire|Thiruvananthapuram, Kerala|dc|10||
World War history|inspire|Normandy, France|oyc|10||
Civil rights trail|inspire|Montgomery, USA|o|10||
Gandhi trail|inspire|Ahmedabad, Gujarat|dc|10||
Buddhist trail|inspire|Bodh Gaya, Bihar|dc|10||
Spice route|inspire|Kochi, Kerala|d|10||
Space launches|inspire|Cape Canaveral, USA|oy|10||
Particle physics|inspire|Geneva, Switzerland|o|10||
Deep sky observatories|inspire|Atacama Desert, Chile|oy|10||
Football stadiums|inspire|Manchester, England|oy|10||
Olympic sites|inspire|Olympia, Greece|oc|10||
Harry Potter places|inspire|Edinburgh, Scotland|oc|10||
Lord of the Rings places|inspire|Matamata, New Zealand|oc|10||
Studio Ghibli places|inspire|Tokyo, Japan|oc|10||
Blue zones|inspire|Nicoya, Costa Rica|oy|10||
Happiest countries|inspire|Helsinki, Finland|oy|10||
Car free cities|inspire|Freiburg, Germany|oy|10||
Self sufficient islands|inspire|Samso, Denmark|oy|10||
Eco villages|inspire|Findhorn, Scotland|oy|10||
Monastery stays|inspire|Koyasan, Japan|oy|10||
Beeralu lace making|craft|Galle, Sri Lanka|oc|6||make beeralu lace
Sri Lankan mask carving|craft|Ambalangoda, Sri Lanka|oc|26||carve sri lankan mask
Web Summit|cfT|Lisbon, Portugal|oc|0||websummit
Slush|cfT|Helsinki, Finland|oc|0||slush helsinki
MWC Barcelona|cfT|Barcelona, Spain|oc|0||mobile world congress;mwc
CES|cfT|Las Vegas, USA|oc|0||consumer electronics show
SXSW|cfT|Austin, USA|oc|0||south by southwest;sxsw austin
VivaTech|cfT|Paris, France|oc|0||viva technology
GITEX Global|cfT|Dubai, UAE|oc|0||gitex
SusHi Tech Tokyo|cfT|Tokyo, Japan|oc|0||sushi tech
Web Summit Qatar|cfT|Doha, Qatar|oc|0||
Web Summit Rio|cfT|Rio de Janeiro, Brazil|oc|0||
Web Summit Vancouver|cfT|Vancouver, Canada|oc|0||
FOSDEM|cfT|Brussels, Belgium|oc|0||open source conference
SWITCH Singapore|cfT|Singapore|oc|0||singapore week of innovation
ITB Berlin|cfT|Berlin, Germany|oc|0||itb;travel trade show
EGU General Assembly|cfS|Vienna, Austria|oc|0||egu;geosciences conference;european geosciences union
World Water Week|cfS|Stockholm, Sweden|oc|0||water conference
Falling Walls|cfS|Berlin, Germany|oc|0||falling walls lab;science summit
Arctic Circle Assembly|cfS|Reykjavik, Iceland|oc|0||arctic conference;climate conference
Berlinale|cfA|Berlin, Germany|oc|0||berlin film festival;berlinale film festival
Cannes Film Festival|cfA|Cannes, France|oc|0||cannes
Annecy Animation Festival|cfA|Annecy, France|oc|0||annecy;animation festival
Salone del Mobile|cfA|Milan, Italy|oc|0||milan design week;milan furniture fair;design week
gamescom|cfA|Cologne, Germany|oc|0||game expo;gaming convention
Tokyo Game Show|cfA|Tokyo, Japan|oc|0||tgs
Dutch Design Week|cfA|Eindhoven, Netherlands|oc|0||eindhoven design week
Ars Electronica|cfA|Linz, Austria|oc|0||ars electronica festival
Art Basel|cfA|Basel, Switzerland|oc|0||art fair
Jaipur Literature Festival|cfB|Jaipur, Rajasthan|dc|0||jlf;jaipur lit fest;literature festival
Kerala Literature Festival|cfB|Kozhikode, Kerala|dc|0||klf;kerala lit fest
Frankfurt Book Fair|cfB|Frankfurt, Germany|oc|0||frankfurter buchmesse;book fair
Leipzig Book Fair|cfB|Leipzig, Germany|oc|0||leipziger buchmesse
Hay Festival|cfB|Hay-on-Wye, Wales|oc|0||hay on wye
Skoll World Forum|cfB|Oxford, UK|oc|0||social entrepreneurship conference
Harvard National Model UN|cfU|Boston, USA|oc|0||hnmun;harvard mun;model un;mun;model united nations
National Model UN New York|cfU|New York, USA|oc|0||nmun;model un new york
St Gallen Symposium|cfU|St. Gallen, Switzerland|oc|0||st gallen;saint gallen symposium;gallen symposium
HPAIR Harvard Conference|cfU|Boston, USA|oc|0||hpair;harvard asia conference
Harvard India Conference|cfU|Boston, USA|oc|0||india conference harvard
Japanese sword making|inspire|Seki, Japan|o|10||samurai sword;katana;sword making;sword forging;samurai sword making
A beach holiday|rest|Varkala, Kerala|d|0||beach;beach trip;beach vacation;seaside;seaside holiday;beach week
A romantic trip|rest|Udaipur, Rajasthan|d|0||romantic;somewhere romantic;honeymoon;anniversary;anniversary trip;romantic getaway;romantic holiday
A spa and rest week|rest|Kovalam, Kerala|d|0||spa;spa week;luxury spa;luxury spa week;relaxing holiday;relaxing trip;rest and relax;switch off;recharge
An island holiday|rest|Maldives|o|0||island;islands;overwater villa;water villa;lagoon;andaman;andamans;havelock
A mountain holiday|rest|Manali, Himachal Pradesh|d|0||hill station;mountains;mountain trip;mountain view;swiss alps;snow mountains
Houseboat days|rest|Alappuzha, Kerala|d|0||houseboat;house boat;backwater;backwaters;kettuvallam
Desert nights|rest|Jaisalmer, Rajasthan|d|0||desert camping;camping desert;desert safari;camel safari;sand dunes;desert camp;desert
Penguins|rest|Cape Town, South Africa|o|0||penguin
Whale sharks|rest|Maldives|o|0||whale shark;shark;swim with sharks;swim sharks;swimming with sharks
Antarctica|rest|Ushuaia, Argentina|o|0||antarctic;antarctica cruise;south pole
See Everest|rest|Kathmandu, Nepal|o|0||everest;mount everest;climb everest;climb mount everest;everest base camp;base camp
A luxury holiday|rest|Udaipur, Rajasthan|d|0||luxury;luxury trip;luxury vacation;luxury resort;luxury hotel
A family holiday|rest|Munnar, Kerala|d|0||family trip;family vacation;trip with kids
A shopping trip|rest|Jaipur, Rajasthan|d|0||shopping;shopping holiday
Gorillas|rest|Musanze, Rwanda|o|0||gorilla
Train journeys|rest|Ooty, Tamil Nadu|d|0||train journey;train trip;toy train;scenic train;train ride
A few slow days|rest|Pondicherry|d|0||city break;weekend away;slow holiday;quiet holiday;short break`.split('\n').forEach(l=>{const[n,f,p,k,g,v,x]=l.split('|'),low=n.toLowerCase();
  if(f==='cui'){DICT.cui.push({n,p,a:/ /.test(low)?[low,low+' cooking',low+' food']:[low],w:1,v:+v||0});return}
  if(f==='lang'){DICT.lang.push({n,p,a:[low],w:1,v:+v||0});return}
  const one=!/ /.test(low),a=[(one&&(low.length<7||clash.includes(low))?'=':'')+low,...(x?x.split(';'):[])];
  const o={n,f,d:k[0]==='d'?p:'',o:k[0]==='o'?p:'',a,w:1,g:G[g]||'',v:+v||0};if(k.includes('y'))o.y=1;if(k.includes('c'))o.c=1;if(k.includes('l'))LONGC.add(n);A.push(o)});
  // a word that now has a skill of its own stops meaning the wider one
  const own=new Set(A.flatMap(x=>[x.n.toLowerCase(),...x.a.map(y=>y.replace(/^=/,''))]));DICT.items.forEach(x=>{x.a=x.a.filter(y=>!own.has(y.replace(/^=/,'').toLowerCase()));x.v=V[x.n.replace(/^The /,'')]||0});DICT.items.push(...A);
  for(const k of['cui','lang']){const o=new Set(DICT[k].filter(x=>x.w).flatMap(x=>x.a));(k==='cui'?[...DICT.cui,...DICT.items]:DICT.lang).forEach(x=>{if(!x.w&&x.a.length>1)x.a=x.a.filter(y=>!o.has(y))})}}

// Conferences: each one happens once a year in one place, so the trip is built around its dates.
self.CONF=(()=>{const T={},M='January February March April May June July August September October November December'.split(' ');
  `Web Summit|cfT|Lisbon, Portugal|38.72,-9.14|11|4|8 to 11 November 2027|2027-11-11|early November|One of the biggest startup and technology gatherings anywhere.|Look for student, startup and women in tech tickets. They cost far less than the full price|websummit
Slush|cfT|Helsinki, Finland|60.17,24.94|11|2|||mid to late November|A startup event run largely by student volunteers, known for bringing founders and investors together.|Apply to volunteer. It is a real way in|slush helsinki
MWC Barcelona|cfT|Barcelona, Spain|41.39,2.17|3|4|1 to 4 March 2027|2027-03-04|early March|The big one for phones, networks and everything connected.|Book your room first. Barcelona fills up and prices jump|mobile world congress;mwc
CES|cfT|Las Vegas, USA|36.17,-115.14|1|4|6 to 9 January 2027|2027-01-09|early January|Where the year's new gadgets are shown first.|It is for people in the industry, so check that you qualify for a badge|consumer electronics show
SXSW|cfT|Austin, USA|30.27,-97.74|3|5|15 to 21 March 2027|2027-03-21|mid March|Technology, film and music in one city, all at once.|Choose one track. Nobody can do all of it|south by southwest;sxsw austin
VivaTech|cfT|Paris, France|48.86,2.35|6|4|16 to 19 June 2027|2027-06-19|mid June|A very large startup and technology show, open to the public for part of it.|Check which day is open to everyone|viva technology
GITEX Global|cfT|Dubai, UAE|25.2,55.27|12|4|||early December|One of the largest technology shows, now at Expo City Dubai.|Register early for a visitor pass|gitex
SusHi Tech Tokyo|cfT|Tokyo, Japan|35.68,139.69|5|3|20 to 22 May 2027|2027-05-22|May|Startups and the future of cities, in the middle of Tokyo.|Learn ten words of Japanese before you go|sushi tech
Web Summit Qatar|cfT|Doha, Qatar|25.29,51.53|2|4|31 January to 3 February 2027|2027-02-03|around the start of February|The Gulf edition of Web Summit.|Look for startup and student tickets|
Web Summit Rio|cfT|Rio de Janeiro, Brazil|-22.91,-43.17|6|4|14 to 17 June 2027|2027-06-17|June|The Latin American edition of Web Summit.|Look for startup and student tickets|
Web Summit Vancouver|cfT|Vancouver, Canada|49.28,-123.12|5|4|25 to 28 May 2027|2027-05-28|late May|The North American edition of Web Summit.|Look for startup and student tickets|
FOSDEM|cfT|Brussels, Belgium|50.85,4.35|1,2|2|||the weekend around the start of February|Thousands of open source developers on a university campus. Entry has always been free.|Pick your rooms early. The small ones fill up|open source conference
SWITCH Singapore|cfT|Singapore|1.35,103.82|10|3|||late October|Singapore's week for technology and innovation.|Book meetings before you fly|singapore week of innovation
ITB Berlin|cfT|Berlin, Germany|52.52,13.4|3|3|16 to 18 March 2027|2027-03-18|March|The travel industry's biggest trade show.|It is a trade show, so register as a professional or a student of tourism|itb;travel trade show
EGU General Assembly|cfS|Vienna, Austria|48.21,16.37|4|5|4 to 9 April 2027|2027-04-09|spring|Thousands of earth, planet and space scientists under one roof. Students present here.|Abstracts for 2027 close on 12 January 2027|egu;geosciences conference;european geosciences union
World Water Week|cfS|Stockholm, Sweden|59.33,18.07|8|5|||late August|The people who work on water, from villages to governments.|Look for the young professionals programme|water conference
Falling Walls|cfS|Berlin, Germany|52.52,13.4|11|3|||7 to 9 November|Scientists explain their breakthroughs in minutes. The Lab pitch is open to students.|Look up the Falling Walls Lab nearest to you. Winning one can take you there|falling walls lab;science summit
Arctic Circle Assembly|cfS|Reykjavik, Iceland|64.15,-21.94|10|3|||mid October|Climate, ice and politics, with everyone from ministers to students.|Ask about student prices|arctic conference;climate conference
Berlinale|cfA|Berlin, Germany|52.52,13.4|2|5|10 to 21 February 2027|2027-02-21|February|A film festival that sells most of its tickets to the public.|Tickets go on sale a few days ahead and sell fast|berlin film festival;berlinale film festival
Cannes Film Festival|cfA|Cannes, France|43.55,7.02|5|5|11 to 22 May 2027|2027-05-22|May|The most famous film festival. You need accreditation for most of it.|Apply for accreditation months ahead. There is a pass for young film lovers|cannes
Annecy Animation Festival|cfA|Annecy, France|45.9,6.13|6|5|||June|The world's animators beside a lake in the Alps.|Look for the student pass|annecy;animation festival
Salone del Mobile|cfA|Milan, Italy|45.46,9.19|4|5|13 to 18 April 2027|2027-04-18|April|Furniture and design, with the whole city open for design week.|Much of Milan design week is free. Make your own route|milan design week;milan furniture fair;design week
gamescom|cfA|Cologne, Germany|50.94,6.96|8|4|23 to 29 August 2027|2027-08-29|late August|The largest computer and video games event.|Tickets for the public days sell out|game expo;gaming convention
Tokyo Game Show|cfA|Tokyo, Japan|35.68,139.69|9|3|||September|New games, long queues and serious cosplay.|Buy the public day ticket in advance|tgs
Dutch Design Week|cfA|Eindhoven, Netherlands|51.44,5.47|10|4|||late October|New ideas from young designers, spread over a whole city.|Rent a bicycle. The venues are far apart|eindhoven design week
Ars Electronica|cfA|Linz, Austria|48.31,14.29|9|4|||early September|Art, technology and society, mixed until you cannot tell which is which.|Read last year's theme first|ars electronica festival
Art Basel|cfA|Basel, Switzerland|47.56,7.59|6|3|||June|The art world's main fair.|See the free city projects as well as the halls|art fair
Jaipur Literature Festival|cfB|Jaipur, Rajasthan|26.91,75.79|1|5|14 to 18 January 2027|2027-01-18|January|Writers, thinkers and huge friendly crowds.|Register online before you go|jlf;jaipur lit fest;literature festival
Kerala Literature Festival|cfB|Kozhikode, Kerala|11.25,75.78|1|4|21 to 24 January 2027|2027-01-24|January|Four days of books and argument on the beach.|Register online before you go|klf;kerala lit fest
Frankfurt Book Fair|cfB|Frankfurt, Germany|50.11,8.68|10|5|6 to 10 October 2027|2027-10-10|October|The most important book fair in the world.|Check which days are open to the public|frankfurter buchmesse;book fair
Leipzig Book Fair|cfB|Leipzig, Germany|51.34,12.37|3|4|18 to 21 March 2027|2027-03-21|March|A book fair for readers, with readings all over the city.|Look at the evening readings, not only the halls|leipziger buchmesse
Hay Festival|cfB|Hay-on-Wye, Wales|52.07,-3.13|5|5|||late May to early June|Books and big ideas in a small town full of bookshops.|Book a room early. The town is tiny|hay on wye
Skoll World Forum|cfB|Oxford, UK|51.75,-1.26|4|4|||April|People who start things to fix problems, in Oxford.|You apply to attend, so start early|social entrepreneurship conference
Harvard National Model UN|cfU|Boston, USA|42.36,-71.06|2|4|11 to 14 February 2027|2027-02-14|February|Model United Nations for college students from all over the world.|Register as a college team, or ask about joining alone|hnmun;harvard mun;model un;mun;model united nations
National Model UN New York|cfU|New York, USA|40.71,-74.01|3,4|5|21 to 25 March, and 29 March to 2 April 2027|2027-04-02|late March and early April|University Model UN that tries to close at the UN itself.|Your college registers, so talk to a professor first|nmun;model un new york
St Gallen Symposium|cfU|St. Gallen, Switzerland|47.42,9.37|4,5|2|||spring|Students and leaders argue about the future on equal terms.|Enter the Global Ideas Competition. Entries for 2027 close on 1 February 2027|st gallen;saint gallen symposium;gallen symposium
HPAIR Harvard Conference|cfU|Boston, USA|42.36,-71.06|2|3|||February|Students and young professionals on Asia and the world, at Harvard.|Apply early and ask about financial aid|hpair;harvard asia conference
Harvard India Conference|cfU|Boston, USA|42.36,-71.06|2|2|||February|A student-run weekend about India.|Buy student tickets early|india conference harvard`.split('\n').forEach(l=>{const[n,f,place,,mo,d,date,end,usual,what,first]=l.split('|');T[n]={n,f,place,mo:mo.split(',').map(x=>x-1),d:+d,date,end:end?Date.parse(end+'T23:59'):0,usual,what,first}});
  [["Research conference", "Which one fits your subject?", "EGU General Assembly;World Water Week;Falling Walls;Arctic Circle Assembly", "present a paper;present my paper;present my research;present research;research paper;present my thesis;research conference;academic paper"], ["Conference", "Which one is calling you?", "Web Summit;Slush;SXSW;EGU General Assembly;Harvard National Model UN;St Gallen Symposium;Frankfurt Book Fair;Jaipur Literature Festival;Cannes Film Festival;Salone del Mobile;gamescom;GITEX Global", "conference;conferences;convention;summit;attend a conference;go to a conference;international conference;expo;trade show"], ["Student conference", "Which student conference?", "Harvard National Model UN;National Model UN New York;St Gallen Symposium;HPAIR Harvard Conference;Harvard India Conference;EGU General Assembly;Slush;Falling Walls", "student conference;student conferences;college conference;university conference;youth conference;academic conference"], ["Tech conference", "Which tech event?", "Web Summit;Slush;MWC Barcelona;SXSW;VivaTech;GITEX Global;SusHi Tech Tokyo;CES;FOSDEM;SWITCH Singapore", "tech conference;tech conferences;technology conference;startup conference;startup event;startup summit;tech event;tech summit;ai conference"], ["Film festival", "Which film festival?", "Cannes Film Festival;Berlinale;Annecy Animation Festival;SXSW", "film festival;film festivals;movie festival"], ["Science conference", "Which one?", "EGU General Assembly;World Water Week;Falling Walls;Arctic Circle Assembly", "science conference;climate summit;climate event;scientific conference"], ["Book festival", "Which one?", "Jaipur Literature Festival;Kerala Literature Festival;Frankfurt Book Fair;Leipzig Book Fair;Hay Festival", "lit fest;literary festival;book festival;literature festivals;book fairs"]].forEach(([n,q,o,a])=>DICT.groups.push({n,q,o:o.split(';'),a:a.split(';'),conf:1}));
  const on=e=>e.date&&Date.now()<e.end,month=e=>on(e)?M.findIndex(m=>e.date.includes(m)):e.mo[0],when=e=>on(e)?`It is on ${e.date}. We checked this on 30 December 2026, so confirm it with the organiser before you book.`:`It usually happens in ${e.usual.replace(/^(early|mid|late)/,'$1')}. We have not confirmed the next dates, so check with the organiser before you book.`.replace(/in (the|around)/,(m,a)=>a==='the'?'on the':'around').replace(/in (\d)/,'on $1').replace('around around','around');
  const short=e=>on(e)?`The next one is ${e.date}.`:`Usually ${e.usual}.`;
  const need=(r,e)=>{let n=3;while(r.learn(n)<e.d&&n<20)n++;return n};
  const HOW=[['To listen and meet people','go'],['To speak or present','speak'],['With my college','college'],['My work is sending me','work']];
  const home=(e,how)=>[`Check this year's dates and ticket rules on the organiser's own site`,e.first,...(how==='speak'?['Send your idea or abstract before the deadline. It has to be your own work','Practise it out loud, five minutes at a time']:how==='college'?['Ask your college what travel money it gives, before you pay for anything. Many want approval first and original bills after','Carry a letter from your college']:how==='work'?['Agree with your manager on three things to bring back','Keep every bill']:['Write to five people you want to meet, two weeks before']),'If you need a visa, ask the organiser for an invitation letter and apply early'];
  const local=e=>{const c=e.place.split(',')[0];return(self.SEEKL||[]).filter(x=>x.p&&x.p.split(',')[0]===c&&!T[x.n]&&!/ language$| food$/.test(x.n)&&!/licen|certif|diploma|training/i.test(x.n)&&x.v>=0).map(x=>x.n)};
  const lc=(s,x)=>{const i=DICT.items.find(q=>q.n===s||'The '+s===q.n);return i?.c?s:s[0].toLowerCase()+s.slice(1)};
  const days=(e,r,n,how)=>{const o=[],at=r&&r.in!=null?TRAVEL.T(r.in):'',c=e.place.split(',')[0],L=r?Math.max(1,r.learn(n)):n-2,D=Math.min(e.d,L),x=L-D,lk=local(e);
    if(r)for(let i=0;i<r.front;i++)o.push({t:i?'Still on the way.':'Travel day. Leave home and fly.',go:1});
    o.push({t:`Get in${at?' by about '+at:''}. Walk to the venue so tomorrow is easy, then sleep.`,go:1});
    const A=[{t:'First day. Get your bearings.',am:'Collect your badge early, before the queue.',pm:'Go to the two sessions you marked. Leave the rest.',eve:'Find the evening meet-up and talk to three people.',can:'Say in one line why you came'},
      {t:'A day for people, not sessions.',am:'Meet the people you wrote to before you came.',pm:'Sit in on something far outside your field.',eve:'Write down the best thing you heard.',can:'Name two people you will write to'},
      {t:'Go small. Find the side rooms.',am:'Pick a workshop over a big talk.',pm:'Walk the whole floor once, slowly.',eve:'Eat with someone you met here.',can:'Explain one new idea to a stranger'},
      {t:'Ask the question you came with.',am:'Ask it out loud, in a session or in a corridor.',pm:'Go back to whatever surprised you most.',eve:'Sort your notes while they are fresh.',can:'Know what you will do differently at home'},
      {t:'Last day. Close the loops.',am:'Thank the people who helped you.',pm:'Take one last walk through, with no plan.',eve:'Write your three takeaways.',can:'Tell the story in two minutes'}];
    let S=D===1?[A[0]]:[...A.slice(0,D-1),A[4]].slice(0,D);if(how==='speak')S=S.map((q,i)=>i===Math.min(1,S.length-1)?{t:'Your day to speak.',am:'Check the room, the screen and the clock.',pm:'Give your talk. Leave time for questions.',eve:'Meet the people who came up to you after.',can:'Say you have spoken at '+e.n}:q);if(/^cfA|^cfB/.test(e.f)&&how!=='speak')S[0]={...S[0],am:'Pick up your pass or tickets early, before the queue.'};
    o.push(...S);const X=[lk[0]?{t:`Try ${lc(lk[0])}. ${c} is known for it.`,am:'Find a short class. Half a day is enough.',pm:'Walk somewhere nobody at the event talked about.',can:'Bring home more than a badge'}:{t:`A free day in ${c}.`,am:'Sleep late. You earned it.',pm:'Walk somewhere nobody at the event talked about.',can:'Know the city, not only the venue'},{t:'Nothing planned. Walk, sleep, eat.',rest:1},lk[1]?{t:`Try ${lc(lk[1])}.`,am:'Find a short class for beginners.',pm:'Show someone what you made or learned.',can:'Know a second thing the place is known for'}:{t:'A day trip, somewhere close by train or bus.',am:'Leave early and go somewhere small.',pm:'Come back before dark.',can:'See what is outside the city'}];
    for(let i=0;i<x;i++)o.push(X[i]||(i%2?{t:'Nothing planned. Walk, sleep, eat.',rest:1}:{t:'Go back to the one place you liked most.',am:'Take your time.',can:'Remember it properly'}));
    if(r?.dep==='nt'){const l=o[o.length-1];if(!l.go){l.eve=`Leave${r.lv==null?' at night':' at about '+TRAVEL.T(r.lv)} for the journey home.`}else o.push({t:'Leave for home.',go:1})}else o.push({t:`Leave${r&&r.lv!=null?' at about '+TRAVEL.T(r.lv):' in the morning'}. Pack the night before.`,go:1});
    if(r)for(let i=0;i<r.back;i++)o.push({t:'Travel day. In the air, then home.',go:1});return o.map(q=>({...q}))};
  return{T,of:n=>T[n]||null,on,month,when,short,need,HOW,home,days,M}})();

self.ALSO={"Addis Ababa, Ethiopia":["Coffee cupping"],"Ahmedabad, Gujarat":["Textile design","Kite making and flying","Architecture","Buildings that move you"],"Alappuzha, Kerala":["Kayaking","Rowing"],"Almaty, Kazakhstan":["Trekking","Skiing","Horse riding","Climbing"],"Ambalapuzha, Kerala":["Kayaking","Farming","Photography"],"Amman, Jordan":["Archaeology","Climbing","Bread"],"Bali, Indonesia":["Wood carving","Bamboo building","Resin art","Acrylic painting","Underwater photography","Vlogging","Raw food"],"Bavaria, Germany":["Slacklining","Tuba","Trekking","Wood carving","Skiing","Climbing"],"Beirut, Lebanon":["Street food","Bread","Wine tasting","Architecture"],"Bengaluru, Karnataka":["Python","Contemporary dance","Swing dance","Golf","Roller skating","Drone flying","Gardening"],"Bhubaneswar, Odisha":["Rugby","Stone carving","Hockey","Street food","Archaeology"],"Bologna, Italy":["Sword fighting","Printmaking","Cycling","Street food","Motorsport"],"Buenos Aires, Argentina":["Wedding dance","Polo","Barbecue and fire cooking"],"Busan, South Korea":["Seafood","Fishing","Surfing","Street food"],"Cairo, Egypt":["Darbuka","Squash"],"Cali, Colombia":["Zumba","Coffee","Cycling","Street food","Birdwatching"],"Chengdu, China":["Tea","Chess","Street food"],"Chennai, Tamil Nadu":["Singing","Chess","Violin","Table tennis","Memory training","Puzzles and Rubik's cube","Motorsport"],"Chiang Mai, Thailand":["Umbrella making","Food forests","Orchid growing","Elephant conservation","Silent retreat","Self defence","Mahout and elephant care"],"Coimbra, Portugal":["Pottery","Rowing","Singing","Surfing"],"Connemara, Ireland":["Horse riding","Fishing","Trekking","Sailing"],"Cornwall, England":["Boat repair","Plein air painting","Dinghy sailing","Celestial navigation","Surfing","Pottery","Sailing"],"Cremona, Italy":["Violin making","Woodwork","Singing","Cheese"],"Crete, Greece":["Trekking","Sailing","Pottery","Scuba diving"],"Da Nang, Vietnam":["Lantern making","Surfing","Seafood","Motorcycling","Street food"],"Dahab, Egypt":["Technical diving","Freediving","Scuba diving","Kitesurfing","Climbing","Windsurfing"],"Delhi":["Heritage walks","Calligraphy","Street art","Fashion design","Negotiation","Street food","Language exam"],"Dubai, UAE":["Flyboarding","Indoor skydiving","Event hosting","Event planning","Flight attendant training"],"Dublin, Ireland":["Harp","Busking","Writing poetry","Genealogy"],"Edinburgh, Scotland":["Bookbinding","Linocut","Lawn bowls","Street performance","Investing basics","Stand-up comedy","Books and writers"],"Empuriabrava, Spain":["Sailing","Windsurfing","Scuba diving"],"Fez, Morocco":["Leatherwork","Pottery","Calligraphy","Bread"],"Florence, Italy":["Picture framing","Gilding","Goldsmithing","Bag making","Paper marbling","Art conservation","Life drawing"],"Freiburg, Germany":["Forest management","Contact improvisation","Cycling","Trekking","Wine tasting"],"Fukuoka, Japan":["Doll making","Street food","Pottery","Farming","Surfing"],"Galle, Sri Lanka":["Longboard surfing","Surfing","Snorkelling","Architecture","Photography","Batik"],"Galway, Ireland":["Seaweed foraging","Oyster shucking","Flute"],"Gaziantep, Turkey":["Street food"],"Goa":["Parasailing","Veterinary volunteering","Sailing","Piano","Handpan","DJing and electronic music","Driving a boat"],"Havana, Cuba":["Urban farming","Conga","Bongo","Boxing","Cocktails"],"Hawaii, USA":["Ukulele","Surfing","Trekking","Snorkelling","Sailing"],"Hoi An, Vietnam":["Lantern making"],"Hong Kong":["Neon sign making","3D printing","Electronics","Dragon boat racing","Hardware hacking"],"Hyderabad, Telangana":["Badminton","Barbecue and fire cooking","Special effects make-up","Film and story places"],"Iga, Japan":["Wood firing","Pottery","Blacksmithing"],"Imphal, Manipur":["Weaving","Pottery","Horse riding","Farming"],"Isfahan, Iran":["Miniature painting","Carpet making","Calligraphy"],"Iwama, Japan":["Bonsai","Pottery","Farming","Sword fighting"],"Izmir, Turkey":["Wine tasting","Windsurfing","Archaeology"],"Kanchipuram, Tamil Nadu":["Stone carving","Natural dyeing","Drawing"],"Kannur, Kerala":["Weaving","Surfing","Trekking","Seafood","Horse riding"],"Kathmandu, Nepal":["Herbal teas","Mountain guiding","Singing bowls","Thangka painting"],"Kerala, India":["Cane weaving","Sword fighting","Self defence","Strength training","Travel and slow walking","Mural painting"],"Kochi, Kerala":["Organic farming","Composting","Digital detox","Palmistry","Swimming","Philosophy","Massage"],"Kohima, Nagaland":["Fermenting","Trekking","Weaving","Farming","Bamboo weaving"],"Kolhapur, Maharashtra":["Leatherwork","Shoemaking"],"Kolkata, West Bengal":["Photography","Harmonica","Board and card games","Accordion","Jazz","Books and writers","Sport's great places"],"Kottakkal, Kerala":["Cane weaving","Medicinal plants","Massage"],"Krakow, Poland":["Mead making"],"Kuchipudi, Andhra Pradesh":["Farming","Singing","Woodturning"],"Kyoto, Japan":["Wood firing","Fan making","Reiki","Woodwork","Gardening","Printmaking","Sacred places"],"La Chaux-de-Fonds, Switzerland":["Clock repair","Architecture","Cheese","Cross country skiing","Chocolate"],"Lagos, Nigeria":["Smartphone filmmaking","Seafood","Printmaking","Street art","Filmmaking"],"Lima, Peru":["Cajon","Surfing","Paragliding","Seafood"],"Lisbon, Portugal":["Macrame","Urban sketching","Art journaling","Longboarding","Dressage","Travel writing","Writing"],"Lucknow, Uttar Pradesh":["Embroidery"],"Lyon, France":["Soups and broths","Sauce making","Sous vide"],"Madhubani, Bihar":["Papier mache","Weaving","Fishing"],"Majuli, Assam":["Pottery","Mask making","Birdwatching","Farming","Weaving"],"Montpellier, France":["Wine tasting","Surfing","Sailing","Street art"],"Muju, South Korea":["Skiing","Trekking","Farming"],"Mumbai, Maharashtra":["Video editing","Carrom","Songwriting for film","Dubbing","Screen acting","Laughter yoga","Numerology"],"Mysuru, Karnataka":["Veneer and inlay","Incense making"],"Naples, Italy":["Marquetry","Glove making","Mandolin","Sewing and tailoring"],"New Orleans, USA":["Twerking","Trombone","Jazz singing","Swing dance","Drums","Saxophone","Trumpet"],"Niigata, Japan":["Skiing","Farming","Seafood"],"Oaxaca, Mexico":["Hand building clay","Marimba","Chocolate","Weaving","Embroidery","Feni, tequila and other spirits","Block printing and dyeing"],"Okinawa, Japan":["Nutrition"],"Palghar, Maharashtra":["Farming","Surfing","Fishing","Pottery"],"Penang, Malaysia":["Butterfly farming"],"Pokhara, Nepal":["Microlight flying","Trekking","Paragliding","Rafting","Paragliding pilot","Kayaking","Meditation"],"Porto, Portugal":["Surfing","Tile making","Rowing","Sailing"],"Pune, Maharashtra":["Tennis"],"Puri, Odisha":["Sand art","Surfing","Stone carving","Seafood","Architecture"],"Purulia, West Bengal":["Trekking","Climbing","Farming"],"Raghurajpur, Odisha":["Sand art","Craft villages"],"Ravenna, Italy":["Cycling","Birdwatching","Art history"],"Rio de Janeiro, Brazil":["Beach volleyball","Hang gliding","Volleyball","Festivals"],"Rishikesh, Uttarakhand":["Ayurvedic cooking","Seed saving","Yoga nidra","Pranayama","Rafting","Bungee jumping","Breathwork"],"Rohtak, Haryana":["Boxing","Farming","Horse riding","Archery"],"Salvador, Brazil":["Drums","Surfing"],"San Sebastian, Spain":["Farms and food heroes"],"Santiniketan, West Bengal":["Drawing","Printmaking","Sculpture","Batik"],"Santo Domingo, Dominican Republic":["Baseball","Scuba diving","Chocolate"],"Seoul, South Korea":["Digital painting","Pickling","Esports","Go game","Colour analysis","Nail art","Skincare"],"Seville, Spain":["Aerobatic flying"],"Shaolin, China":["Meditation","Trekking","Calligraphy","Archery"],"Siena, Italy":["Horse riding","Cycling","Pottery","Wine tasting"],"Singapore":["Terrarium making","Vertical farming","Cities of the future"],"Solent, England":["Sea survival","Sailing","Powerboat racing","Windsurfing","Boat building"],"Srikalahasti, Andhra Pradesh":["Meditation","Drawing","Natural dyeing"],"Srinagar, Kashmir":["Carpet making","Papier mache"],"Sringeri, Karnataka":["Meditation","Trekking","Coffee","Philosophy"],"Taipei, Taiwan":["Reflexology","Tea","Trekking","Street food","Calligraphy"],"Tampere, Finland":["Mushroom foraging","Disc golf"],"Tbilisi, Georgia":["Wine tasting","Enamelling","Bread","Trekking"],"Thessaloniki, Greece":["Street food","Wine tasting","Archaeology","Sailing"],"Thrissur, Kerala":["Festivals"],"Tokyo, Japan":["Camera repair","Fish filleting","Softball","Unicycling","Cosplay","Abacus","Facial massage"],"Tromso, Norway":["Trekking","Fishing","Cross country skiing","Kayaking","Photography"],"Ubud, Bali":["Wood carving","Bamboo building","Resin art","Acrylic painting","Underwater photography","Vlogging","Raw food"],"Udaipur, Rajasthan":["Wedding photography","Wedding planning","Horse riding","Miniature painting","Blacksmithing"],"Udupi, Karnataka":["Surfing","Weaving","Seafood"],"Ujjain, Madhya Pradesh":["Meditation","Astrology","Astronomy","Batik"],"Uppsala, Sweden":["Orienteering","Botany","Rowing","Singing","Cross country skiing"],"Utrecht, Netherlands":["Cycling","Cheese","Graphic design","Rowing"],"Uttarkashi, Uttarakhand":["Trekking","Rafting","Climbing"],"Vadodara, Gujarat":["Paneer and ghee","Oil painting","Sculpture","Architecture"],"Valencia, Spain":["Pottery","Sailing","Cycling"],"Varanasi, Uttar Pradesh":["Astrology","Flute","Sacred places"],"Venice, Italy":["Lampworking beads","Papier mache masks","Mask making","Papier mache","Costume design"],"Vijayawada, Andhra Pradesh":["Farming","Rowing","Street food"],"Warangal, Telangana":["Stone carving","Carpet making","Archaeology"],"Yogyakarta, Indonesia":["Puppetry","Batik"],"Zanzibar, Tanzania":["Seaweed farming","Spices"],"Koh Tao, Thailand":["Night diving","Scuba diving","Open water diver","Freediving","Climbing","Snorkelling"],"Bizen, Japan":["Kayaking","Cycling","Seafood"],"Faenza, Italy":["Pottery","Wine tasting","Cycling","Bread","Cheese"],"Delft, Netherlands":["Type design","Human rights","Architecture","Cycling","Sailing","Oil painting"],"Puebla, Mexico":["Pottery","Street food","Trekking","Architecture"],"Iznik, Turkey":["Pottery","Swimming","Archaeology"],"Icheon, South Korea":["Pottery","Farming","Calligraphy"],"Jingdezhen, China":["Pottery","Tea","Calligraphy"],"Jaipur, Rajasthan":["Stone setting","Jewellery","Puppetry","Polo","Storytelling","Mehndi","Gemmology"],"Ukhrul, Manipur":["Weaving","Trekking","Farming"],"Bishnupur, West Bengal":["Weaving","Pottery","Architecture"],"Sur, Oman":["Snorkelling","Fishing","Desert survival","Sailing"],"Beypore, Kerala":["Cane weaving","Medicinal plants","Boat building","Knots and rope work","Fishing","Woodwork","Surfing"],"Roskilde, Denmark":["Concrete casting","Food photography","Documentary making","Food plating","Handball","Mobility training","Renewable energy"],"Triberg, Germany":["Forest management","Contact improvisation","Trekking","Wood carving","Skiing","Cheese"],"Arnhem Land, Australia":["Fishing","Basket weaving","Birdwatching"],"Haida Gwaii, Canada":["Sea kayaking","Fishing","Trekking","Foraging"],"Rotorua, New Zealand":["Poi spinning"],"Sankheda, Gujarat":["Woodturning","Lacquer work","Farming","Woodwork","Archaeology"],"Etikoppaka, Andhra Pradesh":["Woodturning","Natural dyeing","Farming"],"Kondapalli, Andhra Pradesh":["Wood carving","Drawing","Trekking"],"Seki, Japan":["Knife making","Blacksmithing","Fishing"],"Solingen, Germany":["Tanztheater","Knife making","Cycling","Trekking"],"Bhojpur, Nepal":["Trekking","Farming","Blacksmithing"],"Gallup, USA":["Trekking","Climbing","Photography","Horse riding"],"Lightning Ridge, Australia":["Geology and fossils","Stargazing","Photography"],"Cuttack, Odisha":["Weaving","Rowing","Embroidery","Street food"],"Bidar, Karnataka":["Architecture","Calligraphy","Cricket"],"Bastar, Chhattisgarh":["Wood carving","Weaving","Birdwatching","Pottery"],"Aranmula, Kerala":["Mural painting","Farming","Boat building","Rowing"],"Nagercoil, Tamil Nadu":["Shell craft","Surfing","Stone carving","Birdwatching"],"Mannar, Kerala":["Farming","Kayaking","Pottery"],"Swamimalai, Tamil Nadu":["Bronze casting","Farming","Pottery","Weaving","Stone carving"],"Patan, Nepal":["Herbal teas","Mountain guiding","Singing bowls","Bronze casting","Wood carving","Thangka painting","Meditation"],"Durban, South Africa":["Surfing","Scuba diving","Basket weaving"],"Narok, Kenya":["Birdwatching","Photography","Stargazing","Farming"],"Bonwire, Ghana":["Wood carving","Drums","Pottery"],"Pochampally, Telangana":["Weaving","Natural dyeing","Pottery"],"Patan, Gujarat":["Pottery","Architecture","Weaving"],"Dhaka, Bangladesh":["Social entrepreneurship","Street food"],"Kanihama, Kashmir":["Trekking","Embroidery","Skiing","Carpet making"],"Isle of Harris, Scotland":["Weaving","Trekking","Sea kayaking","Fishing","Photography"],"Chinle, USA":["Horse riding","Trekking","Photography","Stargazing"],"Cusco, Peru":["Natural building"],"Teotitlan del Valle, Mexico":["Hand building clay","Marimba","Natural dyeing","Weaving","Farming"],"Cappadocia, Turkey":["Hot air ballooning","Pottery","Horse riding","Trekking","Wine tasting"],"Bhuj, Gujarat":["Pottery","Weaving","Leatherwork","Birdwatching"],"Patiala, Punjab":["Shoemaking","Judo"],"Ooty, Tamil Nadu":["Running","Tea","Trekking","Cycling","Gardening","Cheese"],"Bukhara, Uzbekistan":["Embroidery","Knife making","Miniature painting","Architecture"],"Arimatsu, Japan":["Weaving","Natural dyeing","Embroidery","Tea"],"Tokushima, Japan":["Zero waste living","Natural dyeing","Rafting","Surfing","Farming"],"Jamnagar, Gujarat":["Birdwatching","Embroidery","Seafood"],"Bagru, Rajasthan":["Stone setting","Block printing and dyeing","Natural dyeing","Leatherwork"],"Akola, Rajasthan":["Natural dyeing","Block printing and dyeing","Farming"],"Bagh, Madhya Pradesh":["Natural dyeing","Block printing and dyeing","Archaeology","Farming"],"Abeokuta, Nigeria":["Natural dyeing","Batik","Pottery","Climbing"],"Kuala Terengganu, Malaysia":["Batik","Boat building","Fishing","Snorkelling"],"Honolulu, USA":["Ukulele making","Aquaponics","Surfing","Snorkelling","Sailing","Trekking"],"Shetland, Scotland":["Spinning wool","Knitting and crochet","Birdwatching","Sea kayaking","Fishing"],"Reykjavik, Iceland":["Drone photography","Crossfit","Powerlifting","Strength training","Drone flying","Women who lead"],"Montecristi, Ecuador":["Surfing","Seafood","Weaving","Fishing"],"Wardha, Maharashtra":["People who changed things","Weaving","Farming","Natural dyeing"],"Echizen, Japan":["Papermaking","Knife making","Lacquer work","Pottery"],"Istanbul, Turkey":["Backgammon","Beard grooming","Hijab styling","Photography","Calligraphy","Astrology and tarot","Bridal make-up"],"Xi'an, China":["Dumplings","Archaeology"],"Kannauj, Uttar Pradesh":["Perfume","Incense making","Farming"],"Marseille, France":["Petanque","Candle making","Soap making"],"Marrakech, Morocco":["Natural cosmetics","Lime plaster","Travel photography","Negotiation","Storytelling","Mehndi"],"Lapland, Finland":["Whittling","Ice fishing","Bushcraft","Fire making","Shelter building","Wilderness survival"],"Hangzhou, China":["Tea","Calligraphy"],"Dharamshala, Himachal Pradesh":["Thangka painting"],"Nathdwara, Rajasthan":["Pottery","Miniature painting","Jewellery","Singing"],"Bhilwara, Rajasthan":["Miniature painting","Weaving","Drawing"],"Guruvayur, Kerala":["Mural painting","Mahout and elephant care","Farming","Drawing"],"Alice Springs, Australia":["Stargazing","Trekking","Camel riding","Desert survival","Photography"],"Ubud, Indonesia":["Wood carving","Bamboo building","Resin art","Acrylic painting","Underwater photography","Vlogging","Raw food"],"Dar es Salaam, Tanzania":["Snorkelling","Wood carving","Sailing","Seafood"],"Puerto Vallarta, Mexico":["Surfing","Scuba diving","Sailing","Fishing"],"Apia, Samoa":["Surfing","Snorkelling","Rugby","Weaving"],"Nakhon Pathom, Thailand":["Meditation","Farming","Street food","Cycling"],"Mahabalipuram, Tamil Nadu":["Stone carving","Surfing","Seafood"],"Palermo, Italy":["Puppetry","Street food","Sailing"],"Rome, Italy":["Restoration of old buildings","Bocce","Tour guiding","Filmmaking"],"Aix-en-Provence, France":["Petanque","Watercolour","Wine tasting","Oil painting","Cycling"],"Barcelona, Spain":["Bartending","Motorcycle track riding","Close up magic","Football","Tennis","Skateboarding","Architecture"],"Chania, Greece":["Trekking","Pottery","Sailing","Bread"],"Evora, Portugal":["Wine tasting","Pottery","Horse riding","Cycling","Architecture"],"Merida, Mexico":["Archaeology","Scuba diving","Caving","Birdwatching","Embroidery","Cycling"],"Austin, USA":["Knife throwing","Roller derby","Wakesurfing","Songwriting","Kayaking","Cycling"],"Atlanta, USA":["Beatmaking","Hip hop dance","Rap","Filmmaking","Gospel singing"],"Kingston, Jamaica":["Sprinting","Dreadlocks"],"Cartagena, Colombia":["Scuba diving","Sailing","Seafood","Kitesurfing","Boxing","Photography"],"Quito, Ecuador":["Ornithology","Soundscape recording","Trekking","Climbing","Chocolate","Cycling"],"Santiago, Chile":["Wine tasting","Skiing","Trekking"],"La Paz, Bolivia":["Trekking","Weaving","Cycling"],"Accra, Ghana":["Braiding"],"Cape Town, South Africa":["Wire sculpture","People who changed things"],"Tunis, Tunisia":["Pottery","Calligraphy","Archaeology"],"Yerevan, Armenia":["Chess","Wine tasting","Carpet making","Stone carving"],"Baku, Azerbaijan":["Carpet making","Jazz"],"Samarkand, Uzbekistan":["Papermaking","Pottery","Bread","Carpet making"],"Paro, Bhutan":["Archery","Meditation","Trekking","Thangka painting"],"Khon Kaen, Thailand":["Weaving","Farming","Meditation"],"Luang Prabang, Laos":["Weaving","Papermaking","Meditation","Kayaking"],"Siem Reap, Cambodia":["Pottery","Stone carving","Cycling","Photography","Circus skills"],"Hue, Vietnam":["Cycling","Embroidery","Lantern making","Architecture"],"Malacca, Malaysia":["Batik","Architecture","Street food","Beadwork"],"Padang, Indonesia":["Surfing","Weaving","Trekking","Snorkelling"],"Pampanga, Philippines":["Lantern making","Wood carving","Farming"],"Guangzhou, China":["Tea","Embroidery","Street food","Calligraphy","Badminton","Singing"],"Dali, China":["Natural dyeing","Trekking","Cycling","Tea","Cheese"],"Shanghai, China":["Architecture","Jazz"],"Koyasan, Japan":["Meditation","Calligraphy","Trekking","Incense making"],"Copenhagen, Denmark":["Concrete casting","Food photography","Documentary making","Food plating","Handball","Mobility training","Renewable energy"],"Stockholm, Sweden":["Spoon carving","Sea kayaking","Sailing","Coding","Songwriting"],"Budapest, Hungary":["Water polo","Escape room design","Clarinet"],"Ballymaloe, Ireland":["Crochet","Bread","Foraging","Cheese","Farming","Gardening"],"Cardiff, Wales":["Rugby","Singing","Sailing","Trekking"],"Vienna, Austria":["Coin engraving","First dance","Viola","French horn","Conducting","Music theory","Music therapy"],"Gruyeres, Switzerland":["Paper cutting","Etiquette","Cheese","Trekking","Chocolate","Skiing"],"Sarajevo, Bosnia and Herzegovina":["Coffee","Trekking","Skiing"],"Split, Croatia":["Sailing","Climbing","Stone carving","Sea kayaking","Swimming"],"Karaikudi, Tamil Nadu":["Tile making","Architecture","Weaving","Woodwork"],"Kozhikode, Kerala":["Cane weaving","Volleyball","Acting"],"Mangaluru, Karnataka":["Surfing","Seafood","Tile making","Fishing"],"Coorg, Karnataka":["Beekeeping","Wilderness survival","Map reading","Coffee","Trekking","Rafting","Birdwatching"],"Patna, Bihar":["Archaeology","Meditation","Drawing","Farming","Street food","Birdwatching"],"Kottayam, Kerala":["Astrology and tarot"],"Shillong, Meghalaya":["Archery","Guitar","Songwriting","Banjo","Music cities","Caving","Trekking"],"Bangkok, Thailand":["Teaching abroad","Pole dance","Street food"],"Hanoi, Vietnam":["Lacquer work","Coffee"],"Nagano, Japan":["Skiing","Trekking","Farming","Meditation"],"Takamatsu, Japan":["Cycling","Bonsai","Architecture","Gardening"],"Lanzhou, China":["Tea","Calligraphy","Trekking","Archaeology","Street food"],"Beijing, China":["Trampolining","Springboard diving","Table tennis"],"Chongqing, China":["Street food","Trekking","Photography","Pottery","Architecture"],"Batumi, Georgia":["Trekking","Wine tasting","Bread","Rafting"],"Adana, Turkey":["Street food","Bread","Rafting"],"Paris, France":["Furniture restoration","Needlepoint","Lingerie sewing","Pastel drawing","Lithography","Colour theory","Portrait photography"],"Rennes, France":["Bread","Cider making","Sailing","Street art"],"Toulouse, France":["Rugby","Flying a plane","Cycling"],"Milan, Italy":["Pattern cutting","Interior design","Fashion photography","Kart racing","Powerboat racing","Fashion modelling","Fashion styling"],"Genoa, Italy":["Sailing","Climbing","Street food","Bread"],"Treviso, Italy":["Lampworking beads","Papier mache masks","Mask making","Cycling","Wine tasting","Trekking"],"Catania, Italy":["Street food","Trekking","Puppetry","Seafood"],"Madrid, Spain":["Paso doble","Pickleball and padel","Oil painting","Football"],"Athens, Greece":["Stoicism","Archaeology","Philosophy","Public speaking"],"Munich, Germany":["Slacklining","Tuba"],"Nuremberg, Germany":["Woodwork","Beer brewing","Climbing","Toy making"],"Fribourg, Switzerland":["Cheese","Trekking","Chocolate","Skiing"],"Liege, Belgium":["Cycling","Beer brewing","Chocolate","Glassblowing"],"Salta, Argentina":["Trekking","Wine tasting","Cycling","Pottery"],"Bogota, Colombia":["Coffee","Cycling","Street art"],"Port Antonio, Jamaica":["Scuba diving","Surfing","Coffee"],"Guntur, Andhra Pradesh":["Spices","Farming","Weaving","Archaeology","Street food"],"Bikaner, Rajasthan":["Camel riding","Miniature painting","Pottery","Leatherwork","Birdwatching","Weaving"],"Villa Tunari, Bolivia":["Kayaking","Farming","Birdwatching","Wildlife rehabilitation"],"Parma, Italy":["Butchery and charcuterie","Cheese","Cycling","Opera singing","Violin"],"Paestum, Italy":["Cheese","Archaeology","Farming"],"Larnaca, Cyprus":["Scuba diving","Pottery","Kitesurfing","Lace making"],"Ioannina, Greece":["Silversmithing","Rowing","Trekking","Rafting"],"Ilam, Nepal":["Tea","Trekking","Farming","Birdwatching"],"Shodoshima, Japan":["Cycling","Sea kayaking","Sailing","Farming","Photography","Fishing"],"Malang, Indonesia":["Trekking","Coffee","Paragliding","Farming"],"Mito, Japan":["Bonsai","Gardening","Calligraphy","Farming"],"Phu Quoc, Vietnam":["Scuba diving","Snorkelling","Pearl farming","Seafood"],"Modena, Italy":["Classic car restoration","Cycling","Opera singing"],"Jabugo, Spain":["Trekking","Horse riding","Foraging"],"Alba, Italy":["Wine tasting","Cycling","Chocolate"],"Pampore, Kashmir":["Farming","Embroidery","Carpet making"],"Sambava, Madagascar":["Birdwatching","Trekking","Farming"],"Kampot, Cambodia":["Rowing","Climbing","Cycling","Farming"],"Idukki, Kerala":["Chocolate","Tea","Spices","Trekking","Birdwatching"],"Kollam, Kerala":["Fishing","Sailing","Boat building","Seafood","Swimming"],"Kuttanad, Kerala":["Kayaking","Fishing","Birdwatching","Boat building","Photography"],"Quebec City, Canada":["Skiing","Ice sculpture","Cross country skiing"],"Essaouira, Morocco":["Kitesurfing","Surfing","Woodwork","Horse riding"],"Epernay, France":["Wine tasting","Cycling","Hot air ballooning"],"Jerez, Spain":["Motorsport","Wine tasting","Cheese","Cycling"],"Kakheti, Georgia":["Wine tasting","Horse riding","Bread","Felting"],"Mendoza, Argentina":["Wine tasting","Horse riding","Cycling","Climbing"],"London, England":["Upholstery","Bespoke tailoring","Corset making","Quilling","Taxidermy","Model making","Miniature making"],"Tequila, Mexico":["Horse riding","Farming","Pottery","Trekking","Photography"],"Bridgetown, Barbados":["Surfing","Scuba diving","Sailing","Cricket"],"Cognac, France":["Rowing","Cycling","Wine tasting"],"Ica, Peru":["Sandboarding","Wine tasting","Farming","Archaeology"],"Louisville, USA":["Horse riding","Baseball","Cycling"],"Colombo, Sri Lanka":["Street food","Batik","Cricket","Architecture"],"Brussels, Belgium":["Cartooning","Chocolate truffles","Stilt walking","Choreography","Beer brewing","Chocolate","Comic drawing"],"Oviedo, Spain":["Cheese","Trekking","Surfing"],"Wayanad, Kerala":["Farming","Tree house building","Basket weaving","Running a cafe or homestay","Trekking","Coffee","Bamboo weaving"],"Chaozhou, China":["Pottery","Wood carving","Embroidery"],"Uji, Japan":["Wood firing","Fan making","Reiki","Tea","Meditation","Pottery","Fishing"],"Darjeeling, West Bengal":["Tea","Dumplings","Trekking","Meditation","Mountaineering"],"Nuwara Eliya, Sri Lanka":["Trekking","Tea","Gardening","Birdwatching"],"Suva, Fiji":["Rugby","Scuba diving","Surfing","Wood carving"],"Cebu, Philippines":["Scuba diving","Freediving","Guitar making","Canyoning"],"Manila, Philippines":["Mermaid swimming","Boxing","Street food","Basketball","Sailing"],"Ho Chi Minh City, Vietnam":["Street food","Coffee","Motorcycling"],"Chungju, South Korea":["Rowing","Cycling","Farming"],"Foshan, China":["Pottery","Bronze casting","Street food","Calligraphy"],"Dijon, France":["Wine tasting","Cycling","Bread"],"Interlaken, Switzerland":["Canyoning","Skydiving"],"Edirne, Turkey":["Architecture","Calligraphy","Soap making"],"Ulaanbaatar, Mongolia":["Contortion"],"Mexico City, Mexico":["Street food","Mural painting","Street art"],"Bandung, Indonesia":["Batik","Coffee","Trekking","Bamboo building"],"Rizal, Philippines":["Mermaid swimming","Climbing","Trekking","Drawing"],"Cholpon-Ata, Kyrgyzstan":["Horse riding","Trekking","Felting","Swimming"],"Bilbao, Spain":["Surfing","Architecture","Sailing","Seafood"],"Kilkenny, Ireland":["Pottery","Beer brewing","Stone carving"],"Inverness, Scotland":["Wild camping","Trekking","Whisky","Cycling"],"Stirling, Scotland":["Archaeology","Climbing","Whisky"],"Braemar, Scotland":["Trekking","Skiing","Fishing"],"Dallas, USA":["Cheerleading","Horse riding","Barbecue and fire cooking"],"Melbourne, Australia":["Latte art","Coffee roasting","Shuffle dance","Barista certificate"],"Cody, USA":["Horse whispering","Horse riding","Fly fishing","Climbing"],"Calgary, Canada":["Horse riding","Skiing","Ice skating","Climbing"],"Yosemite, USA":["Camp cooking","Nature journaling","Trekking","Photography","Climbing"],"Toba, Japan":["Pearl farming","Seafood","Sea kayaking"],"Jeju, South Korea":["Trekking","Surfing","Horse riding","Tea"],"Manama, Bahrain":["Sailing","Calligraphy","Pottery"],"Cambridge, England":["Memory training","Puzzles and Rubik's cube","Mathematics"],"Bremerhaven, Germany":["Sailing","Climate science","Seafood"],"Hilo, USA":["Trekking","Surfing","Farming","Coffee"],"Lake Balaton, Hungary":["Sailing","Wine tasting","Swimming","Cycling"],"Lahti, Finland":["Cross country skiing","Woodwork","Swimming"],"Revelstoke, Canada":["Skiing","Snowboarding","Mountain biking","Climbing"],"Morgedal, Norway":["Cross country skiing","Trekking","Fishing"],"St Moritz, Switzerland":["Avalanche safety","Skiing","Trekking","Windsurfing","Climbing"],"Longyearbyen, Norway":["Geology and fossils","Photography"],"Kautokeino, Norway":["Knitting and crochet","Fishing","Silversmithing"],"Leon, Nicaragua":["Surfing","Trekking","Street art","Pottery"],"Skaftafell, Iceland":["Trekking","Ice climbing","Photography","Birdwatching"],"Taman Negara, Malaysia":["Birdwatching","Trekking","Fishing","Rafting"],"Wadi Rum, Jordan":["Desert survival","Climbing","Stargazing","Camel riding","Hot air ballooning"],"Kharkhorin, Mongolia":["Horse riding","Archaeology","Felting","Archery"],"Olgii, Mongolia":["Horse riding","Embroidery","Photography"],"Alta, Norway":["Fishing","Cross country skiing","Trekking","Photography","Snowshoeing"],"Hoedspruit, South Africa":["Animal tracking","Birdwatching","Photography"],"Yokohama, Japan":["Camera repair","Fish filleting","Softball","Unicycling","Cosplay","Abacus","Facial massage"],"Lisse, Netherlands":["Floristry","Etching","Type design","Bicycle touring","Hydroponics","Recorder","Human rights"],"Bala, Wales":["Rafting","Sailing","Trekking","Kayaking"],"Puerto Viejo, Costa Rica":["Surfing","Chocolate","Snorkelling"],"Tortuguero, Costa Rica":["Birdwatching","Kayaking","Fishing","Photography"],"Kumai, Indonesia":["Birdwatching","Rowing","Photography"],"Husavik, Iceland":["Sailing","Horse riding","Birdwatching","Photography"],"Gansbaai, South Africa":["Birdwatching","Trekking","Photography","Scuba diving"],"Ranthambore, Rajasthan":["Birdwatching","Photography","Miniature painting","Block printing and dyeing"],"Leh, Ladakh":["Leadership","Trekking","Meditation","Cycling","Rafting","Thangka painting"],"Musanze, Rwanda":["Trekking","Coffee","Birdwatching","Basket weaving"],"Drumheller, Canada":["Palaeontology","Trekking","Geology and fossils","Photography"],"Atacama Desert, Chile":["Astrophotography","Stargazing","Sandboarding","Trekking"],"Dawson City, Canada":["Canoeing","Trekking","Fishing","Geology and fossils"],"Hanle, Ladakh":["Stargazing","Astrophotography","Trekking"],"Recife, Brazil":["Scuba diving","Surfing","Sailing","Printmaking","Street food","Pottery"],"Barranquilla, Colombia":["Mask making","Coffee","Boxing","Street food","Fishing"],"San Juan, Puerto Rico":["Surfing","Boxing","Snorkelling","Street food","Coffee"],"Port of Spain, Trinidad and Tobago":["Drums","Costume design","Cricket","Birdwatching"],"Herrang, Sweden":["Swing dance","Sailing","Swimming"],"New York, USA":["Street photography","Breakdancing","Voguing","Jazz dance","Modern dance","Turntablism","Gospel singing"],"Nashville, USA":["Fingerstyle guitar","Songwriting","Singing","Barbecue and fire cooking"],"Asheville, USA":["Herbalism","Banjo","Pottery","Beer brewing","Trekking","Blacksmithing"],"Oxford, England":["Horse grooming","Debate","Ethics","Critical thinking","Rowing","Philosophy","Writing"],"Prague, Czechia":["Directing","Double bass","Stage design"],"Plovdiv, Bulgaria":["Wine tasting","Archaeology","Pottery"],"Konya, Turkey":["Sufism","Meditation","Felting","Pottery","Calligraphy"],"Tashkent, Uzbekistan":["Pottery","Bread","Embroidery","Architecture"],"Zaragoza, Spain":["Architecture","Climbing","Wine tasting","Cycling","Skiing"],"Lecce, Italy":["Papier mache","Stone carving","Sailing","Cycling","Bread","Architecture"],"Johannesburg, South Africa":["Singing","Street art"],"Phnom Penh, Cambodia":["Street food","Silversmithing","Filmmaking"],"Kandy, Sri Lanka":["Meditation","Batik","Woodturning","Trekking"],"Papeete, French Polynesia":["Surfing","Scuba diving","Sailing","Snorkelling","Freediving","Fishing"],"Leyte, Philippines":["Scuba diving","Basket weaving","Surfing"],"Palani, Tamil Nadu":["Trekking","Farming","Meditation"],"Malappuram, Kerala":["Medicinal plants","Football"],"Ernakulam, Kerala":["Organic farming","Composting","Digital detox","Palmistry","Seafood","Boat building"],"Pathanamthitta, Kerala":["Trekking","Rowing","Farming","Birdwatching"],"Mehsana, Gujarat":["Weaving","Farming","Archaeology","Pottery","Embroidery"],"Shivamogga, Karnataka":["Kayaking","Trekking","Birdwatching","Wood carving"],"Granada, Spain":["Guitar making","Guitar","Skiing","Architecture"],"Clarksdale, USA":["Barbecue and fire cooking","Songwriting"],"Palakkad, Kerala":["Farming","Trekking","Paragliding","Weaving"],"Sado, Japan":["Pottery","Fishing","Cycling"],"Banjul, Gambia":["Drums","Birdwatching","Fishing","Batik"],"Harare, Zimbabwe":["Stone carving","Farming","Birdwatching","Photography","Pottery"],"Oyo, Nigeria":["Leatherwork","Pottery","Weaving"],"Guadalajara, Mexico":["Pottery","Glassblowing","Street food","Leatherwork","Drawing","Trekking"],"Darwin, Australia":["Fishing","Birdwatching","Sailing"],"Bergen, Norway":["Smoking fish","Lighthouse keeping","Fish farming","Climate science","Trekking","Sea kayaking","Seafood"],"Appenzell, Switzerland":["Cheese","Trekking","Embroidery"],"Leipzig, Germany":["Harpsichord","Singing","Printmaking","Street art"],"Ajmer, Rajasthan":["Leatherwork","Birdwatching","Block printing and dyeing"],"Vrindavan, Uttar Pradesh":["Meditation","Farming","Embroidery","Singing"],"Jaisalmer, Rajasthan":["Camel riding","Puppetry","Stone carving","Photography"],"Solesmes, France":["Singing","Meditation","Calligraphy"],"Sofia, Bulgaria":["Yoghurt making","Aerobics","Olympic weightlifting"],"Svaneti, Georgia":["Singing","Trekking","Skiing","Horse riding","Climbing"],"Calvi, France":["Scuba diving","Climbing","Trekking","Sailing"],"Nimmalakunta, Andhra Pradesh":["Leather puppets","Leatherwork","Puppetry","Drawing"],"Kanpur, Uttar Pradesh":["Leatherwork","Cricket","Rowing","Street food","Hockey"],"Stratford-upon-Avon, England":["Acting","Writing","Rowing","Costume design"],"Caernarfon, Wales":["Climbing","Trekking","Sailing"],"Isle of Skye, Scotland":["Trekking","Climbing","Photography","Whisky"],"Santiago de Compostela, Spain":["Long distance walking","Travel and slow walking","Seafood","Stone carving"],"Oslo, Norway":["Cross country skiing","Sailing","Bread","Architecture"],"Bratislava, Slovakia":["Wine tasting","Cycling","Climbing"],"Bucharest, Romania":["Tumbling","Gymnastics","Architecture","Trekking"],"Belgrade, Serbia":["Rowing","Climbing","DJing and electronic music"],"Zagreb, Croatia":["Street art","Wine tasting","Drawing"],"Ljubljana, Slovenia":["Honey tasting","Beekeeping","Caving","Climbing","Rowing"],"Tirana, Albania":["Trekking","Cycling","Architecture"],"Tallinn, Estonia":["Choir singing","Coding","Founders and startups","Singing","Knitting and crochet","Architecture"],"Riga, Latvia":["Singing","Architecture","Foraging"],"Vilnius, Lithuania":["Basketball","Bread","Architecture"],"Kuala Lumpur, Malaysia":["Pewter casting","Climbing","Badminton","Street food","Batik"],"Ibadan, Nigeria":["Drums","Natural dyeing","Pottery"],"Kumasi, Ghana":["Goldsmithing","Wood carving","Pottery","Drums"],"Asuncion, Paraguay":["Harp","Lace making","Football"],"Bialystok, Poland":["Birdwatching","Woodwork","Cycling"],"Luxor, Egypt":["Archaeology","Hot air ballooning","Sailing","Drawing"],"Igatpuri, Maharashtra":["Meditation","Trekking","Climbing"],"Ubon Ratchathani, Thailand":["Candle making","Weaving","Climbing","Pottery","Silk farming"],"Neyyar Dam, Kerala":["Kayaking","Trekking","Birdwatching","Swimming","Climbing"],"Coimbatore, Tamil Nadu":["Car and bike repair","Trekking","Weaving"],"Kauai, USA":["Surfing","Trekking","Kayaking","Ukulele"],"Kovalam, Kerala":["Skateboarding","Surfing","Seafood"],"Beppu, Japan":["Bamboo weaving","Trekking","Seafood"],"Tulum, Mexico":["Scuba diving","Freediving","Archaeology"],"Yakushima, Japan":["Forest bathing","Trekking","Snorkelling","Woodwork","Sea kayaking"],"Toyota, Japan":["Pottery","Car and bike repair","Tea"],"Perugia, Italy":["Chocolate","Jazz","Pottery"],"Reggio Emilia, Italy":["Classic car restoration","Cheese","Photography","Cycling"],"Stuttgart, Germany":["Car and bike repair","Ballet","Wine tasting","Architecture"],"Helsinki, Finland":["Nordic walking","Cold water swimming","Ice skating","Architecture","Coffee","Glassblowing","Sailing"],"Snowdonia, Wales":["Climbing","Trekking","Kayaking","Mountain biking"],"Serengeti, Tanzania":["Photography","Hot air ballooning","Birdwatching","Stargazing"],"Mathura, Uttar Pradesh":["Singing","Archaeology","Drawing"],"Bunol, Spain":["Cycling","Trekking","Street food","Pottery"],"Black Rock City, USA":["Sculpture","Stargazing","Photography","Fire dancing"],"Glastonbury, England":["Meditation","Singing","Pottery","Cider making"],"Wadi Musa, Jordan":["Archaeology","Trekking","Climbing","Horse riding"],"Kanazawa, Japan":["Pottery","Gilding","Seafood","Tea"],"Giverny, France":["Watercolour","Oil painting","Gardening","Cycling"],"Dessau, Germany":["Architecture","Graphic design","Photography","Furniture making"],"Thiruvananthapuram, Kerala":["Magic","Space and science","Mural painting","Surfing"],"Montgomery, USA":["Singing","Writing","Photography","Baseball"],"Bodh Gaya, Bihar":["Buddhist philosophy","Meditation","Archaeology","Stone carving","Farming"],"Geneva, Switzerland":["Diplomacy","Mediation","Watch collecting","Space and science"],"Olympia, Greece":["Sport's great places","Archaeology","Trekking","Swimming","Farming"],"Matamata, New Zealand":["Horse riding","Farming","Trekking","Cycling"],"Ambalangoda, Sri Lanka":["Surfing","Snorkelling","Puppetry"],"Las Vegas, USA":["Flair bartending","Ventriloquism","Mentalism","Poker","Magic"],"Vancouver, Canada":["Visual effects","Seaplane flying"],"Berlin, Germany":["Screen printing","Laser cutting","Film photography","Photo editing","Sound design","Web design","Gyrotonic"],"Cannes, France":["Aromatherapy","Yacht crew training"],"Annecy, France":["Diplomacy","Mediation","Watch collecting"],"Basel, Switzerland":["Biodynamic farming","Graphic design"],"Frankfurt, Germany":["Letterpress"],"Hay-on-Wye, Wales":["Horseshoeing","Cider making"],"Oxford, UK":["Horse grooming","Debate","Ethics","Critical thinking","Rowing","Philosophy","Writing"]};
self.askNew=(n,p)=>'mailto:studioperipatos@gmail.com?subject='+encodeURIComponent('New skill request: '+n)+'&body='+encodeURIComponent('Skill: '+n+'\nPlace: '+(p||'')+'\nWhy this place, or who teaches it (optional): ');
const MATCH=(()=>{
  const FILL=new Set('a an the my our your own some any to of in how for and i me we want would like love please learn learning learnt study studying try trying go going know become be am is get into at just very really little bit on proper properly real class classes course courses lesson lessons workshop workshops skill skills basics basic beginner techniques technique more about do doing can could teach taught'.split(' '));
  const COMMON=new Set('about above according actions activated activities activity adopted advantages afraid after again age agencies agricultural airline alcoholic alone always amazing america angeles anger angle annoyed annoying another answered answering answers anything appealing appeals appeared appearing appears applied applies applying arabia architectural archives arguing arms around arrested arriving articles ashamed assigned assisted attached attacked attacking attacks austria authority authorized autonomy babe bail balanced ballot bang bangladesh bank barbara bare barn barnes barrier bastard bathroom batman batteries battery battles bear beast beatles because beef been before began begging begin beijing being believe belonged belonging bench bend bernard besides best bets better betting between bids birthday bite blake blaming bleeding bless blew bolt bombing bond boom boot border boring bothered bottles bout boys brad brain brake branches brand brave breach breasts breed bride brief bring britain broad broader brother browser brussels built bulgaria bullying bunch buried call calories came cameron campaign campus canceled cancer cannabis canon cant caps captured cardinal carried carrier carries carry cart carter case casino catalog causing caution ceiling cell chad chain chamber champ chan chance change channel chaos chapter charged charges charging charles charming chasing chat cheap cheaper cheated cheating checked checking cheer chelsea chen chest chief child children chip choices choosing chris circuit circular cited citing city claimed claiming clan cleaned cleaner cleared clearing click coal coat cocaine cock coke cole colombia colonel colonies columbia combine combined combining come coming command commander comment commons communist comp compact compare compared comparing compassion compete competing compiled composite compound comprises comprising computing connection conscious conservative consume consumed consuming continent conventional conversation conversion conviction cooking cool cooler cooper cope core corners cough could counties counting country couple cover cracked crap crashed crashes creation creature credited creek cried cries crown cuba cultural curtain curve customer cylinder daddy damaging dame danger darkness darling dash daughter dave days deal dealer december decided decides deciding deer defined defines defining delayed deliver denied dennis denying derived descent deserved deserves designated desire desired desk destiny detection devices devoted died dies dining dinner directly directory disabled discuss diseases disk dismiss distress ditch diverse divided divine divorced dodgers doing donated done dope dose doug douglas draft drank dream dried drill dropped dropping drove drug drunk during each earlier early earn economies economy eight electrical electricity elegant employed employees employer enabled enables enabling engaged engaging engineer enough environmental evening every everything examples exchanges expertise experts exports expose exposed express extremely fail fake fame family fare farther father feeding feeling female fence fictional fifty file filed filing fill finally financial finger finish finishes firm first five flood florida flowing focused focuses focusing fold follow followers fond fool foot footage force forced forcing ford forecast forever forget forgetting forgive forty found four fraction framed frames franchise francis fried friend function funding further future gain gambling gameplay gang garbage garlic gate gather gave gaza gender georgia germany getting ghana ginger glow goal goddess gods goin going gone good grab grabbed grades grass graves great grinding grip grocery gross group guarantee guaranteed guessing guilt gulf hack haha hail halfway hand handbook handful handle handled handy happier happy hardest harm hart haul have having head header headline health hear heard heart heat heather heavier held hell hello hide hiding hindu hire hired hiring historic hitting hobby hole holiday holland hollywood holmes home honestly honesty hong honored hood hook hope house however hull hunters hurry hurting husband idea imported imports imposed impress improve inclusion india indian indiana indicated indicates indicating indonesia infected insects inside insisted instead instrumental interested invented investor invited inviting iran irony isaac jail jake jamaica jason joan job join joke jones journal judged judges judging kate khan kidding kids kill killer kinds king kiss knights knocked knocking knowing knows kong korea lacking ladies lame lamp lance lane lasting late later lawyers layer laying leaf leaked leaning learn learnt leave leaving legends lending leon leonard lesson letters letting level leverage libraries library life light lighter liked likely likes liking linking listing literacy literally little living load loan local located looking loop lots lottery love lovely lower luke lunch luther machinery madness magical mail main maintains making malaysia males managed manager manages managing mandate mankind marking married massacre massive match matches mathematical matt matthew mature maybe mean mechanical mechanism medal medical medicare medication members memorial message might mike mind mine miners mining miss misses mock mode moms money monkey monster month mood moral moreover morning mother mounted mounting murders muslims myself myth naked name named naming needing nervous never new nigeria night nike nina nine node noise nope nothing noticed notices november number oath offence offered offering office official often old older operate operated operating operator opinion other outlook pace packing paid pain pale pants parenting parents paris parking part parties partner passage passing past path patient paul peer pending penis pension people perfect permission person peter pets physical picked picking pine pioneer pirates place placed placing plan planet planned please plot pocket point pointless policies pond pope portrayed pose possess possible post poster poverty power praised praying premises preservation pressing pricing priests princess priorities profession programme programs promised promises promising prone properly proposed prospective provincial published publisher publishing pulling punished pursued pursuing pushing putting puzzle qualities quarter quick quicker quickly quit quite racial radius rage raiders rail rain raised raises raising randy ranger ranges ranging ranking rape rated rates rather rating ratio rats rays reach reaches read reader ready realised really reasoning rebels recalled receipt receive received receiver receiving recipient recover reed refer referred referring refused refuses refusing related relating relation relay released releases releasing remained remaining remains rendered renewed repeated replaced replacing replied replies required requires requiring resign resting retailers retained retire retired reuters reveals reversed revised ridge right riots rise rising roberts roger role rolling romance rome rookie root rose rough ruby rude russia sadness safe safer saga said salaries sale salmon same samples sandy sara saying scared scattered scene school scratch screaming seal seated seats seeing seeking sending sent series serving settling shade shake shaking shall shame shane share shared sharing shaw sheets shifted shifting shining shit shocked shocking short shorter shouting shy siblings side sided singh sink sins sister site situated skill skip slap slave sleeping slice slight slim slowly small smiled smiles smiling snap sober socks soda soldiers solving someone something sometimes somewhere sony sort soup sour spare special species spelling spencer spending spent spider spike spine spirit spite split spot spotted spring stabbed stack stairs stake stare stark start state stated stating stats status steal steep steering sterling stevens still stole storage store stored storm strange stranger streaming streams striker strikes striking string strong strongest strongly struck struggled struggles struggling student studied studies study stuffed stunning submit submitted suck suffer summer sunny supported supporter supporting supports sure surfaces surgical surveys survivor swap sworn tablets tail talk targeted targeting targets taxpayer taylor teach teacher teaches teddy tempted tenants testing texture than that their there thing think thirty this thought threat threaten through thunder tide tight time tips tired today todd together tomorrow tony took tool touched touches touching tough tourist tower town transition trap trapped travel travelled treated treating tribes tried tries trigger trim trio trip trying turning tweeted tweets twenty under unit until useful varied varies varying vegas vehicles verdict viewers viewing village villain violated violent visa visit waited waiting wake waking wales walt walter wanted wanting wants warm warn warner warrior wash weaker weakness wealth wealthy weed week weekend whatever where which while whole wide wider wife willing winner winning wins winter wipe wiped wise wish wishes without witness witnesses wives wolf woman wonder wonderful word working world worse would wounded write yard year young younger yours'.split(' '));
  const IRR={sang:'sing',sung:'sing',wrote:'write',written:'write',drew:'draw',drawn:'draw',flew:'fly',flown:'fly',swam:'swim',swum:'swim',rode:'ride',ridden:'ride',built:'build',made:'make',wove:'weave',woven:'weave',grew:'grow',grown:'grow',fought:'fight',spoke:'speak',spoken:'speak',drove:'drive',driven:'drive'},SYN={create:'make',craft:'make',construct:'build',prepare:'cook',making:'make',build:'make',make:'build',creating:'make',building:'make',do:'make'};
  const clean=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').toLowerCase().replace(/['’`]/g,'');
  const words=s=>clean(s).match(/[\p{L}\p{M}\p{N}]+/gu)||[];
  const forms=w=>{const o=[w];if(!/^[a-z]+$/.test(w)||w.length<3)return o;const V=/[aeiou]/,b=w.replace(/e$/,''),e=w!==b;
    o.push(w+'s',w+'es');if(e)o.push(b+'ing',b+'er',b+'ers',w+'d',w+'r',w+'rs');else o.push(w+'ing',w+'er',w+'ers',w+'ed',w+'ings');
    if(/[^aeiou]y$/.test(w))o.push(w.slice(0,-1)+'ies',w.slice(0,-1)+'ied');
    if(/[^aeiou][aeiou][bdglmnprt]$/.test(w)&&w.length<6){const l=w.at(-1);o.push(w+l+'ing',w+l+'er',w+l+'ers',w+l+'ed')}return o};
  const trie=new Map(),base=new Map(),singles=new Map();
  const add=(phrase,ref)=>{const ex=phrase[0]==='=',raw=words(phrase),t=raw.filter(w=>!FILL.has(w)),use=t.length?t:raw;let n=trie;use.forEach(w=>{if(!n.has(w))n.set(w,new Map());n=n.get(w);if(!ex)forms(w).forEach(f=>{if(!base.has(f))base.set(f,new Set());base.get(f).add(w)})});const L=n.get('$')||[];if(!L.some(r=>r.t===ref.t&&r.i===ref.i))L.push({...ref,ex});n.set('$',L);if(use.length===1&&!ex&&use[0].length>=4)singles.set(use[0],1)};
  let made=0;const prep=()=>{if(made)return;made=1;DICT.items.forEach((x,i)=>{x.a.forEach(p=>add(p,{t:'item',i}));add('='+x.n,{t:'item',i})});DICT.groups.forEach((x,i)=>x.a.forEach(p=>add(p,{t:'group',i})));DICT.cui.forEach((x,i)=>x.a.forEach(p=>add(p,{t:'cui',i})));DICT.lang.forEach((x,i)=>x.a.forEach(p=>add(p,{t:'lang',i})))};addEventListener('load',()=>setTimeout(()=>(self.requestIdleCallback||setTimeout)(prep),700));
  self.MATCHADD=(k,i)=>{if(!made)return;const x=DICT[k][i],t=k==='items'?'item':k;x.a.forEach(p=>add(p,{t,i}));if(t==='item')add('='+x.n,{t,i})};
  const cand=w=>{const s=new Set([w]);if(IRR[w])s.add(IRR[w]);(base.get(w)||[]).forEach(x=>s.add(x));if(SYN[w])s.add(SYN[w]);return s};
  const osa=(a,b,m)=>{if(Math.abs(a.length-b.length)>m)return 9;const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[a.length][b.length]};
  // names of countries and known cities are never spelling mistakes
  let PLW=null;const place=w=>{if(!PLW){PLW=new Set();try{const n=new Intl.DisplayNames(['en'],{type:'region',fallback:'none'});for(let i=65;i<91;i++)for(let j=65;j<91;j++){const x=n.of(String.fromCharCode(i,j));if(x)words(x).forEach(y=>PLW.add(y))}}catch{}}if(PLW.has(w))return true;const c=self.TRAVEL?.city?.(w);return!!c&&words(typeof c==='string'?c:c.n||'').includes(w)};
  const near=(w,max)=>{if(w.length<4||COMMON.has(w)||place(w)||COMMON.has(w.replace(/(ed|ing|s)$/,''))||base.has(w)||trie.has(w)||!/^[a-z]+$/.test(w))return null;const m=Math.min(max,w.length<7?1:2);let best=null,bd=m+1;for(const k of base.keys()){if(k.length<4||k[0]!==w[0]&&k[1]!==w[1])continue;const d=osa(w,k,m);if(d===2&&(w[0]!==k[0]||w.length<8&&w.slice(0,2)!==k.slice(0,2)))continue;if(d<bd||(d===bd&&best&&k[0]===w[0]&&best[0]!==w[0])){let hit=null;for(const b of base.get(k))if(singles.has(b)){hit=b;break}if(hit){bd=d;best=k}}}return best};
  const scan=(tok)=>{const out=[];for(let i=0;i<tok.length;i++){let found=null;const go=(n,j,raw)=>{const e=n.get('$');if(e&&j>i){const ok=e.filter(r=>!r.ex||raw);if(ok.length&&(!found||j>found.j||(j===found.j&&raw&&!found.raw)))found={i,j,refs:ok,raw}}if(j<tok.length&&tok[j].w!=='|')for(const c of cand(tok[j].w))if(n.has(c))go(n.get(c),j+1,raw&&c===tok[j].w)};go(trie,i,true);if(found)out.push(found)}
    return out.filter(m=>!out.some(o=>o!==m&&o.i<=m.i&&o.j>=m.j&&(o.j-o.i)>(m.j-m.i)))};
  return text=>{prep();
    let s=clean(text).replace(/[.,;:!?\n()"“”]+/g,' | ');if(!/\b(tie|cloth|fabric|cotton|wool|silk|yarn|thread|indigo|natural|block|leather)\b/.test(s))s=s.replace(/\bdying\b/g,' ');
    s=s.replace(/(?<!\b(?:can|could|do|did|am|have|had|is|will|would|should) )\b(?:hate|hates|dislike|dont like|do not like|not into|not interested in|instead of|rather than|tired of|bored of|sick of|except|other than|anything but|no more|not)\s+(?:(?:to|learn|learning|the|a|any|doing)\s+)*[\p{L}\p{M}]+/gu,' | ');
    const raw=s.match(/\||[\p{L}\p{M}\p{N}]+/gu)||[];let ctx=0,trig=raw.findIndex((w,i)=>/^(learn|try|want|teach|master|practise|practice|study)$/.test(w)&&!raw.slice(i+1).includes('learn'));
    const tok=[];raw.forEach((w,p)=>{if(/^(for|because|like|before|after|when|while|who|whose|about|so|since|from|despite|although)$/.test(w))ctx=1;if(/^(learn|try|want)$/.test(w))ctx=0;if(w==='|'){ctx=0;tok.push({w});return}if(!FILL.has(w))tok.push({w,p,ctx})});
    if(!tok.some(t=>t.w!=='|')){raw.forEach((w,p)=>tok.push({w,p,ctx:0}))}
    let ms=scan(tok),fixed='';
    if(!ms.some(m=>m.refs.some(r=>r.t==='item'))){ // joined or split words, then spelling
      for(let i=0;i<tok.length-1&&!fixed;i++){const j=tok[i].w+tok[i+1].w;if(tok[i].w!=='|'&&tok[i+1].w!=='|'&&j.length>5&&base.has(j)&&singles.has([...base.get(j)][0])){tok.splice(i,2,{...tok[i],w:j});fixed=j}}
      if(!fixed)tok.forEach(t=>{if(t.w==='|'||ms.some(m=>tok.slice(m.i,m.j).includes(t)))return;if(ms.length&&t.w.length<7)return;const n=near(t.w,ms.length?1:2);if(n){t.w=n;fixed=n}});if(fixed)ms=scan(tok)}
    const S=ms.flatMap(m=>m.refs.map(r=>{const a=tok[m.i];return{...r,words:m.j-m.i,pos:a.p,ctx:a.ctx,sc:(r.t==='item'&&DICT.items[r.i].f==='rest'?5:{item:30,group:10,cui:0,lang:0}[r.t])+(trig<0||a.p>trig?15:0)-(a.ctx?25:0)+(m.j-m.i)*3-a.p*.05}}));
    const adj=S.filter(x=>x.t==='cui').sort((a,b)=>b.sc-a.sc)[0],lang=S.filter(x=>x.t==='lang').sort((a,b)=>b.sc-a.sc)[0],top=S.filter(x=>x.t==='item'||x.t==='group').sort((a,b)=>b.sc-a.sc),t=top[0];
    const G=t?.t==='group'?DICT.groups[t.i].n:'',near2=a=>a&&t&&Math.abs(a.pos-t.pos)<4;
    if(/\b(basic mountaineering|mountaineering course)\b/.test(s))return{item:DICT.items.findIndex(i=>i.n==='Mountaineer training'),fixed};
    if(/\bteach(?:ing)? english\b|\benglish teacher\b/.test(s))return{item:DICT.items.findIndex(i=>i.n==='Teaching English'),fixed};
    if(lang&&(!t||G==='Language'||(G==='Teaching')))return{lang:lang.i,fixed};
    if(adj&&!t&&!lang)return{cui:adj.i,fixed};
    if(!t)return null;
    if(adj&&near2(adj)){if(/^Cooking|^Baking/.test(G))return{cui:adj.i,fixed};if(t.t==='group'&&/^(Dance|Folk dance|Music|Martial arts|Painting|Art|Craft)$/.test(G)&&!/^(indian|desi)$/.test(DICT.cui[adj.i].a[0]))return{made:DICT.cui[adj.i].n+' '+G.toLowerCase().replace('folk ',''),fam:{D:'dance',F:'dance',M:G==='Music'?'music':'martial',P:'art',A:'art',C:'craft'}[G[0]],from:DICT.cui[adj.i].p,fixed}}
    if(/\b(certif\w*|qualif\w*|diplomas?|licen[cs]ed?|accredit\w*|credentials?)\b/.test(s)){const cm={'Scuba diving':'Open water diver','Yoga':'Yoga teacher training','Wine making':'WSET wine award','Coffee':'Barista certificate','Sailing':'Competent Crew sailing','Trekking':'Mountaineer training','Drone flying':'Drone pilot certificate','Freediving':'Freediver certificate','Paragliding':'Paragliding pilot','Skydiving':'Skydiving licence','Surfing':'Surf instructor','Massage':'Massage certificate','Farming':'Permaculture design certificate','Flying a plane':'Private pilot licence','First aid':'First aid certificate','Make-up':'Make-up diploma','Jewellery':'Gemmology','Teaching':'Teaching English'};const x=top.find(x=>x.t==='item'&&cm[DICT.items[x.i].n]);if(x)return{item:DICT.items.findIndex(i=>i.n===cm[DICT.items[x.i].n]),fixed}}
    if(/\bor\b/.test(s)){const u=[...new Map(top.filter(x=>x.t==='item'&&!x.ctx).map(x=>[x.i,x])).values()];if(u.length>1)return{pick:u.map(x=>DICT.items[x.i].n),fixed}}
    return{[t.t]:t.i,fixed,from:t.t==='item'&&adj&&near2(adj)?DICT.cui[adj.i].p.split(', ').pop():''}};
})();
// How a week goes for each family of skills. {x} is the skill.
const FAM={
dance:{t:'Dance {x}',m:'stage',c:['red','gold','purple'],q:'Do you want to perform it, or just stop feeling shy?',s:'Watching first, then standing the way dancers stand;Hold the basic posture|The first steps, without music;Keep them in order|The same steps, with music;Stay on the beat|Arms, hands and face;Dance with your whole body|A short piece, broken into parts;Remember it through|Dancing beside people who grew up with it;Follow without stopping',h:'Dance for ten minutes a day at home|Listen to the music until you can hum it|Stretch hips and ankles'},
music:{t:'Learn {x}',m:'city',c:['purple','blue','gold'],q:'One song you love, or how music works?',s:'Listening, then making a first clean sound;Play or sing one clean note|Rhythm, clapped before it is played;Keep steady time|A first short tune;Get through it slowly|The hard bit, on its own;Fix one thing by yourself|Playing with someone else;Listen while you play|One full piece for a small room;Play it through',h:'Practise fifteen minutes a day|Listen to one great player closely|Learn to clap the rhythm first'},
martial:{t:'Train in {x}',m:'studio',c:['red','blue','earth'],q:'Are you here for strength, calm or confidence?',s:'Stance, breath and how to fall safely;Stand so you are hard to move|One movement, a hundred times;Do it without rushing|Distance and timing with a partner;Know when you are too close|Putting two movements together;Finish in balance|Controlled practice with a teacher;Stay calm under pressure|Repeat everything, slower and better;See what changed',h:'Stretch every day|Practise a low stance|Tell your teacher about any injury before you start'},
sport:{t:'Get better at {x}',m:'mountain',c:['blue','green','gold'],q:'To compete, or to enjoy it more?',s:'A coach watches you and says nothing;Know your real starting point|One basic, rebuilt;Do it correctly when fresh|The same basic, when tired;Hold your form|Reading the game or the route;Choose before you react|A practice match or a long session;Use one new thing|Review with your coach;Name the next thing to fix',h:'Move for thirty minutes a day|Film yourself once|Sleep more than you think you need'},
water:{t:'Learn {x}',m:'sea',c:['blue','green'],q:'Are you comfortable in water, or a little afraid?',s:'Shallow water, breath and staying calm;Breathe slowly in the water|The basic position;Hold it without panic|First tries, with an instructor beside you;Do it once on purpose|Safety, wind and currents;Know when not to go in|A longer session;Rest without stopping|Doing it with less help;Trust yourself a little',h:'Swim twice a week|Practise slow breathing|Tell the instructor about any health condition'},
craft:{t:'Learn {x}',m:'studio',c:['earth','gold','green'],q:'Something to use every day, or something to keep?',s:'The materials, and where they come from;Tell good material from bad|Tools, and keeping them in order;Use the main tool safely|One basic technique, repeated;Do it evenly|A first small piece, with mistakes;Finish something|Going back to fix what went wrong;Correct it yourself|Your own design;Make a piece you would give away',h:'Practise on cheap material|Look closely at how things are made|Draw what you want to make'},
art:{t:'Learn {x}',m:'studio',c:['purple','gold','red'],q:'To copy the masters, or to find your own hand?',s:'Looking slowly at great work;See how it was built|Line;Draw without lifting too often|Light, shade and colour;Mix what you see|Copying one detail;Get close|A small finished piece;Know when to stop|Your own subject;Make something only you would make',h:'Draw for ten minutes a day|Copy one picture you love|Carry a small notebook'},
food:{t:'Cook {x}',m:'field',c:['gold','red','green'],q:'Which one dish would you be proud to serve?',s:'The market, and eating before cooking;Name what makes the food taste of this place|The base flavours;Make the paste, stock or spice mix|One everyday dish;Cook it without looking anything up|One dish for a special day;Handle the timing|The same dishes, no help;Fix a dish by tasting|A table for other people;Serve a full meal',h:'Cook one dish three times|Taste as you go|Write down what you cannot eat'},
drink:{t:'Learn {x}',m:'field',c:['gold','earth','purple'],q:'To make it, or to understand what is in the glass?',s:'What it is made from;Recognise the raw ingredients|How it is made, step by step;Explain the process|Smelling and tasting, a little at a time;Describe it plainly|Working beside someone who makes it;Do one job properly|Balance;Fix one that tastes wrong|Your own version;Serve it with confidence',h:'Taste slowly, and write three words|Learn one classic well|Remember you can learn this without drinking much'},
language:{t:'Speak {x}',m:'city',c:['green','blue','red'],q:'To order dinner, or to make a friend?',s:'The fifty words you need today;Greet, order and thank|The market, with no English;Buy lunch|A meal with a family;Ask three questions|Getting lost on purpose;Ask the way and understand|One topic you love;Talk for five minutes|An evening with people you met;Hold a conversation',h:'Learn ten words a day|Speak out loud, not in your head|Watch one film twice'},
stage:{t:'Try {x}',m:'stage',c:['red','purple','gold'],q:'Do you want an audience, or just the courage?',s:'Games, voice and looking silly;Stop hiding|Watching good people work, then asking how;Name what they did|One short piece;Get to the end|Doing it again with notes;Take a note without arguing|In front of five people;Hold a silence|In front of a small room;Do it anyway',h:'Read aloud every day|Watch one performance closely|Tell one story to a friend'},
nature:{t:'Learn {x}',m:'forest',c:['green','earth','blue'],q:'To know the names, or to be outside more?',s:'Walking slowly with someone who knows;Notice twice as much|Names, calls, tracks or leaves;Recognise ten|The early morning;See what most people miss|Doing some of the work;Be useful for an hour|What is changing here, and why;Explain it to a child|Going out with less help;Lead a short walk',h:'Watch one tree or field all week|Learn five local species|Walk without headphones'},
wellness:{t:'Learn {x}',m:'mountain',c:['green','purple','blue'],q:'What are you hoping will feel different?',s:'Arriving properly, and doing less;Sit without reaching for your phone|The breath;Slow yourself down|The basic practice;Do it alone for ten minutes|A quiet morning;Be comfortable with silence|Longer practice;Stay with it when it is dull|Building your own routine;Know what you will keep',h:'Start with five minutes a day|Sleep and wake at the same time|Ask your doctor first if you have a health condition'},
adventure:{t:'Try {x}',m:'mountain',c:['red','blue','gold'],q:'How scared are you, honestly?',s:'Safety, equipment and the people in charge;Check your own gear|Practice on easy ground;Do it calmly|A first real try, with a licensed instructor;Do it once|Weather and saying no;Know a bad day when you see one|A longer or bigger attempt, if conditions allow;Trust your training|The one you will remember;Do it with a quiet mind',h:'Get fitter than you think you need to be|Check insurance covers it|Tell the operator about any health condition'},
tech:{t:'Learn {x}',m:'city',c:['blue','purple','green'],q:'For work, or for one idea you cannot let go of?',s:'What you want to make, on one page;Say it in a sentence|The basic tools;Make something tiny work|Copying something good, to see how it is done;Explain each part|Your own small version;Finish it badly|Showing it to a stranger;Hear what is confusing|Making it better;Put it in front of people',h:'Make one small thing this week|Follow one good free tutorial|Write down the idea'},
style:{t:'Learn {x}',m:'studio',c:['purple','red','gold'],q:'For yourself, or to do it for others?',s:'Looking at faces, shapes and light;See before you touch|Tools and hygiene;Keep a clean, safe kit|One basic look, slowly;Repeat it evenly|Working on a real person;Listen to what they want|Fixing mistakes calmly;Correct without starting over|A full look, start to finish;Do it against the clock',h:'Practise on yourself or a patient friend|Collect ten looks you love|Do a patch test before using new products'},
inspire:{t:'{x}',m:'mountain',c:['gold','purple','blue'],q:'What do you want to feel when you come home?',s:'Arriving with one question, not a checklist;Say your question out loud|Seeing the famous thing, early, before the crowd;Look for longer than is polite|Meeting someone who does the work;Ask how, not just why|A day behind the scenes;Notice what visitors miss|A quiet day with a notebook;Name three ideas worth stealing|Turning one idea into a plan;Decide what changes on Monday',h:'Write down the question you are carrying|Read or watch one thing about the place|Leave one day empty on purpose'},
rest:{t:'{x}',m:'sea',c:['blue','green'],q:'What would make it a good rest for you?',s:'A long walk in the morning, before the shops open;Know the streets around your bed|The famous place, early, before the crowd;Look for longer than is polite',h:'Leave one day empty|Pack less'},
cert:{t:'{x}',m:'mountain',c:['blue','gold','green'],q:'For a career, or for yourself?',s:'Theory, and what the assessor looks for;Know exactly what you will be tested on|The basic skills, on easy ground;Do each one slowly and correctly|The same skills, with less help;Spot your own mistakes|The hard part, broken into pieces;Do the bit you were avoiding|A full practice assessment;Know what to fix tonight|Fixing the gaps with your instructor;Walk in calm',h:'Read the official syllabus before you arrive|Check age, fitness and medical rules with the awarding body|Practise the basics so the course time goes on the hard parts'},
mind:{t:'Learn {x}',m:'city',c:['earth','blue','gold'],q:'What would you do with it the week after?',s:'Why you want this;Say it plainly|Learning from someone who does it well;Name what they do differently|A first small try;Do it with help|What went wrong;Change one thing|A harder try, with real people;Stay with it|Doing it alone;Know your next step',h:'Read one good book on it|Talk to one person who does it|Write down what you want by the last day'}};
// Nine doors into everything on the site.
const CATS={
make:{n:'Make',img:'make',x:'74%',l:'Leave with something you made, and hands that could make another.',g:[['With your hands','craft'],['Draw, paint and carve','art']]},
taste:{n:'Eat and drink',img:'cook',x:'72%',l:'Cook it, bake it, brew it or pour it, where people argue about how it should be done.',g:[['Cook and bake','food'],['Pour','drink'],['Cook like a local','cui']]},
move:{n:'Move',img:'thai',x:'72%',l:'Fight, climb, run or stretch. Find out what your body can do.',g:[['Fight and defend','martial'],['Play and train','sport']]},
wild:{n:'Water and wild',img:'water',x:'68%',l:'Boats, waves, mountains and open sky. Come home braver than you left.',g:[['On and under water','water'],['Mountains, roads and sky','adventure']]},
perform:{n:'Perform',img:'perform',x:'71%',l:'Dance it, play it, sing it or say it, in front of people.',g:[['Dance','dance'],['Play and sing','music'],['Stage and screen','stage']]},
style:{n:'Style and beauty',img:'style',x:'85%',l:'Make-up, hair, clothes and the confidence that comes with them.',g:[['Look and dress','style']]},
nature:{n:'Nature',img:'nature',x:'71%',l:'Learn the names of things, and how to look after them.',g:[['Look, grow and care','nature']]},
mind:{n:'Mind',img:'mind',x:'71%',l:'Languages, ideas, quiet and new kinds of work.',g:[['Think and speak up','mind'],['Slow down','wellness'],['Speak a language','lang'],['Build with technology','tech']]},
certified:{n:'Get certified',img:'certified',x:'80%',l:'Travel, train and come home with a real qualification. It is awarded by the official body, never by us, and you have to earn it.',g:[['Pick one','cert']]},
inspire:{n:'Be inspired',img:'inspire',x:'85%',l:'No skill to master. Go and see how other people live, build and dream, and come home different.',g:[['Go and see','inspire'],['Just a holiday','rest']]},
meet:{n:'Conferences',img:'meet',x:'82%',l:'Go where your people are. Pick a conference or a festival, and we plan the trip around it, with a day or two to see the place.',g:[['Technology and startups','cfT'],['For students','cfU'],['Science and climate','cfS'],['Film, design and games','cfA'],['Books and ideas','cfB']]}};
{const F={craft:'Pottery,Weaving,Woodwork,Perfume,Glassblowing,Leatherwork,Papermaking,Jewellery,Boat building,Bronze casting,Instrument making,Watchmaking',art:'Calligraphy,Mural painting,Stone carving,Mosaic,Photography',food:'Bread,Cheese,Chocolate,Sushi,Pasta,Pizza,Thai cooking,Kerala sadya,Biryani,Fermenting,Olive oil,Spices,Gelato',drink:'Coffee,Tea,Wine making',martial:'Kalaripayattu,Karate,Capoeira,Muay Thai',sport:'Climbing,Archery',water:'Surfing,Fishing,Scuba diving,Kayaking,Sailing',adventure:'Trekking,Skiing,Horse riding,Motorcycling,Paragliding',dance:'Tango,Flamenco,Classical dance,Salsa',music:'Indian music,Chenda,Singing,Fado and guitar',stage:'Puppetry',nature:'Stargazing,Birdwatching,Farming,Wildlife tracking,Ikebana,Beekeeping',mind:'Writing,Chess',wellness:'Yoga'};
  for(const f in F)F[f].split(',').forEach(n=>{const x=DICT.items.find(i=>i.n===n);if(!x)throw Error('no '+n);x.f2=f});
  // always last, so the numbers of the skills built into the site never move
  try{EXTRA(JSON.parse(localStorage.getItem('peripatos.extra')))}catch{}
  self.inFam=f=>f==='cui'?DICT.cui.map(x=>[x.n,'I want to learn '+x.n+' cooking',x.v||(x.w?0:1),'',x.p]):f==='lang'?[...DICT.lang.map(x=>[x.n,'I want to speak '+x.n,x.v||(x.w?0:1),'',x.p]),['Sign language','I want to learn sign language']]:DICT.items.filter(x=>(x.f2||x.f)===f).map(x=>[x.n.replace(/^The (.)/,(m,a)=>a.toUpperCase()),(f==='rest'?'I want ':f==='inspire'&&x.w?'I want to see ':f.startsWith('cf')?'I want to go to ':'I want to learn ')+x.n,(x.f2?1e8:0)+(x.v||(x.w?0:1)),x.g||'',(x.w?x.d||x.o:x.o||x.d)]);
  Object.values(CATS).forEach(c=>c.count=c.g.reduce((a,g)=>a+inFam(g[1]).length,0));
  const $=i=>document.getElementById(i),el=(t,k,x)=>{const e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e},keys=Object.keys(CATS);
  document.querySelectorAll('[data-mosaic]').forEach(m=>keys.forEach(k=>{const c=CATS[k],a=el('a'),i=new Image,s=el('span');a.href='#'+k;i.src=c.img+'.svg';i.alt=ALT[c.img]||'';i.loading='lazy';i.style.setProperty('--x',c.x);s.append(el('strong','',c.n),el('em','',c.count+(k==='inspire'?' journeys':k==='certified'?' certificates':k==='meet'?' events':' skills')));a.append(i,s);m.append(a)}));
  document.querySelectorAll('[data-total]').forEach(t=>t.textContent=Object.values(CATS).reduce((a,c)=>a+c.count,0).toLocaleString());
  {const nm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase(),L=keys.flatMap(k=>CATS[k].g.flatMap(([h,f])=>inFam(f).map(x=>({n:x[0]+(f==='cui'?' food':f==='lang'?' language':''),w:x[1],v:x[2]||0,p:x[4]||'',s:nm(x[0]),q:nm(x[4]||'')}))));const HV=new Set(L.map(x=>x.n+'|'+x.p));Object.entries(ALSO).forEach(([p,l])=>l.forEach(n=>{if(!HV.has(n+'|'+p)&&HV.add(n+'|'+p))L.push({n,w:'I want to learn '+n+' in '+p,v:-1,p,s:'~',q:nm(p)})}));
    self.ADDSKILLS=l=>EXTRA(l).forEach(([k,i])=>{const x=DICT[k][i],p=x.p||x.o||x.d;MATCHADD(k,i);L.push({n:x.n+(k==='cui'?' food':k==='lang'?' language':''),w:k==='cui'?'I want to learn '+x.n+' cooking':k==='lang'?'I want to speak '+x.n:'I want to learn '+x.n,v:0,p,s:nm(x.n),q:nm(p)})});
    self.SEEKL=L;document.querySelectorAll('[data-find]').forEach(fm=>{const i=fm.querySelector('input'),o=fm.querySelector('.fr'),go=()=>{const t=nm(i.value.trim());if(t.length<2){o.replaceChildren();return[]}
      const sc=x=>x.s===t?9:x.s.startsWith(t)?7:x.s.includes(' '+t)?6:x.q.startsWith(t)?5:x.q.includes(' '+t)?4:t.length>2&&x.s.includes(t)?3:0,m=L.map(x=>[sc(x),x]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]||b[1].v-a[1].v||a[1].n.localeCompare(b[1].n));
      const u=el('ul');m.slice(0,8).forEach(([,x])=>{const l=el('li'),a=el('a','',x.n);a.href='#plan';if(x.n==='Muay Thai')a.href='#muay-thai';else if(x.n==='Wine making')a.href='#wine';else a.dataset.wish=x.w;if(x.p)a.append(el('span','',x.p));l.append(a);u.append(l)});
      const n=el('p','',m.length>8?`${m.length} matches. Keep typing to narrow it down.`:m.length?'':'Not on our list yet. We can still build it.');if(!m.length){const a=el('a','btn','Build it');a.href='#plan';a.dataset.wish='I want to learn '+i.value.trim();const d=el('div','do'),q=el('a','txt','Ask us to add it');q.href=askNew(i.value.trim());q.dataset.newskill=i.value.trim();d.append(a,q);o.replaceChildren(n,d)}else o.replaceChildren(u,...(n.textContent?[n]:[]));return m};
      i.oninput=go;fm.onsubmit=e=>{e.preventDefault();go();o.querySelector('a')?.click()}})}
  addEventListener('hashchange',()=>document.querySelectorAll('[data-find]').forEach(f=>{f.reset();f.querySelector('.fr').replaceChildren()}));
  self.openCat=k=>{const c=CATS[k];$('kimg').src=c.img+'.svg';$('kimg').alt=ALT[c.img]||'';$('kimg').style.setProperty('--x',c.x);$('kt').textContent=c.n;$('kl').textContent=c.l;
    $('kn').replaceChildren(...keys.map(i=>{const a=el('a','',CATS[i].n);a.href='#'+i;if(i===k)a.setAttribute('aria-current','page');return a}));
    const row=([n,w])=>{const l=el('li'),a=el('a','',n);const deep={'Muay Thai':'muay-thai','Wine making':'wine','Cooking from the start':'cooking',Surfing:'surfing',Bread:'bread',Tango:'tango',Pottery:'pottery',Flamenco:'flamenco'}[n];a.href='#'+(deep||'plan');if(!deep)a.dataset.wish=w;l.append(a);return l},az=(a,b)=>a[0].localeCompare(b[0]),list=x=>{const u=el('ul');u.append(...x.sort(az).map(row));return u};
    $('kw').replaceChildren(...c.g.map(([h,f])=>{const d=el('div'),box=el('div','wl'),all=[...inFam(f),...(f==='food'?[['Cooking from the start','',9]]:[])],rank=[...all].sort((a,b)=>(b[2]||0)-(a[2]||0)||az(a,b)),top=all.length>26?rank.slice(0,18):all,rest=rank.filter(x=>!top.includes(x));box.append(list([...top]));
      if(rest.length){const b=el('button','mr',`Show all ${all.length}`);b.type='button';b.onclick=()=>{if(self.SHEET?.(h,all))return;const g=new Map();rest.forEach(x=>{const q=x[3]||'';g.has(q)||g.set(q,[]);g.get(q).push(x)});const o=[...g].sort((a,b)=>!a[0]-!b[0]||b[1].length-a[1].length).flatMap(([t,l])=>[...(g.size>1?[el('h3','sh',t||'And more')]:[]),list(l)]);b.replaceWith(...o);const y=box.querySelectorAll('ul')[1]?.querySelector('a');y?.focus({preventScroll:true})};box.append(b)}
      d.append(el('h2','wh',h),box);return d}));
    const nx=keys[(keys.indexOf(k)+1)%keys.length];$('kx').href='#'+nx;$('kxt').textContent=CATS[nx].n};
}
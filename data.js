/* Alles wat je kunt aanpassen staat hier.
   Een presentatie heeft 5 slides: [titel, "puntje|puntje", wat je vertelt (staat op het papiertje)].
   De laatste slide ("Zijn er nog vragen?") komt er vanzelf bij.
   indeling = hoe de 6 slides eruitzien:
     titelslide: midden, vol, twee, hoeken, links
     slide 2 t/m 5: zij, groot, vol, rek, drie, collage, pijlen, ster, wolk, stappen, wordart,
       "tabel:links=rechts;links=rechts" of "grafiek:naam=getal;naam=getal:eenheid"
     laatste slide: man, vol, balon, einde
   Foto's: img/slides/<id>-1.jpg t/m -5.jpg, plus -6 en -7 als extra, en img/wie/<id>.jpg
   thema: wit, blauw, blokjes, regenboog, zonsondergang, groen, paars, geel, roze, kurk, marmer, ijs, lucht, zwart, krijtbord */

const PRESENTATIES = [
 {id:"hamsters", naam:"Hamsters", thema:"wit", indeling:["midden","pijlen","rek","tabel:Overdag=slapen;'s Nachts=HERRIE","wolk","man"], slides:[
  ["Hamsters","","Hoi! Mijn presentatie gaat over hamsters. Een hamster is klein, rond en altijd druk."],
  ["Wangzakken","Heel veel eten erin|Tot aan zijn schouders!","In zijn wangen kan hij heel veel eten bewaren. Die wangzakken lopen door tot aan zijn schouders."],
  ["Rennen","Kilometers per nacht|Hij komt nergens aan","In één nacht rent een hamster kilometers in zijn rad. En hij komt nergens aan."],
  ["Slapen","Overdag: slapen|'s Nachts: herrie","Overdag slaapt hij. 's Nachts wordt hij wakker en maakt hij herrie."],
  ["Vrienden","Goudhamster = liever alleen|Anders ruzie","Een goudhamster woont het liefst alleen. Twee in één kooi wordt vechten."]]},
 {id:"bananen", naam:"Bananen", thema:"regenboog", indeling:["vol","zij","tabel:Banaan=wel een bes;Aardbei=geen bes","ster","wordart","vol"], slides:[
  ["Bananen","","Mijn presentatie gaat over bananen. Een banaan heeft zijn eigen verpakking. Slim!"],
  ["Waar groeien ze?","Niet aan een boom|Aan een reuzenplant","Een bananenboom is geen boom. Het is een reuzenplant zonder hout."],
  ["Wat is het?","Een banaan is een BES|Een aardbei niet!","Een banaan is officieel een bes. Een aardbei is dat juist niet!"],
  ["Gevaarlijk???","Beetje radioactief|Je mag hem wel eten","Er zit kalium in, dus een banaan is een heel klein beetje radioactief. Je mag hem gewoon eten."],
  ["Bruine bananen","Hoe bruiner|Hoe zoeter","Hoe bruiner de banaan, hoe zoeter. Het zetmeel verandert in suiker."]]},
 {id:"cactussen", naam:"Cactussen", thema:"zonsondergang", indeling:["twee","pijlen","drie","vol","grafiek:Saguaro=12;Deur=2:meter hoog","einde"], slides:[
  ["Cactussen","","Mijn presentatie gaat over cactussen. Niet knuffelen."],
  ["Stekels","Stekels zijn bladeren|Au","Die stekels zijn eigenlijk bladeren. Zo verliest hij bijna geen water."],
  ["Water","Hij is een soort fles|Dikke buik vol water","Een cactus is een soort fles. Hij bewaart water in zijn dikke buik."],
  ["Bloemen","Soms maar 1 nacht!|Daarna op","Sommige cactussen bloeien maar één nacht. Daarna is de bloem alweer op."],
  ["De grootste","12 meter hoog|150 jaar oud","De saguaro wordt wel 12 meter hoog en kan 150 jaar oud worden."]]},
 {id:"koeien", naam:"Koeien", thema:"groen", indeling:["hoeken","pijlen","grafiek:Jij=2;Koe=100:liter per dag","collage","groot","balon"], slides:[
  ["De koe","","Mijn presentatie gaat over de koe. Zij zegt boe en geeft melk."],
  ["De maag","4 delen|Eten gaat op en neer","De maag van een koe heeft vier delen. Eten gaat naar beneden, weer omhoog en weer naar beneden."],
  ["Drinken","100 liter op 1 dag|Bijna een badkuip","Een melkkoe drinkt op een warme dag wel 100 liter water. Dat is bijna een badkuip."],
  ["Vriendinnen","Koeien hebben een BFF|Anders stress","Koeien hebben een beste vriendin. Zonder haar krijgen ze stress."],
  ["Vlekken","Elke koe is anders|Net een vingerafdruk","Geen koe heeft dezelfde vlekken. Het is net een vingerafdruk."]]},
 {id:"kaas", naam:"Kaas", thema:"geel", indeling:["links","tabel:Melk=10 liter;Kaas=1 kilo","vol","grafiek:Kaas=7000;Piramides=4500:jaar oud","wolk","einde"], slides:[
  ["Kaas","","Mijn presentatie gaat over kaas. Nederland is daar heel erg goed in."],
  ["Hoe maak je het?","10 liter melk|= 1 kilo kaas","Voor één kilo harde kaas heb je ongeveer tien liter melk nodig."],
  ["Blauwe kaas","Dat is schimmel|Expres!!","In blauwe kaas zit schimmel. Dat hoort zo en je mag het eten."],
  ["Geschiedenis","7000 jaar oud|Ouder dan piramides","Mensen maken al meer dan 7000 jaar kaas. Kaas is ouder dan de piramides."],
  ["Geluid","Verse kaas piept|Halloumi ook","Verse kaas kan piepen tegen je tanden. Halloumi doet dat ook."]]},
 {id:"dinos", naam:"Dinosaurussen", thema:"zonsondergang", indeling:["vol","grafiek:T. rex=12;Armpjes=1:meter","pijlen","zij","ster","man"], slides:[
  ["Dinosaurussen","","Mijn presentatie gaat over dinosaurussen. Ze zijn niet meer onder ons."],
  ["De T. rex","12 meter lang|Armpjes: 1 meter","De T. rex was 12 meter lang, maar zijn armpjes waren maar 1 meter."],
  ["De stegosaurus","Zo groot als een bus|Heel klein brein","De stegosaurus was zo groot als een bus. Zijn hersenen waren zo klein als een limoen."],
  ["De velociraptor","Zo groot als een kalkoen|Met veren","De echte velociraptor was zo groot als een kalkoen. En hij had veren!"],
  ["Het einde","Steen uit de ruimte|BOEM","66 miljoen jaar geleden kwam er een grote steen uit de ruimte. Alleen de vogels bleven over."]]},
 {id:"eieren", naam:"Eieren", thema:"blokjes", indeling:["midden","grafiek:Kip=1;Struisvogel=24:hoeveel kippeneieren","tabel:Zinkt=vers;Drijft=OUD","collage","wordart","balon"], slides:[
  ["Het ei","","Mijn presentatie gaat over het ei. Het komt uit een kip. Of was het andersom?"],
  ["Het grootste ei","Van de struisvogel|= 24 kippeneieren","In één struisvogelei passen ongeveer 24 kippeneieren."],
  ["Is het nog goed?","Zinkt: vers|Drijft: oud","Leg een ei in water. Zinkt het, dan is het vers. Drijft het, dan is het oud."],
  ["Kleuren","Ligt aan de kip|Blauw kan ook","De kleur hangt af van het soort kip. Er zijn zelfs kippen met blauwe eieren."],
  ["Hoeveel?","300 per jaar|Bijna nooit vrij","Een legkip legt ongeveer 300 eieren per jaar. Zij heeft bijna nooit vrij."]]},
 {id:"flamingos", naam:"Flamingo's", thema:"roze", indeling:["twee","groot","drie","pijlen","vol","vol"], slides:[
  ["Flamingo's","","Mijn presentatie gaat over de flamingo. Hij is roze en dat weet hij."],
  ["Slapen","Op 1 poot|Kost geen kracht","Hij slaapt op één poot. Dat kost hem bijna geen kracht."],
  ["Waarom roze?","Van garnaaltjes|Baby's zijn grijs","Zijn kleur komt uit algen en garnaaltjes. Een baby-flamingo is gewoon grijs."],
  ["Eten","Kop ondersteboven|Snavel = zeef","Hij eet met zijn kop ondersteboven. Zijn snavel is een zeef."],
  ["Vliegen","60 km per uur|Meestal 's nachts","Een flamingo kan vliegen, wel 60 kilometer per uur. Meestal 's nachts."]]},
 {id:"patat", naam:"Patat", thema:"regenboog", indeling:["hoeken","stappen","zij","ster","tabel:België=wij!;Frankrijk=nee, wij!","einde"], slides:[
  ["Patat","","Mijn presentatie gaat over patat. In het zuiden zeg je friet. Nu geen ruzie maken."],
  ["Bakken","2x in het vet|Gaar, dan krokant","Goede patat gaat twee keer in het vet. Eerst gaar, daarna krokant."],
  ["De aardappel","Uit Zuid-Amerika|Niet uit Nederland!","De aardappel komt uit Zuid-Amerika, uit het Andesgebergte. Niet uit Nederland!"],
  ["Canada","Patat + kaas + jus|Heet poutine","In Canada eten ze patat met kaas en jus. Dat heet poutine."],
  ["Wie was eerst?","België: wij!|Frankrijk: nee, wij!","België en Frankrijk zeggen allebei dat zij patat hebben bedacht. Ze zijn er nog niet uit."]]},
 {id:"kabouters", naam:"Tuinkabouters", thema:"kurk", indeling:["vol","drie","groot","ster","collage","man"], slides:[
  ["Tuinkabouters","","Mijn presentatie gaat over tuinkabouters. Ze werken in de tuin, maar doen niks."],
  ["Waar vandaan?","Uit Duitsland|Van klei","In de 19e eeuw werden ze in Duitsland beroemd. Daar maakten ze ze van klei."],
  ["Lampy","Al sinds 1847|Staat in een museum","De oudste tuinkabouter van Engeland heet Lampy. Hij kwam rond 1847 en staat nu in een museum."],
  ["Verboden!","Niet op de bloemenshow|In 2013 wel even","Op de chique bloemenshow van Chelsea mogen kabouters niet komen. In 2013 mocht het één keertje wel."],
  ["Ontvoerd","Gestolen uit de tuin|Dan op vakantie","Mensen stelen soms een kabouter en sturen dan vakantiefoto's van hem naar de baas."]]},
 {id:"goudvissen", naam:"Goudvissen", thema:"blauw", indeling:["links","wolk","vol","pijlen","rek","vol"], slides:[
  ["De goudvis","","Mijn presentatie gaat over de goudvis. Hij is niet van goud. Sorry."],
  ["Geheugen","3 seconden? Nee!|Wel maanden","Drie seconden geheugen? Niet waar! Een goudvis onthoudt dingen maandenlang."],
  ["Ogen","Geen oogleden|Slaapt met ogen open","Een goudvis heeft geen oogleden. Hij slaapt met zijn ogen open."],
  ["Waar woont hij?","Niet in een kom|Wordt wel 30 cm","Een kom is veel te klein. In een vijver kan hij wel 30 centimeter worden."],
  ["Kleur","Zonder licht bleek|Dus lekker zonnen","Zonder licht wordt een goudvis bleek. Hij moet dus echt zonnen."]]},
 {id:"maan", naam:"De maan", thema:"blauw", indeling:["midden","vol","wordart","drie","zij","balon"], slides:[
  ["De maan","","Mijn presentatie gaat over de maan. Die ken je van buiten."],
  ["De achterkant","Zie je nooit|Altijd dezelfde kant","We zien altijd dezelfde kant van de maan. De achterkant zie je nooit vanaf hier."],
  ["Mensen op de maan","12 mannen|Voetstappen staan er nog","Tussen 1969 en 1972 liepen er 12 mensen op de maan. Hun voetstappen staan er nog, want er is geen wind."],
  ["Rode maan","Aarde ervoor|Best eng","Soms staat de aarde precies voor de zon. Dan wordt de maan rood."],
  ["Hij gaat weg","4 cm per jaar|Doei maan","De maan gaat elk jaar bijna 4 centimeter verder weg. Zwaai maar."]]},
 {id:"octopussen", naam:"Octopussen", thema:"paars", indeling:["hoeken","pijlen","ster","collage","rek","einde"], slides:[
  ["De octopus","","Mijn presentatie gaat over de octopus. Hij kan acht mensen tegelijk een hand geven."],
  ["Hartjes","Hij heeft er 3|1 stopt bij zwemmen","Een octopus heeft drie harten. Als hij zwemt, stopt er eentje."],
  ["Bloed","Is blauw|Door koper","Zijn bloed is blauw. Dat komt door koper."],
  ["Hersenen","Zitten in zijn armen|Elke arm denkt zelf","De meeste hersencellen zitten in zijn armen. Elke arm denkt een beetje zelf."],
  ["Botten","0 botten|Past door een gaatje","Hij heeft geen botten. Hij past door een gaatje zo groot als zijn snavel."]]},
 {id:"pinguins", naam:"Pinguïns", thema:"ijs", indeling:["twee","grafiek:Jij=3;Pinguïn=35:km per uur","groot","wolk","drie","man"], slides:[
  ["Pinguïns","","Mijn presentatie gaat over pinguïns. Ze zijn altijd netjes gekleed."],
  ["Zwemmen","35 km per uur|Vliegen: nee","Vliegen kan hij niet, maar de ezelspinguïn zwemt wel 35 kilometer per uur."],
  ["Papa","2 maanden met het ei|Zonder eten!","Bij de keizerspinguïn staat papa twee maanden met het ei op zijn voeten. Zonder eten."],
  ["Verliefd","Geeft een steentje|Voor het nest","Sommige pinguïns geven hun liefje een steentje. Voor het nest."],
  ["Waar wonen ze?","Ook in Afrika|Op het strand","Er wonen ook pinguïns in Zuid-Afrika. Gewoon op het strand."]]},
 {id:"duiven", naam:"Duiven", thema:"lucht", indeling:["vol","stappen","zij","wolk","collage","vol"], slides:[
  ["Duiven","","Mijn presentatie gaat over duiven. Ze wonen op het station."],
  ["De weg vinden","Altijd naar huis|Zonder telefoon","Een postduif vindt van honderden kilometers ver de weg naar huis. Zonder telefoon."],
  ["Duivenmelk","Bestaat echt|Uit de keel","Papa en mama maken allebei melk in hun keel voor de baby. Dat heet echt duivenmelk."],
  ["Slim","Kent jouw gezicht|Wees aardig","Duiven kunnen mensen herkennen aan hun gezicht. Wees dus aardig."],
  ["Helden","Post in de oorlog|Met medaille","In de oorlog brachten duiven berichten rond. Sommige kregen een medaille."]]},
 {id:"pizza", naam:"Pizza", thema:"zonsondergang", indeling:["links","drie","grafiek:Jouw oven=250;Pizza-oven=430:graden","ster","rek","balon"], slides:[
  ["Pizza","","Mijn presentatie gaat over pizza. Een rond brood met geluk erop."],
  ["Waar vandaan?","Uit Napels|In Italië","De pizza zoals wij die kennen komt uit Napels, in Italië."],
  ["De oven","430 graden|Klaar in 90 seconden","Een echte Napolitaanse pizza is in 60 tot 90 seconden klaar. De oven is dan ruim 430 graden."],
  ["Pizza Hawaï","Komt uit Canada|Bedacht door een Griek","Pizza Hawaï komt uit Canada. Een Griek bedacht hem in 1962."],
  ["In de ruimte","Bezorgd in 2001|Lange rit","In 2001 werd er een pizza bezorgd bij het ruimtestation. Dat was een lange rit."]]},
 {id:"haaien", naam:"Haaien", thema:"blauw", indeling:["midden","wordart","grafiek:Haaien=400;Dino's=230:miljoen jaar geleden","pijlen","vol","einde"], slides:[
  ["Haaien","","Hai! Mijn presentatie gaat over haaien. Zij zeggen ook hai."],
  ["Tanden","Steeds nieuwe|Wel 30.000!","Een haai krijgt steeds nieuwe tanden. Soms wel 30.000 in zijn leven."],
  ["Hoe oud?","400 miljoen jaar|Ouder dan bomen","Haaien zwommen er al meer dan 400 miljoen jaar geleden. Toen waren er nog geen bomen."],
  ["Skelet","Geen botten|Net als je oor","Een haai heeft geen botten. Zijn skelet is van kraakbeen, net als jouw oren."],
  ["De grootste","De walvishaai|Eet geen mensen","De grootste haai is de walvishaai. Die eet vooral heel kleine beestjes en geen mensen."]]},
 {id:"slakken", naam:"Slakken", thema:"marmer", indeling:["hoeken","groot","rek","zij","tabel:Man?=ja;Vrouw?=ook ja","man"], slides:[
  ["De slak","","Mijn presentatie gaat over de slak. Hij is onderweg."],
  ["Tanden","Duizenden!|Op zijn tong","Een slak heeft duizenden mini-tandjes. Ze zitten op zijn tong."],
  ["Slijm","Daar glijdt hij op|Handig + vies","Hij glijdt op zijn eigen slijm. Hij kan zelfs over iets scherps zonder pijn."],
  ["Slapen","Soms 3 jaar|Als het droog is","Als het te droog is, kunnen sommige slakken wel drie jaar slapen."],
  ["Man of vrouw?","Allebei!|Handig","De meeste landslakken zijn man en vrouw tegelijk. Handig op een date."]]},
 {id:"sneeuwpoppen", naam:"Sneeuwpoppen", thema:"ijs", indeling:["twee","pijlen","tabel:Natte sneeuw=plakt;Droge sneeuw=plakt niet","grafiek:Jij=2;Sneeuwvrouw=37:meter hoog","collage","vol"], slides:[
  ["Sneeuwpoppen","","Mijn presentatie gaat over sneeuwpoppen. Ze hebben het nooit koud."],
  ["Het gezicht","Neus: wortel|Ogen: steentjes","Zijn neus is een wortel. Zijn ogen zijn van kool of steen."],
  ["Goede sneeuw","Natte sneeuw|0 graden","Je hebt natte sneeuw nodig, van ongeveer nul graden. Droge sneeuw plakt niet."],
  ["Het record","37 meter|Een sneeuwVROUW","De grootste ooit was een sneeuwvrouw in Amerika, in 2008. Ze was 37 meter hoog."],
  ["Geschiedenis","Al sinds 1380|Middeleeuwen","De oudste tekening van een sneeuwpop is van rond 1380. Uit de middeleeuwen!"]]},
 {id:"sokken", naam:"Sokken", thema:"blokjes", indeling:["links","groot","wolk","ster","zij","balon"], slides:[
  ["Sokken","","Mijn presentatie gaat over sokken. Ze komen met z'n tweeën en gaan alleen."],
  ["De oudste sok","Uit Egypte|Met aparte teen","De oudste gebreide sokken komen uit Egypte. Ze zijn meer dan 1500 jaar oud en hadden een aparte grote teen."],
  ["In bed","Warme voeten|Sneller slapen","Met warme sokken in bed val je vaak sneller in slaap."],
  ["Zweet","250.000 kliertjes|Ieeeuw","Je voeten hebben samen ongeveer 250.000 zweetkliertjes. Dank je wel, sokken."],
  ["Gaten","Bij je grote teen|Dichtnaaien = stoppen","Een gat komt meestal bij je grote teen. Vroeger naaide je dat dicht. Dat heet stoppen."]]},
 {id:"wc", naam:"De wc", thema:"wit", indeling:["midden","wordart","pijlen","groot","tabel:Wc-bril=vies;Telefoon=viezer","einde"], slides:[
  ["De wc","","Mijn presentatie gaat over de wc. Iedereen kent hem, niemand praat erover."],
  ["Feestdag","19 november|Wereldtoiletdag","Op 19 november is het Wereldtoiletdag. Echt waar, van de Verenigde Naties."],
  ["Japan","Wc met knopjes|Wast je billen","In Japan heeft de wc knopjes. Hij wast je billen en maakt geluid zodat niemand je hoort."],
  ["Kunst","Een plasbak|In een museum","In 1917 noemde Marcel Duchamp een urinoir kunst. Nu is het wereldberoemd."],
  ["Vies","Je telefoon|is vaak viezer","Op je telefoon zitten vaak meer bacteriën dan op een wc-bril. Eet smakelijk."]]},
 {id:"tractors", naam:"Tractors", thema:"groen", indeling:["vol","stappen","ster","pijlen","drie","man"], slides:[
  ["Tractors","","Mijn presentatie gaat over tractors. Ze gaan langzaam en jij rijdt erachter."],
  ["Lamborghini","Eerst tractors|Toen pas auto's","Lamborghini maakte eerst tractors. Pas later kwamen de snelle auto's."],
  ["Rijbewijs","Vanaf 16 jaar|T-rijbewijs","In Nederland mag je met een T-rijbewijs al vanaf 16 jaar op een tractor de weg op."],
  ["Wielen","Achter heel groot|Tegen de modder","De achterwielen zijn zo groot zodat hij niet wegzakt in de modder."],
  ["Nu","Rijdt zelf|Met gps","Moderne tractors sturen zichzelf met gps. Tot op een paar centimeter precies."]]},
 {id:"vulkanen", naam:"Vulkanen", thema:"zwart", indeling:["hoeken","grafiek:Jouw oven=250;Lava=1200:graden","vol","collage","wolk","vol"], slides:[
  ["Vulkanen","","Mijn presentatie gaat over vulkanen. Een vulkaan is een berg met buikpijn."],
  ["Lava","1200 graden|Heet!!!","Lava kan 1200 graden zijn. Dat is vijf keer zo heet als je oven."],
  ["Mount Fuji","In Japan|Slaapt sinds 1707","De berg Fuji in Japan is ook een vulkaan. Hij slaapt sinds 1707."],
  ["IJsland","2010: aswolk|Geen vliegtuigen","In 2010 kwam er as uit een vulkaan op IJsland. Een groot deel van Europa kon dagen niet vliegen."],
  ["Nederland","Onder de Waddenzee|Dood. Gelukkig","Onder de Waddenzee ligt ook een vulkaan: de Zuidwal. Hij is al heel lang dood. Gelukkig."]]},
 {id:"fietsen", naam:"Fietsen", thema:"krijtbord", indeling:["twee","grafiek:Mensen=18;Fietsen=23:miljoen","drie","zij","rek","balon"], slides:[
  ["De fiets","","Mijn presentatie gaat over de fiets. Hij is van jou, tot hij gestolen wordt."],
  ["Hoeveel?","Ruim 20 miljoen|Meer dan mensen!","In Nederland zijn er meer fietsen dan mensen. Ruim 20 miljoen!"],
  ["In de gracht","10 tot 15 duizend|Elk jaar","In Amsterdam vissen ze elk jaar 10 tot 15 duizend fietsen uit het water."],
  ["De ligfiets","Minder wind|Sneller","Op een ligfiets ga je sneller, want je vangt minder wind. Je ziet er wel zo uit."],
  ["De eerste fiets","Uit 1817|Zonder trappers","De eerste fiets kwam uit 1817 en had geen trappers. Je moest gewoon lopen."]]}
];

const PERSONAGES = [
 {id:"trump", naam:"Donald Trump", doe:["Handen als een accordeon","Alles is het beste ooit","Zeg alles twee keer"], zin:"Het is geweldig. Echt geweldig. Iedereen zegt het."},
 {id:"ramsay", naam:"Gordon Ramsay", doe:["Word steeds bozer","Wijs naar het publiek","Vind alles RAUW"], zin:"Wat IS dit?! Dit is RAUW!"},
 {id:"rutte", naam:"Mark Rutte", doe:["Blijf altijd lachen","Hap uit een appel","Weet niks meer van vroeger"], zin:"Daar heb ik geen actieve herinnering aan."},
 {id:"maxima", naam:"Koningin Máxima", doe:["Zwaai heel rustig","Lach met al je tanden","Rrrol met de R"], zin:"Wat ontzettend leuk en gezellig allemaal!"},
 {id:"freek", naam:"Freek Vonk", doe:["Fluister, en roep dan WAUW","Kom veel te dichtbij","Laat je bijna bijten"], zin:"Wauw. WAUW! Kijk dan hoe vet!"},
 {id:"arnold", naam:"Arnold Schwarzenegger", doe:["Diepe stem, Oostenrijks accent","Laat je spierballen zien","Praat als een robot"], zin:"I'll be back... bij de volgende slide."},
 {id:"vangaal", naam:"Louis van Gaal", doe:["Kin omhoog","Leg uit dat jij gelijk hebt","Word boos op een vraag"], zin:"Ben ik nou zo slim, of ben jij zo dom?"},
 {id:"obama", naam:"Barack Obama", doe:["Neem lange... pauzes","Wijs met je duim en vuist","Begin met: kijk"], zin:"Kijk... uh... yes, we can."},
 {id:"alexander", naam:"Willem-Alexander", doe:["Praat als een kersttoespraak","Handen netjes gevouwen","Heel serieus kijken"], zin:"Landgenoten, het was een bijzonder jaar."},
 {id:"jackson", naam:"Michael Jackson", doe:["Moonwalk naar elke slide","Hoge zachte stem","Hand aan je hoed"], zin:"Hee hee! Shamone!"},
 {id:"elvis", naam:"Elvis", doe:["Wiebel met je heupen","Trek je lip omhoog","Diepe zwoele stem"], zin:"Thank you. Thank you very much."},
 {id:"verstappen", naam:"Max Verstappen", doe:["Nuchter en kort","Praat door de boordradio","Klaag over je banden"], zin:"Ja, simply lovely."},
 {id:"britney", naam:"Britney Spears", doe:["Zing met een krakende stem","Dansje bij elke slide","Zwaai met je haar"], zin:"Oh baby, baby!"},
 {id:"einstein", naam:"Albert Einstein", doe:["Verstrooide professor","Duits accent","Steek je tong uit"], zin:"Ach ja, alles is relatief."},
 {id:"snoop", naam:"Snoop Dogg", doe:["Heel relaxed en sloom","Plak -izzle achter woorden","Knik op de beat"], zin:"Fo shizzle, wat een presentizzle."},
 {id:"queen", naam:"Queen Elizabeth", doe:["Zwaai zonder je arm","Heel deftig praten","Zeg one in plaats van I"], zin:"One is not amused."},
 {id:"borat", naam:"Borat", doe:["Twee duimen omhoog","Oost-Europees accent","Zeg pas later: NOT!"], zin:"Very nice! Great success!"},
 {id:"hazes", naam:"André Hazes", doe:["Zing met een snik","Biertje in je hand","Plat Amsterdams"], zin:"Een beetje verliefd... op deze slide."},
 {id:"paris", naam:"Paris Hilton", doe:["Alles is saai of hot","Hand op je heup","Kijk naar je nagels"], zin:"That's hot."},
 {id:"bean", naam:"Mr. Bean", doe:["Praat bijna niet","Gekke gezichten","Laat iets misgaan"], zin:"Mmmh... Bean."},
 {id:"dracula", naam:"Dracula", doe:["Cape voor je gezicht","Kijk naar nekken","Lach heel eng"], zin:"Goeden avond... ik heb dorst."},
 {id:"sparrow", naam:"Jack Sparrow", doe:["Loop alsof je dronken bent","Fladder met je handen","Je bent KAPITEIN"], zin:"Kapitein. Kapitein Jack Sparrow. Savvy?"},
 {id:"vader", naam:"Darth Vader", doe:["Adem heel zwaar","Lage stem","Knijp van ver iemands keel dicht"], zin:"Ik... ben je vader."},
 {id:"mario", naam:"Super Mario", doe:["Spring bij elke slide","Hoog Italiaans stemmetje","Pak onzichtbare muntjes"], zin:"It's-a me, Mario! Wahoo!"},
 {id:"yoda", naam:"Yoda", doe:["Zet de woorden in de verkeerde volgorde","Loop krom met een stokje","Doe je ogen dicht en gebruik de Force"], zin:"Klaar voor de volgende slide, jij bent niet."},
 {id:"kennedy", naam:"John F. Kennedy", doe:["Praat als een president","Tik met je vinger in de lucht","Beloof een reis naar de maan"], zin:"Vraag niet wat deze slide voor jou kan doen!"},
 {id:"sjors", naam:"Rapper Sjors", doe:["Rap elke slide","Begin met: yo yo yo","Armen over elkaar en stoer kijken"], zin:"Yo yo! Rapper Sjors in de house!"},
 {id:"wilders", naam:"Geert Wilders", doe:["Limburgs accent","Word boos op de vorige spreker","Streel je blonde haar"], zin:"Doe eens normaal, man!"}
];

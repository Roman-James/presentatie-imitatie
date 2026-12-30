/* Alles wat je kunt aanpassen staat hier.
   Een presentatie: naam, emoji's, achtergrond en 5 slides van [weinig woorden, wat je vertelt].
   Plaatjes: img/slides/<id>-1.jpg t/m -5.jpg en img/wie/<id>.png */

const PRESENTATIES = [
 {id:"hamsters", naam:"Hamsters", emo:"🐹🌻", bg:"hartjes", slides:[
  ["Hamsters!!","Hoi! Dit is een hamster. Een hamster is klein, rond en altijd druk."],
  ["zakken = wangen","In zijn wangen kan hij heel veel eten bewaren. Die wangzakken lopen door tot aan zijn schouders."],
  ["rennen!!!","In één nacht rent een hamster kilometers in zijn rad. En hij komt nergens aan."],
  ["nacht = feest","Overdag slaapt hij. 's Nachts wordt hij wakker en maakt hij herrie."],
  ["liever alleen","Een goudhamster woont het liefst alleen. Twee in één kooi wordt vechten."]]},
 {id:"bananen", naam:"Bananen", emo:"🍌🐒", bg:"geel", slides:[
  ["Bananen","Dit is een banaan. Hij heeft zijn eigen verpakking. Slim!"],
  ["geen boom","Een bananenboom is geen boom. Het is een reuzenplant zonder hout."],
  ["een BES","Een banaan is officieel een bes. Een aardbei is dat juist niet!"],
  ["radioactief ☢","Er zit kalium in, dus een banaan is een heel klein beetje radioactief. Je mag hem gewoon eten."],
  ["bruin = zoet","Hoe bruiner de banaan, hoe zoeter. Het zetmeel verandert in suiker."]]},
 {id:"cactussen", naam:"Cactussen", emo:"🌵☀️", bg:"woestijn", slides:[
  ["Cactus (au)","Dit is een cactus. Niet knuffelen."],
  ["stekel = blad","Die stekels zijn eigenlijk bladeren. Zo verliest hij bijna geen water."],
  ["water erin","Een cactus is een soort fles. Hij bewaart water in zijn dikke buik."],
  ["1 nacht mooi","Sommige cactussen bloeien maar één nacht. Daarna is de bloem alweer op."],
  ["zooo groot","De saguaro wordt wel 12 meter hoog en kan 150 jaar oud worden."]]},
 {id:"koeien", naam:"Koeien", emo:"🐮🥛", bg:"gras", slides:[
  ["Koeien (boe)","Dit is een koe. Zij zegt boe en geeft melk."],
  ["4x maag","De maag van een koe heeft vier delen. Eten gaat naar beneden, weer omhoog en weer naar beneden."],
  ["dorst!","Een melkkoe drinkt op een warme dag wel 100 liter water. Dat is bijna een badkuip."],
  ["BFF","Koeien hebben een beste vriendin. Zonder haar krijgen ze stress."],
  ["elke vlek uniek","Geen koe heeft dezelfde vlekken. Het is net een vingerafdruk."]]},
 {id:"kaas", naam:"Kaas", emo:"🧀🐭", bg:"geel", slides:[
  ["Kaas","Dit is kaas. Nederland is er heel erg goed in."],
  ["10 liter = 1 kilo","Voor één kilo harde kaas heb je ongeveer tien liter melk nodig."],
  ["schimmel (expres)","In blauwe kaas zit schimmel. Dat hoort zo en je mag het eten."],
  ["heel oud","Mensen maken al meer dan 7000 jaar kaas. Kaas is ouder dan de piramides."],
  ["piep piep","Verse kaas kan piepen tegen je tanden. Halloumi doet dat ook."]]},
 {id:"dinos", naam:"Dino's", emo:"🦖🌋", bg:"vuur", slides:[
  ["RAAAWR","Dit is een dinosaurus. Hij is niet meer onder ons."],
  ["kleine armpjes","De T. rex was 12 meter lang, maar zijn armpjes waren maar 1 meter."],
  ["klein brein","De stegosaurus was zo groot als een bus. Zijn hersenen waren zo klein als een limoen."],
  ["kip met tanden","De echte velociraptor was zo groot als een kalkoen. En hij had veren!"],
  ["BOEM","66 miljoen jaar geleden kwam er een grote steen uit de ruimte. Alleen de vogels bleven over."]]},
 {id:"eieren", naam:"Eieren", emo:"🥚🐔", bg:"roze", slides:[
  ["Het ei","Dit is een ei. Het komt uit een kip. Of was het andersom?"],
  ["XXL ei","In één struisvogelei passen ongeveer 24 kippeneieren."],
  ["drijft? weg!","Leg een ei in water. Zinkt het, dan is het vers. Drijft het, dan is het oud."],
  ["alle kleuren","De kleur hangt af van het soort kip. Er zijn zelfs kippen met blauwe eieren."],
  ["300 per jaar","Een legkip legt ongeveer 300 eieren per jaar. Zij heeft bijna nooit vrij."]]},
 {id:"flamingos", naam:"Flamingo's", emo:"🦩💖", bg:"roze", slides:[
  ["Flamingo ♥","Dit is een flamingo. Hij is roze en dat weet hij."],
  ["1 been","Hij slaapt op één poot. Dat kost hem bijna geen kracht."],
  ["roze van eten","Zijn kleur komt uit algen en garnaaltjes. Een baby-flamingo is gewoon grijs."],
  ["ondersteboven","Hij eet met zijn kop ondersteboven. Zijn snavel is een zeef."],
  ["wroemmm","Een flamingo kan vliegen, wel 60 kilometer per uur. Meestal 's nachts."]]},
 {id:"patat", naam:"Patat", emo:"🍟🥔", bg:"vuur", slides:[
  ["Patat (of friet)","Dit is patat. In het zuiden zeg je friet. Nu geen ruzie maken."],
  ["2x bakken","Goede patat gaat twee keer in het vet. Eerst gaar, daarna krokant."],
  ["uit Peru","De aardappel komt uit Zuid-Amerika, uit het Andesgebergte. Niet uit Nederland!"],
  ["Canada??","In Canada eten ze patat met kaas en jus. Dat heet poutine."],
  ["wie was eerst?","België en Frankrijk zeggen allebei dat zij patat hebben bedacht. Ze zijn er nog niet uit."]]},
 {id:"kabouters", naam:"Tuinkabouters", emo:"🍄🎅", bg:"gras", slides:[
  ["Kabouter!","Dit is een tuinkabouter. Hij werkt in de tuin, maar doet niks."],
  ["uit Duitsland","In de 19e eeuw werden ze in Duitsland beroemd. Daar maakten ze ze van klei."],
  ["Lampy","De oudste tuinkabouter van Engeland heet Lampy. Hij kwam rond 1847 en staat nu in een museum."],
  ["VERBODEN","Op de chique bloemenshow van Chelsea mogen kabouters niet komen. In 2013 mocht het één keertje wel."],
  ["ontvoerd","Mensen stelen soms een kabouter en sturen dan vakantiefoto's van hem naar de baas."]]},
 {id:"goudvissen", naam:"Goudvissen", emo:"🐠🫧", bg:"water", slides:[
  ["Blub","Dit is een goudvis. Hij is niet van goud. Sorry."],
  ["goed geheugen","Drie seconden geheugen? Niet waar! Een goudvis onthoudt dingen maandenlang."],
  ["nooit knipperen","Een goudvis heeft geen oogleden. Hij slaapt met zijn ogen open."],
  ["geen kom!","Een kom is veel te klein. In een vijver kan hij wel 30 centimeter worden."],
  ["licht = kleur","Zonder licht wordt een goudvis bleek. Hij moet dus echt zonnen."]]},
 {id:"maan", naam:"De maan", emo:"🌙🚀", bg:"ruimte", slides:[
  ["De maan","Dit is de maan. Die ken je van buiten."],
  ["1 kant","We zien altijd dezelfde kant van de maan. De achterkant zie je nooit vanaf hier."],
  ["12 mensen","Tussen 1969 en 1972 liepen er 12 mensen op de maan. Hun voetstappen staan er nog, want er is geen wind."],
  ["rode maan","Soms staat de aarde precies voor de zon. Dan wordt de maan rood."],
  ["doei maan","De maan gaat elk jaar bijna 4 centimeter verder weg. Zwaai maar."]]},
 {id:"octopussen", naam:"Octopussen", emo:"🐙🫧", bg:"water", slides:[
  ["Octopus","Dit is een octopus. Hij kan acht mensen tegelijk een hand geven."],
  ["3 hartjes ♥♥♥","Een octopus heeft drie harten. Als hij zwemt, stopt er eentje."],
  ["blauw bloed","Zijn bloed is blauw. Dat komt door koper."],
  ["armen denken","De meeste hersencellen zitten in zijn armen. Elke arm denkt een beetje zelf."],
  ["geen botten","Hij heeft geen botten. Hij past door een gaatje zo groot als zijn snavel."]]},
 {id:"pinguins", naam:"Pinguïns", emo:"🐧❄️", bg:"ijs", slides:[
  ["Pinguïn","Dit is een pinguïn. Hij is altijd netjes gekleed."],
  ["snel!!","Vliegen kan hij niet, maar de ezelspinguïn zwemt wel 35 kilometer per uur."],
  ["papa past op","Bij de keizerspinguïn staat papa twee maanden met het ei op zijn voeten. Zonder eten."],
  ["steentje ♥","Sommige pinguïns geven hun liefje een steentje. Voor het nest."],
  ["ook in Afrika","Er wonen ook pinguïns in Zuid-Afrika. Gewoon op het strand."]]},
 {id:"duiven", naam:"Duiven", emo:"🐦🍞", bg:"wolken", slides:[
  ["Roekoe","Dit is een duif. Hij woont op het station."],
  ["altijd thuis","Een postduif vindt van honderden kilometers ver de weg naar huis. Zonder telefoon."],
  ["duivenmelk","Papa en mama maken allebei melk in hun keel voor de baby. Dat heet echt duivenmelk."],
  ["ik ken jou","Duiven kunnen mensen herkennen aan hun gezicht. Wees dus aardig."],
  ["held","In de oorlog brachten duiven berichten rond. Sommige kregen een medaille."]]},
 {id:"pizza", naam:"Pizza", emo:"🍕🇮🇹", bg:"ruit", slides:[
  ["Pizzaaa","Dit is pizza. Een rond brood met geluk erop."],
  ["uit Napels","De pizza zoals wij die kennen komt uit Napels, in Italië."],
  ["90 seconden","Een echte Napolitaanse pizza is in 60 tot 90 seconden klaar. De oven is dan ruim 430 graden."],
  ["ananas??","Pizza Hawaï komt uit Canada. Een Griek bedacht hem in 1962."],
  ["naar de ruimte","In 2001 werd er een pizza bezorgd bij het ruimtestation. Dat was een lange rit."]]},
 {id:"haaien", naam:"Haaien", emo:"🦈🩸", bg:"water", slides:[
  ["HAAI","Dit is een haai. Hij zegt ook hai."],
  ["tanden tanden","Een haai krijgt steeds nieuwe tanden. Soms wel 30.000 in zijn leven."],
  ["ouder dan bomen","Haaien zwommen er al meer dan 400 miljoen jaar geleden. Toen waren er nog geen bomen."],
  ["geen botten","Een haai heeft geen botten. Zijn skelet is van kraakbeen, net als jouw oren."],
  ["lief + groot","De grootste haai is de walvishaai. Die eet vooral heel kleine beestjes en geen mensen."]]},
 {id:"slakken", naam:"Slakken", emo:"🐌💨", bg:"gras", slides:[
  ["De slak","Dit is een slak. Hij is onderweg."],
  ["1000en tandjes","Een slak heeft duizenden mini-tandjes. Ze zitten op zijn tong."],
  ["slijmspoor","Hij glijdt op zijn eigen slijm. Hij kan zelfs over iets scherps zonder pijn."],
  ["3 jaar slapen","Als het te droog is, kunnen sommige slakken wel drie jaar slapen."],
  ["man én vrouw","De meeste landslakken zijn man en vrouw tegelijk. Handig op een date."]]},
 {id:"sneeuwpoppen", naam:"Sneeuwpoppen", emo:"⛄🥕", bg:"ijs", slides:[
  ["Sneeuwpop","Dit is een sneeuwpop. Hij heeft het nooit koud."],
  ["neus = wortel","Zijn neus is een wortel. Zijn ogen zijn van kool of steen."],
  ["plaksneeuw","Je hebt natte sneeuw nodig, van ongeveer nul graden. Droge sneeuw plakt niet."],
  ["37 meter!!!","De grootste ooit was een sneeuwvrouw in Amerika, in 2008. Ze was 37 meter hoog."],
  ["heel oud","De oudste tekening van een sneeuwpop is van rond 1380. Uit de middeleeuwen!"]]},
 {id:"sokken", naam:"Sokken", emo:"🧦👣", bg:"ruit", slides:[
  ["Sokken","Dit zijn sokken. Ze komen met z'n tweeën en gaan alleen."],
  ["Egypte","De oudste gebreide sokken komen uit Egypte. Ze zijn meer dan 1500 jaar oud en hadden een aparte grote teen."],
  ["slaap lekker","Met warme sokken in bed val je vaak sneller in slaap."],
  ["zweet!!","Je voeten hebben samen ongeveer 250.000 zweetkliertjes. Dank je wel, sokken."],
  ["gat","Een gat komt meestal bij je grote teen. Vroeger naaide je dat dicht. Dat heet stoppen."]]},
 {id:"wc", naam:"De wc", emo:"🚽🧻", bg:"tegels", slides:[
  ["De wc","Dit is de wc. Iedereen kent hem, niemand praat erover."],
  ["19 november","Op 19 november is het Wereldtoiletdag. Echt waar, van de Verenigde Naties."],
  ["Japan","In Japan heeft de wc knopjes. Hij wast je billen en maakt geluid zodat niemand je hoort."],
  ["KUNST","In 1917 noemde Marcel Duchamp een urinoir kunst. Nu is het wereldberoemd."],
  ["telefoon = vies","Op je telefoon zitten vaak meer bacteriën dan op een wc-bril. Eet smakelijk."]]},
 {id:"tractors", naam:"Tractors", emo:"🚜🌾", bg:"woestijn", slides:[
  ["Tractor","Dit is een tractor. Hij gaat langzaam en jij rijdt erachter."],
  ["Lamborghini","Lamborghini maakte eerst tractors. Pas later kwamen de snelle auto's."],
  ["16 jaar","In Nederland mag je met een T-rijbewijs al vanaf 16 jaar op een tractor de weg op."],
  ["grote wielen","De achterwielen zijn zo groot zodat hij niet wegzakt in de modder."],
  ["rijdt zelf","Moderne tractors sturen zichzelf met gps. Tot op een paar centimeter precies."]]},
 {id:"vulkanen", naam:"Vulkanen", emo:"🌋🔥", bg:"vuur", slides:[
  ["VULKAAN","Dit is een vulkaan. Een berg met buikpijn."],
  ["1200 graden","Lava kan 1200 graden zijn. Dat is vijf keer zo heet als je oven."],
  ["mooi maar boos","De berg Fuji in Japan is ook een vulkaan. Hij slaapt sinds 1707."],
  ["geen vliegtuig","In 2010 kwam er as uit een vulkaan op IJsland. Bijna heel Europa kon niet vliegen."],
  ["ook bij ons!","Onder de Waddenzee ligt ook een vulkaan: de Zuidwal. Hij is al heel lang dood. Gelukkig."]]},
 {id:"fietsen", naam:"Fietsen", emo:"🚲🔔", bg:"wolken", slides:[
  ["De fiets","Dit is een fiets. Hij is van jou, tot hij gestolen wordt."],
  ["meer dan mensen","In Nederland zijn er meer fietsen dan mensen. Ruim 20 miljoen!"],
  ["plons","In Amsterdam vissen ze elk jaar 10 tot 15 duizend fietsen uit het water."],
  ["liggen kan ook","Op een ligfiets ga je sneller, want je vangt minder wind. Je ziet er wel zo uit."],
  ["zonder trappers","De eerste fiets kwam uit 1817 en had geen trappers. Je moest gewoon lopen."]]}
];

const PERSONAGES = [
 {id:"trump", naam:"Donald Trump", doe:["Handen als een accordeon","Alles is het beste ooit","Zeg alles twee keer"], zin:"Het is geweldig. Echt geweldig. Iedereen zegt het."},
 {id:"ramsay", naam:"Gordon Ramsay", doe:["Word steeds bozer","Wijs naar het publiek","Vind alles RAUW"], zin:"Wat IS dit?! Dit is RAUW!"},
 {id:"rutte", naam:"Mark Rutte", doe:["Blijf altijd lachen","Hap uit een appel","Weet niks meer van vroeger"], zin:"Daar heb ik geen actieve herinnering aan."},
 {id:"maxima", naam:"Koningin Máxima", doe:["Zwaai heel rustig","Lach met al je tanden","Rrrol met de R"], zin:"Wat ontzettend leuk en gezellig allemaal!"},
 {id:"freek", naam:"Freek Vonk", doe:["Fluister, en roep dan WAUW","Kom veel te dichtbij","Laat je bijna bijten"], zin:"Wauw. WAUW! Kijk dan hoe vet!"},
 {id:"arnold", naam:"Arnold Schwarzenegger", doe:["Diepe stem, Oostenrijks accent","Laat je spierballen zien","Praat als een robot"], zin:"I'll be back... naar de volgende slide."},
 {id:"vangaal", naam:"Louis van Gaal", doe:["Kin omhoog","Leg uit dat jij gelijk hebt","Word boos op een vraag"], zin:"Ben ik nou zo slim, of ben jij zo dom?"},
 {id:"yoda", naam:"Yoda", doe:["Zet je zin achterstevoren","Leun op een stok","Oude krakende stem"], zin:"Heel bijzonder, dit is. Hmmm."},
 {id:"shrek", naam:"Shrek", doe:["Stuur iedereen weg","Schots accent, harde stem","Laat boeren mag"], zin:"Wat doen jullie in mijn MOERAS?!"},
 {id:"gollum", naam:"Gollum", doe:["Kruip in elkaar","Sis bij elke ssss","Maak ruzie met jezelf"], zin:"Mijn lieveling... mijn lllieveling!"},
 {id:"sint", naam:"Sinterklaas", doe:["Langzaam en plechtig","Vergeet steeds namen","Vraag wie er stout was"], zin:"Zo zo, en wie hebben wij hier?"},
 {id:"piraat", naam:"Een piraat", doe:["Eén oog dicht","Loop met een houten poot","Zeg vaak ARRR"], zin:"ARRR! Alle hens aan dek!"},
 {id:"dracula", naam:"Dracula", doe:["Cape voor je gezicht","Kijk naar nekken","Lach heel eng: mwah ah ah"], zin:"Goeden avond... ik heb dorst."},
 {id:"robot", naam:"Een robot", doe:["Alles op één toon","Hoekige armen","Loop af en toe vast"], zin:"BIEP. FOUT 404. BIEP."},
 {id:"kleuter", naam:"Een kleuter (4)", doe:["Vraag steeds waarom","Wiebel, je moet plassen","Vertel over je mama"], zin:"En toen... en toen... en toen..."},
 {id:"oma", naam:"Oma", doe:["Loop krom","Dwaal af over vroeger","Geef iedereen een koekje"], zin:"Vroeger was alles beter, lieverd."},
 {id:"oom", naam:"Dronken oom", doe:["Leun op alles","Hou te veel van iedereen","Vergeet waar het over ging"], zin:"Weet je... jij bent echt een goeie. Echt."},
 {id:"commentator", naam:"Voetbalcommentator", doe:["Praat steeds sneller","Schreeuw bij elke slide","Noem iedereen bij de achternaam"], zin:"Hij gaat... hij gaat... JAAAAA!"},
 {id:"influencer", naam:"Influencer", doe:["Praat tegen je telefoon","Geef een kortingscode","Alles is echt SUPER"], zin:"Hey lieverds! Jullie vroegen hier zó vaak om."},
 {id:"opera", naam:"Operazanger", doe:["Zing ALLES","Hand op je hart","Lange noot aan het eind"], zin:"O sole miooooooo!"},
 {id:"asmr", naam:"ASMR-fluisteraar", doe:["Fluister alles","Tik met je nagels","Heel dicht bij de microfoon"], zin:"Tik... tik... tik... ontspan maar."},
 {id:"tomtom", naam:"TomTom-stem", doe:["Vlak en beleefd","Geef de route naar elke slide","Raak de weg kwijt"], zin:"Na 200 meter: probeer om te keren."},
 {id:"puber", naam:"Breezer-puber (2007)", doe:["Kauw op kauwgom","Rol met je ogen","Zeg vaak OMG en ofzo"], zin:"Ja doeiii, krabbel me ofzo xxx"},
 {id:"heks", naam:"Een heks", doe:["Kakel hard","Roer in een ketel","Betover iemand vooraan"], zin:"Hihihiii! Hocus pocus, jij bent een kikker!"}
];

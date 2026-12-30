/* Alles wat je kunt aanpassen staat hier.
   Een presentatie heeft 9 slides: titel, inleiding, 4 slides met weetjes, iets om te doen, samenvatting en vragen.
   slides: 5 stuks (de eerste is de titel): [titel, "puntje|puntje", wat je vertelt (staat op het papiertje)]
   inleiding: [soort, titel, vraag of zin, wat je vertelt]
     soort: kaartje, stelling, foto, getal, inhoud, waarom, paspoort, vraag
     Waarom je het onderwerp koos staat er expres niet bij: dat bedenkt de speler zelf.
   slot: [soort, titel, "punt|punt|punt", wat je vertelt]
     soort: lijst, fotos, diploma, top3 (nummer 3 eerst), tegel (1 zin), rapport ("vak=cijfer"),
       invul ("zin met _antwoord_"), vragen ("vraag=antwoord")
   extra (mag je weglaten):
     film: yt = het stukje achter v= in de link van YouTube, hard = volume 0 t/m 100
     quiz: opties met | ertussen, goed = welke klopt (0 is de eerste), geluid = een bestand uit geluid/
     stem: twee opties, de presentator telt de handen
     doe: een opdracht met een klok van sec seconden
     geheugen: 6 plaatjes onthouden
     na = na welke slide met weetjes hij komt (1 t/m 4, anders na de laatste)
   "Zijn er nog vragen?" komt er vanzelf bij.
   indeling = hoe de titel, de 4 slides met weetjes en de laatste slide eruitzien:
     titelslide: midden, vol, twee, hoeken, links
     weetjes: zij, groot, vol, rek, drie, collage, pijlen, ster, wolk, stappen, wordart,
       "tabel:links=rechts;links=rechts" of "grafiek:naam=getal;naam=getal:eenheid"
     laatste slide: man, vol, balon, einde
   film (mag bij onderwerpen en karakters): ["stukje na v= in de link van YouTube", vanaf seconde, tot seconde, volume 0 t/m 100]
   mv: "m" of "v" (of "mv") bij de karakters, voor het filter
   Foto's: img/slides/<id>-1.jpg t/m -5.jpg, plus -6 en -7 als extra, en img/wie/<id>.jpg
   thema: wit, blauw, blokjes, regenboog, zonsondergang, groen, paars, geel, roze, kurk, marmer, ijs, lucht, zwart, krijtbord */

const PRESENTATIES = [
 {id:"hamsters", film:["uugkste3W0k",22,34,52], naam:"Hamsters", thema:"wit", indeling:["midden","pijlen","rek","tabel:Overdag=slapen;'s Nachts=HERRIE","wolk","man"], slides:[
  ["Hamsters","","Hallo allemaal! Een hamster is klein, rond en altijd druk."],
  ["Wangzakken","Heel veel eten erin|Tot aan zijn schouders!","In zijn wangen kan hij heel veel eten bewaren. Die wangzakken lopen door tot aan zijn schouders."],
  ["Rennen","Kilometers per nacht|Hij komt nergens aan","In één nacht rent een hamster kilometers in zijn rad. En hij komt nergens aan."],
  ["Slapen","Overdag: slapen|'s Nachts: herrie","Overdag slaapt hij. 's Nachts wordt hij wakker en maakt hij herrie."],
  ["Vrienden","Goudhamster = liever alleen|Anders ruzie","Een goudhamster woont het liefst alleen. Twee in één kooi wordt vechten."]],
  inleiding:["kaartje","Hoi!","Heeft iemand hier een hamster?","Vertel wie je bent en waarom je dit koos. Heeft iemand hier een hamster?"],
  extra:{soort:"film", yt:"uhrdq1N9sgQ", hard:46, titel:"Hamster op een piano", tekst:"Dit is een hamster op een piano. Hij eet popcorn. Kijk maar."},
  slot:["rapport","Rapport van de hamster","Rennen=10|'s Nachts slapen=1|Samen wonen=2","Zijn rapport: rennen is een 10. 's Nachts slapen is een 1. En samen wonen een 2, want dan wordt het vechten."]},
 {id:"bananen", naam:"Bananen", thema:"regenboog", indeling:["vol","zij","tabel:Banaan=wel een bes;Aardbei=geen bes","ster","wordart","vol"], slides:[
  ["Bananen","","Hallo allemaal! Een banaan heeft zijn eigen verpakking. Slim!"],
  ["Waar groeien ze?","Niet aan een boom|Aan een reuzenplant","Een bananenboom is geen boom. Het is een reuzenplant zonder hout."],
  ["Wat is het?","Een banaan is een BES|Een aardbei niet!","Een banaan is officieel een bes. Een aardbei is dat juist niet!"],
  ["Gevaarlijk???","Beetje radioactief|Je mag hem wel eten","Er zit kalium in, dus een banaan is een heel klein beetje radioactief. Je mag hem gewoon eten."],
  ["Bruine bananen","Hoe bruiner|Hoe zoeter","Hoe bruiner de banaan, hoe zoeter. Het zetmeel verandert in suiker."]],
  inleiding:["stelling","Waar of niet waar?","Een banaan is een bes.","Zeg hallo en vertel waarom je dit koos. Laat dan iedereen kiezen: is een banaan een bes? Het antwoord komt zo."],
  extra:{soort:"film", yt:"Z3ZAGBL6UBA", hard:53, titel:"De dansende banaan", tekst:"Dit is de beroemdste banaan van internet. Hij danst."},
  slot:["invul","Vul maar aan!","Een banaan is een _bes_|Hij groeit aan een _plant_|Hoe bruiner, hoe _zoeter_","Laat de klas de zinnen afmaken: een banaan is een bes, hij groeit aan een plant en hoe bruiner, hoe zoeter."]},
 {id:"cactussen", film:["QVjwEmzxy_w",0,13,100], naam:"Cactussen", thema:"zonsondergang", indeling:["twee","pijlen","drie","vol","grafiek:Saguaro=12;Deur=2:meter hoog","einde"], slides:[
  ["Cactussen","","Hallo allemaal! Niet knuffelen."],
  ["Stekels","Stekels zijn bladeren|Au","Die stekels zijn eigenlijk bladeren. Zo verliest hij bijna geen water."],
  ["Water","Hij is een soort fles|Dikke buik vol water","Een cactus is een soort fles. Hij bewaart water in zijn dikke buik."],
  ["Bloemen","Soms maar 1 nacht!|Daarna op","Sommige cactussen bloeien maar één nacht. Daarna is de bloem alweer op."],
  ["De grootste","12 meter hoog|150 jaar oud","De saguaro wordt wel 12 meter hoog en kan 150 jaar oud worden."]],
  inleiding:["foto","","Wie is er wel eens geprikt?","Vraag eerst: wie is er wel eens geprikt? Zeg daarna wie je bent en waarom je dit koos."],
  extra:{soort:"quiz", vraag:"Wat is GEEN cactus?", opties:"De saguaro|Aloë vera|De vijgcactus", goed:1, uitleg:"Aloë vera is een vetplant.", tekst:"Quiz! Wat is geen cactus? Het antwoord is aloë vera. Dat is een vetplant."},
  slot:["lijst","Niet vergeten!","Stekels zijn bladeren|Zijn buik zit vol water|Niet knuffelen","Drie dingen om te onthouden: stekels zijn bladeren, zijn buik zit vol water en niet knuffelen."]},
 {id:"koeien", naam:"Koeien", thema:"groen", indeling:["hoeken","pijlen","grafiek:Jij=2;Koe=100:liter per dag","collage","groot","balon"], slides:[
  ["De koe","","Hallo allemaal! Zij zegt boe en geeft melk."],
  ["De maag","4 delen|Eten gaat op en neer","De maag van een koe heeft vier delen. Eten gaat naar beneden, weer omhoog en weer naar beneden."],
  ["Drinken","100 liter op 1 dag|Bijna een badkuip","Een melkkoe drinkt op een warme dag wel 100 liter water. Dat is bijna een badkuip."],
  ["Vriendinnen","Koeien hebben een BFF|Anders stress","Koeien hebben een beste vriendin. Zonder haar krijgen ze stress."],
  ["Vlekken","Elke koe is anders|Net een vingerafdruk","Geen koe heeft dezelfde vlekken. Het is net een vingerafdruk."]],
  inleiding:["getal","100 liter","Wat doet een koe hiermee?","Stel jezelf voor. Laat de klas raden: wat doet een koe met 100 liter? Vertel dan waarom je dit koos."],
  extra:{soort:"film", yt:"FavUpD_IjVY", hard:40, titel:"Cows & cows & cows", tekst:"Ik heb ook een filmpje. Het is een beetje raar. Maar het gaat wel over koeien."},
  slot:["diploma","Koeiendiploma","4 delen in de maag|100 liter op 1 dag|1 beste vriendin","Gefeliciteerd, jullie hebben je koeiendiploma! Jullie weten nu alles over haar maag, haar dorst en haar beste vriendin."]},
 {id:"kaas", naam:"Kaas", thema:"geel", indeling:["links","tabel:Melk=10 liter;Kaas=1 kilo","vol","grafiek:Kaas=7000;Piramides=4500:jaar oud","wolk","einde"], slides:[
  ["Kaas","","Hallo allemaal! Nederland is daar heel erg goed in."],
  ["Hoe maak je het?","10 liter melk|= 1 kilo kaas","Voor één kilo harde kaas heb je ongeveer tien liter melk nodig."],
  ["Blauwe kaas","Dat is schimmel|Expres!!","In blauwe kaas zit schimmel. Dat hoort zo en je mag het eten."],
  ["Geschiedenis","7000 jaar oud|Ouder dan piramides","Mensen maken al meer dan 7000 jaar kaas. Kaas is ouder dan de piramides."],
  ["Geluid","Verse kaas piept|Halloumi ook","Verse kaas kan piepen tegen je tanden. Halloumi doet dat ook."]],
  inleiding:["inhoud","Wat komt er allemaal?","","Zeg wie je bent en vertel wat er allemaal komt. En waarom kaas? Dat mag jij bedenken."],
  extra:{soort:"film", yt:"4Tg1-2RxMkg", hard:68, titel:"Achter de kaas aan", tekst:"In Engeland rollen ze een kaas van een berg. Iedereen rent erachteraan. Kijk maar."},
  slot:["top3","Mijn kaas top 3","Verse kaas piept|Ouder dan de piramides|10 liter melk = 1 kilo","Op nummer 3: verse kaas piept. Op 2: kaas is ouder dan de piramides. En op 1: in één kilo kaas zit tien liter melk."]},
 {id:"dinos", naam:"Dinosaurussen", thema:"zonsondergang", indeling:["vol","grafiek:T. rex=12;Armpjes=1:meter","pijlen","zij","ster","man"], slides:[
  ["Dinosaurussen","","Hallo allemaal! Ze zijn niet meer onder ons."],
  ["De T. rex","12 meter lang|Armpjes: 1 meter","De T. rex was 12 meter lang, maar zijn armpjes waren maar 1 meter."],
  ["De stegosaurus","Zo groot als een bus|Heel klein brein","De stegosaurus was zo groot als een bus. Zijn hersenen waren zo klein als een limoen."],
  ["De velociraptor","Zo groot als een kalkoen|Met veren","De echte velociraptor was zo groot als een kalkoen. En hij had veren!"],
  ["Het einde","Steen uit de ruimte|BOEM","66 miljoen jaar geleden kwam er een grote steen uit de ruimte. Alleen de vogels bleven over."]],
  inleiding:["waarom","Waarom dino's?","Welke dino is de beste?","Zeg wie je bent. Waarom dino's? Bedenk een goede reden. Vraag dan: welke dino is de beste?"],
  extra:{soort:"quiz", vraag:"Wie is de meeste familie van de T. rex?", opties:"De hagedis|De kip|De neushoorn", goed:1, uitleg:"Vogels komen van dino's.", tekst:"Quiz! Wie is het meeste familie van de T. rex? Het is de kip, want vogels komen van dino's."},
  slot:["vragen","Weet je het nog?","Wie had korte armpjes?=De T. rex|Wie had hersenen als een limoen?=De stegosaurus|Wie had veren?=De velociraptor","Vraag het aan de klas en klik dan op het antwoord: de T. rex, de stegosaurus en de velociraptor."]},
 {id:"eieren", naam:"Eieren", thema:"blokjes", indeling:["midden","grafiek:Kip=1;Struisvogel=24:hoeveel kippeneieren","tabel:Zinkt=vers;Drijft=OUD","collage","wordart","balon"], slides:[
  ["Het ei","","Hallo allemaal! Het komt uit een kip. Of was het andersom?"],
  ["Het grootste ei","Van de struisvogel|= 24 kippeneieren","In één struisvogelei passen ongeveer 24 kippeneieren."],
  ["Is het nog goed?","Zinkt: vers|Drijft: oud","Leg een ei in water. Zinkt het, dan is het vers. Drijft het, dan is het oud."],
  ["Kleuren","Ligt aan de kip|Blauw kan ook","De kleur hangt af van het soort kip. Er zijn zelfs kippen met blauwe eieren."],
  ["Hoeveel?","300 per jaar|Bijna nooit vrij","Een legkip legt ongeveer 300 eieren per jaar. Zij heeft bijna nooit vrij."]],
  inleiding:["paspoort","Mijn spreekbeurt","Zacht of hard gekookt?","Lees het formulier voor en vul de reden zelf in. Vraag dan: zacht of hard gekookt?"],
  extra:{soort:"quiz", vraag:"Wat hoor je?", opties:"Een kip|Een eend|Een pauw", goed:0, uitleg:"Tok tok tok.", geluid:"eieren", tekst:"Luister goed. Wat hoor je? Het is een kip."},
  slot:["fotos","Onthoud dit!","Struisvogel = 24 eieren|Drijft hij? Weggooien!|Blauw bestaat ook","Onthoud dit: in een struisvogelei passen 24 eieren, een ei dat drijft gooi je weg en blauwe eieren bestaan."]},
 {id:"flamingos", film:["TK_9z6mXaOk",2,13,45], naam:"Flamingo's", thema:"roze", indeling:["twee","groot","drie","pijlen","vol","vol"], slides:[
  ["Flamingo's","","Hallo allemaal! Hij is roze en dat weet hij."],
  ["Slapen","Op 1 poot|Kost geen kracht","Hij slaapt op één poot. Dat kost hem bijna geen kracht."],
  ["Waarom roze?","Van garnaaltjes|Baby's zijn grijs","Zijn kleur komt uit algen en garnaaltjes. Een baby-flamingo is gewoon grijs."],
  ["Eten","Kop ondersteboven|Snavel = zeef","Hij eet met zijn kop ondersteboven. Zijn snavel is een zeef."],
  ["Vliegen","60 km per uur|Meestal 's nachts","Een flamingo kan vliegen, wel 60 kilometer per uur. Meestal 's nachts."]],
  inleiding:["vraag","Wie kan er op|1 poot staan?","","Begin meteen met de vraag. Wie kan er op 1 poot staan? Zeg dan pas wie je bent en waarom je dit koos."],
  extra:{soort:"doe", titel:"Flamingo-test", vraag:"Iedereen op 1 been!", sec:20, tekst:"Nu jullie! Iedereen gaat op één been staan, twintig seconden lang. Wie valt, is af."},
  slot:["tegel","Wijze les","Wie garnaaltjes eet, wordt vanzelf roze.","Een wijze les: wie garnaaltjes eet, wordt vanzelf roze. En hij slaapt op één poot en eet ondersteboven."]},
 {id:"patat", naam:"Patat", thema:"regenboog", indeling:["hoeken","stappen","zij","ster","tabel:België=wij!;Frankrijk=nee, wij!","einde"], slides:[
  ["Patat","","Hallo allemaal! In het zuiden zeg je friet. Nu geen ruzie maken."],
  ["Bakken","2x in het vet|Gaar, dan krokant","Goede patat gaat twee keer in het vet. Eerst gaar, daarna krokant."],
  ["De aardappel","Uit Zuid-Amerika|Niet uit Nederland!","De aardappel komt uit Zuid-Amerika, uit het Andesgebergte. Niet uit Nederland!"],
  ["Canada","Patat + kaas + jus|Heet poutine","In Canada eten ze patat met kaas en jus. Dat heet poutine."],
  ["Wie was eerst?","België: wij!|Frankrijk: nee, wij!","België en Frankrijk zeggen allebei dat zij patat hebben bedacht. Ze zijn er nog niet uit."]],
  inleiding:["stelling","Waar of niet waar?","De aardappel komt uit Nederland.","Zeg hallo als je karakter. Komt de aardappel uit Nederland? Laat iedereen kiezen. Vertel ook waarom je patat koos."],
  extra:{soort:"stem", vraag:"Wat zeg jij?", opties:"Patat|Friet", tekst:"Nu stemmen we. Wie zegt patat? En wie zegt friet? Tel de vingers."},
  slot:["diploma","Patatdiploma","2x in het vet|Aardappel uit Zuid-Amerika|Canada: kaas en jus","Iedereen is geslaagd! Jullie weten nu: twee keer in het vet, de aardappel komt van ver en in Canada doen ze er kaas en jus op."]},
 {id:"kabouters", film:["qhBVYe5nB54",97,115,50], naam:"Tuinkabouters", thema:"kurk", indeling:["vol","drie","groot","ster","collage","man"], slides:[
  ["Tuinkabouters","","Hallo allemaal! Ze werken in de tuin, maar doen niks."],
  ["Waar vandaan?","Uit Duitsland|Van klei","In de 19e eeuw werden ze in Duitsland beroemd. Daar maakten ze ze van klei."],
  ["Lampy","Al sinds 1847|Staat in een museum","De oudste tuinkabouter van Engeland heet Lampy. Hij kwam rond 1847 en staat nu in een museum."],
  ["Verboden!","Niet op de bloemenshow|In 2013 wel even","Op de chique bloemenshow van Chelsea mogen kabouters niet komen. In 2013 mocht het één keertje wel."],
  ["Ontvoerd","Gestolen uit de tuin|Dan op vakantie","Mensen stelen soms een kabouter en sturen dan vakantiefoto's van hem naar de baas."]],
  inleiding:["inhoud","Dit gaan we doen","","Stel jezelf voor en lees voor wat er komt. Vertel ook waarom jij alles over tuinkabouters wilt weten."],
  extra:{soort:"stem", vraag:"Een kabouter in je tuin?", opties:"Mooi|Lelijk", tekst:"Nu stemmen we. Een kabouter in je tuin, is dat mooi of lelijk?"},
  slot:["invul","Maak de zin af","Ze komen uit _Duitsland_|De oudste heet _Lampy_|Soms gaan ze op _vakantie_","Maak samen de zinnen af: ze komen uit Duitsland, de oudste van Engeland heet Lampy en soms gaan ze op vakantie."]},
 {id:"goudvissen", naam:"Goudvissen", thema:"blauw", indeling:["links","wolk","vol","pijlen","rek","vol"], slides:[
  ["De goudvis","","Hallo allemaal! Hij is niet van goud. Sorry."],
  ["Geheugen","3 seconden? Nee!|Wel maanden","Drie seconden geheugen? Niet waar! Een goudvis onthoudt dingen maandenlang."],
  ["Ogen","Geen oogleden|Slaapt met ogen open","Een goudvis heeft geen oogleden. Hij slaapt met zijn ogen open."],
  ["Waar woont hij?","Niet in een kom|Wordt wel 30 cm","Een kom is veel te klein. In een vijver kan hij wel 30 centimeter worden."],
  ["Kleur","Zonder licht bleek|Dus lekker zonnen","Zonder licht wordt een goudvis bleek. Hij moet dus echt zonnen."]],
  inleiding:["kaartje","Blub, hallo!","Hoe heette jouw vis?","Zeg wie je bent en waarom je een vis koos. Vraag dan: hoe heette jouw vis?"],
  extra:{soort:"geheugen", vraag:"Ben jij slimmer dan een goudvis?", na:1, tekst:"Test! Je ziet zes plaatjes en dan zijn ze weg. Wat stond waar? Klik op een vakje om te kijken."},
  slot:["rapport","Rapport van de goudvis","Geheugen=9|Knipperen=1|In een kom wonen=2","Zijn rapport: geheugen is een 9. Knipperen is een 1, want hij heeft geen oogleden. In een kom wonen is een 2, die is te klein."]},
 {id:"maan", film:["qEM_h5WbFks",17,34,24], naam:"De maan", thema:"blauw", indeling:["midden","vol","wordart","drie","zij","balon"], slides:[
  ["De maan","","Hallo allemaal! Die ken je van buiten."],
  ["De achterkant","Zie je nooit|Altijd dezelfde kant","We zien altijd dezelfde kant van de maan. De achterkant zie je nooit vanaf hier."],
  ["Mensen op de maan","12 mannen|Voetstappen staan er nog","Tussen 1969 en 1972 liepen er 12 mensen op de maan. Hun voetstappen staan er nog, want er is geen wind."],
  ["Rode maan","Aarde ervoor|Best eng","Soms staat de aarde precies voor de zon. Dan wordt de maan rood."],
  ["Hij gaat weg","4 cm per jaar|Doei maan","De maan gaat elk jaar bijna 4 centimeter verder weg. Zwaai maar."]],
  inleiding:["getal","12","Raad het getal!","Stel jezelf voor. Er komt een getal: 12. Wat zou dat zijn? Nog niet verklappen! Vertel ook waarom je de maan koos."],
  extra:{soort:"film", yt:"bVNTNeNMH8Q", hard:77, titel:"Vallen op de maan", tekst:"Lopen op de maan is heel moeilijk. Kijk maar, ze vallen steeds om."},
  slot:["tegel","Maanwijsheid","De maan laat nooit haar achterkant zien.","Een wijsheid van de maan: ze laat nooit haar achterkant zien. En ze gaat elk jaar een stukje verder weg."]},
 {id:"octopussen", naam:"Octopussen", thema:"paars", indeling:["hoeken","pijlen","ster","collage","rek","einde"], slides:[
  ["De octopus","","Hallo allemaal! Hij kan acht mensen tegelijk een hand geven."],
  ["Hartjes","Hij heeft er 3|1 stopt bij zwemmen","Een octopus heeft drie harten. Als hij zwemt, stopt er eentje."],
  ["Bloed","Is blauw|Door koper","Zijn bloed is blauw. Dat komt door koper."],
  ["Hersenen","Zitten in zijn armen|Elke arm denkt zelf","De meeste hersencellen zitten in zijn armen. Elke arm denkt een beetje zelf."],
  ["Botten","0 botten|Past door een gaatje","Hij heeft geen botten. Hij past door een gaatje zo groot als zijn snavel."]],
  inleiding:["paspoort","Aanmeldformulier","Wat zou jij doen met 8 armen?","Lees het formulier voor. De reden moet je zelf bedenken. Vraag dan: wat zou jij doen met 8 armen?"],
  extra:{soort:"film", yt:"x5DyBkYKqnM", hard:55, titel:"De octopus steelt een camera", tekst:"Deze octopus steelt de camera van een duiker. En de camera staat nog aan!"},
  slot:["top3","De gekste 3","Hij heeft 0 botten|Zijn bloed is blauw|Hij heeft 3 harten","De gekste drie. Op 3: nul botten. Op 2: blauw bloed. En op 1: drie harten!"]},
 {id:"pinguins", film:["ZTmA9Q7IruU",31,41,50], naam:"Pinguïns", thema:"ijs", indeling:["twee","grafiek:Jij=3;Pinguïn=35:km per uur","groot","wolk","drie","man"], slides:[
  ["Pinguïns","","Hallo allemaal! Ze zijn altijd netjes gekleed."],
  ["Zwemmen","35 km per uur|Vliegen: nee","Vliegen kan hij niet, maar de ezelspinguïn zwemt wel 35 kilometer per uur."],
  ["Papa","2 maanden met het ei|Zonder eten!","Bij de keizerspinguïn staat papa twee maanden met het ei op zijn voeten. Zonder eten."],
  ["Verliefd","Geeft een steentje|Voor het nest","Sommige pinguïns geven hun liefje een steentje. Voor het nest."],
  ["Waar wonen ze?","Ook in Afrika|Op het strand","Er wonen ook pinguïns in Zuid-Afrika. Gewoon op het strand."]],
  inleiding:["foto","","Wie kan er lopen als een pinguïn?","Wie kan er lopen als een pinguïn? Laat iemand het voordoen. Vertel dan wie je bent en waarom je dit koos."],
  extra:{soort:"film", yt:"Tcx6YyXvvRI", hard:58, titel:"Pinguïns vallen om", tekst:"Pinguïns zijn niet zo goed in lopen. Kijk maar."},
  slot:["rapport","Rapport van de pinguïn","Zwemmen=10|Vliegen=1|Op het ei passen=10","Zijn rapport: zwemmen is een 10. Vliegen is een 1. Op het ei passen is weer een 10. Goed gedaan, papa."]},
 {id:"duiven", film:["NCd-RyQZJrs",7,17,70], naam:"Duiven", thema:"lucht", indeling:["vol","stappen","zij","wolk","collage","vol"], slides:[
  ["Duiven","","Hallo allemaal! Ze wonen op het station."],
  ["De weg vinden","Altijd naar huis|Zonder telefoon","Een postduif vindt van honderden kilometers ver de weg naar huis. Zonder telefoon."],
  ["Duivenmelk","Bestaat echt|Uit de keel","Papa en mama maken allebei melk in hun keel voor de baby. Dat heet echt duivenmelk."],
  ["Slim","Kent jouw gezicht|Wees aardig","Duiven kunnen mensen herkennen aan hun gezicht. Wees dus aardig."],
  ["Helden","Post in de oorlog|Met medaille","In de oorlog brachten duiven berichten rond. Sommige kregen een medaille."]],
  inleiding:["waarom","Waarom duiven?","Wie is er wel eens ondergepoept?","Zeg wie je bent. Waarom in vredesnaam duiven? Bedenk zelf iets. Vraag dan: wie is er wel eens ondergepoept?"],
  extra:{soort:"quiz", vraag:"Hoe hard vliegt een postduif?", opties:"20 km per uur|80 km per uur|300 km per uur", goed:1, uitleg:"Net zo hard als een auto.", tekst:"Quiz! Hoe hard vliegt een postduif? Ongeveer 80 kilometer per uur. Net zo hard als een auto."},
  slot:["vragen","Goed opgelet?","Wat vindt een duif altijd?=De weg naar huis|Wat herkent hij?=Jouw gezicht|Wat kreeg hij in de oorlog?=Een medaille","Eens kijken of ze hebben opgelet. De antwoorden: de weg naar huis, jouw gezicht en een medaille."]},
 {id:"pizza", naam:"Pizza", thema:"zonsondergang", indeling:["links","drie","grafiek:Jouw oven=250;Pizza-oven=430:graden","ster","rek","balon"], slides:[
  ["Pizza","","Hallo allemaal! Een rond brood met geluk erop."],
  ["Waar vandaan?","Uit Napels|In Italië","De pizza zoals wij die kennen komt uit Napels, in Italië."],
  ["De oven","430 graden|Klaar in 90 seconden","Een echte Napolitaanse pizza is in 60 tot 90 seconden klaar. De oven is dan ruim 430 graden."],
  ["Pizza Hawaï","Komt uit Canada|Bedacht door een Griek","Pizza Hawaï komt uit Canada. Een Griek bedacht hem in 1962."],
  ["In de ruimte","Bezorgd in 2001|Lange rit","In 2001 werd er een pizza bezorgd bij het ruimtestation. Dat was een lange rit."]],
  inleiding:["vraag","Ananas:|ja of nee?","","Ananas: ja of nee? Laat ze even ruzie maken. Zeg dan wie je bent en waarom je pizza koos."],
  extra:{soort:"film", yt:"UPXUG8q4jKU", hard:74, titel:"Pizza Rat", tekst:"Ratten houden ook van pizza. Deze rat in New York neemt hem mee naar huis."},
  slot:["fotos","Nog even proeven","Uit Napels|Klaar in 90 seconden|Hawaï komt uit Canada","Nog even proeven: hij komt uit Napels, is in 90 seconden klaar en Hawaï komt gewoon uit Canada."]},
 {id:"haaien", naam:"Haaien", thema:"blauw", indeling:["midden","wordart","grafiek:Haaien=400;Dino's=230:miljoen jaar geleden","pijlen","vol","einde"], slides:[
  ["Haaien","","Hallo allemaal! Zij zeggen ook hai."],
  ["Tanden","Steeds nieuwe|Wel 30.000!","Een haai krijgt steeds nieuwe tanden. Soms wel 30.000 in zijn leven."],
  ["Hoe oud?","400 miljoen jaar|Ouder dan bomen","Haaien zwommen er al meer dan 400 miljoen jaar geleden. Toen waren er nog geen bomen."],
  ["Skelet","Geen botten|Net als je oor","Een haai heeft geen botten. Zijn skelet is van kraakbeen, net als jouw oren."],
  ["De grootste","De walvishaai|Eet geen mensen","De grootste haai is de walvishaai. Die eet vooral heel kleine beestjes en geen mensen."]],
  inleiding:["stelling","Geloof jij dit?","Haaien zijn ouder dan bomen.","Zeg wie je bent en waarom je haaien koos. Wie gelooft dat haaien ouder zijn dan bomen? Het antwoord komt zo."],
  extra:{soort:"quiz", vraag:"Wie is het gevaarlijkst voor mensen?", opties:"De haai|De koe|De goudvis", goed:1, uitleg:"Pas dus op in de wei.", tekst:"Quiz! Wie is het gevaarlijkst voor mensen? Het is de koe. Door koeien gaan elk jaar meer mensen dood dan door haaien."},
  slot:["invul","Wat hoort hier?","Hij krijgt steeds nieuwe _tanden_|Hij is ouder dan _bomen_|Hij heeft nul _botten_","Wat hoort er op de lege plek? Hij krijgt steeds nieuwe tanden, is ouder dan bomen en heeft nul botten."]},
 {id:"slakken", naam:"Slakken", thema:"marmer", indeling:["hoeken","groot","rek","zij","tabel:Man?=ja;Vrouw?=ook ja","man"], slides:[
  ["De slak","","Hallo allemaal! Hij is onderweg."],
  ["Tanden","Duizenden!|Op zijn tong","Een slak heeft duizenden mini-tandjes. Ze zitten op zijn tong."],
  ["Slijm","Daar glijdt hij op|Handig + vies","Hij glijdt op zijn eigen slijm. Hij kan zelfs over iets scherps zonder pijn."],
  ["Slapen","Soms 3 jaar|Als het droog is","Als het te droog is, kunnen sommige slakken wel drie jaar slapen."],
  ["Man of vrouw?","Allebei!|Handig","De meeste landslakken zijn man en vrouw tegelijk. Handig op een date."]],
  inleiding:["inhoud","Rustig aan, dit komt er","","Praat héél langzaam. Zeg wie je bent, wat er komt en waarom je de slak koos."],
  extra:{soort:"doe", titel:"Slakkenrace", vraag:"Wie is als LAATSTE bij de muur?", sec:30, tekst:"Slakkenrace! Ik heb twee mensen nodig. Wie het langzaamst naar de muur loopt, wint. Stilstaan mag niet."},
  slot:["tegel","Slakkenwijsheid","Wie slijm heeft, komt er ook.","De wijsheid van de slak: wie slijm heeft, komt er ook. En hij heeft tandjes op zijn tong en is man en vrouw."]},
 {id:"sneeuwpoppen", naam:"Sneeuwpoppen", thema:"ijs", indeling:["twee","pijlen","tabel:Natte sneeuw=plakt;Droge sneeuw=plakt niet","grafiek:Jij=2;Sneeuwvrouw=37:meter hoog","collage","vol"], slides:[
  ["Sneeuwpoppen","","Hallo allemaal! Ze hebben het nooit koud."],
  ["Het gezicht","Neus: wortel|Ogen: steentjes","Zijn neus is een wortel. Zijn ogen zijn van kool of steen."],
  ["Goede sneeuw","Natte sneeuw|0 graden","Je hebt natte sneeuw nodig, van ongeveer nul graden. Droge sneeuw plakt niet."],
  ["Het record","37 meter|Een sneeuwVROUW","De grootste ooit was een sneeuwvrouw in Amerika, in 2008. Ze was 37 meter hoog."],
  ["Geschiedenis","Al sinds 1380|Middeleeuwen","De oudste tekening van een sneeuwpop is van rond 1380. Uit de middeleeuwen!"]],
  inleiding:["getal","37 meter","Wat is er zo hoog?","Stel jezelf voor. Wat is er 37 meter hoog? Laat ze raden. Vertel dan waarom je sneeuwpoppen koos."],
  extra:{soort:"quiz", vraag:"Wanneer is het Wereldsneeuwpopdag?", opties:"18 januari|25 december|1 juli", goed:0, uitleg:"De 1 is de bezem, de 8 is de pop.", tekst:"Quiz! Wanneer is het Wereldsneeuwpopdag? Op 18 januari. De 1 is de bezem en de 8 is de sneeuwpop."},
  slot:["top3","De koudste 3","Hij bestaat al sinds 1380|Natte sneeuw plakt|Het record is 37 meter","De koudste drie. Op 3: ze bestaan al sinds 1380. Op 2: natte sneeuw plakt. Op 1: het record is 37 meter!"]},
 {id:"sokken", naam:"Sokken", thema:"blokjes", indeling:["links","groot","wolk","ster","zij","balon"], slides:[
  ["Sokken","","Hallo allemaal! Ze komen met z'n tweeën en gaan alleen."],
  ["De oudste sok","Uit Egypte|Met aparte teen","De oudste gebreide sokken komen uit Egypte. Ze zijn meer dan 1500 jaar oud en hadden een aparte grote teen."],
  ["In bed","Warme voeten|Sneller slapen","Met warme sokken in bed val je vaak sneller in slaap."],
  ["Zweet","250.000 kliertjes|Ieeeuw","Je voeten hebben samen ongeveer 250.000 zweetkliertjes. Dank je wel, sokken."],
  ["Gaten","Bij je grote teen|Dichtnaaien = stoppen","Een gat komt meestal bij je grote teen. Vroeger naaide je dat dicht. Dat heet stoppen."]],
  inleiding:["kaartje","Welkom!","Wie heeft er een gat in zijn sok?","Zeg wie je bent en waarom het vandaag over sokken gaat. Vraag dan: wie heeft er een gat in zijn sok?"],
  extra:{soort:"doe", titel:"Sokkenshow", vraag:"Laat je sokken zien!", sec:20, tekst:"Nu jullie! Iedereen laat zijn sokken zien. Ik kies de gekste."},
  slot:["lijst","Alles op een rij","Al 1500 jaar oud|Warm = sneller slapen|Gat? Stoppen!","Alles op een rij: sokken zijn al meer dan 1500 jaar oud, met warme voeten slaap je sneller en een gat moet je stoppen."]},
 {id:"wc", naam:"De wc", thema:"wit", indeling:["midden","wordart","pijlen","groot","tabel:Wc-bril=vies;Telefoon=viezer","einde"], slides:[
  ["De wc","","Hallo allemaal! Iedereen kent hem, niemand praat erover."],
  ["Feestdag","19 november|Wereldtoiletdag","Op 19 november is het Wereldtoiletdag. Echt waar, van de Verenigde Naties."],
  ["Japan","Wc met knopjes|Wast je billen","In Japan heeft de wc knopjes. Hij wast je billen en maakt geluid zodat niemand je hoort."],
  ["Kunst","Een plasbak|In een museum","In 1917 noemde Marcel Duchamp een urinoir kunst. Nu is het wereldberoemd."],
  ["Vies","Je telefoon|is vaak viezer","Op je telefoon zitten vaak meer bacteriën dan op een wc-bril. Eet smakelijk."]],
  inleiding:["waarom","Waarom de wc?","Voorover of achterover?","Zeg wie je bent. Waarom de wc? Verzin iets waar je je niet voor schaamt. Vraag dan: voorover of achterover?"],
  extra:{soort:"quiz", vraag:"Wat hoor je?", opties:"Een waterval|Een douche|De wc", goed:2, uitleg:"Handen wassen!", geluid:"wc", tekst:"Luister goed. Wat hoor je? Het is de wc. Vergeet je handen niet te wassen."},
  slot:["diploma","Wc-diploma","19 november = feest|In Japan met knopjes|Je telefoon is viezer","Hoera, jullie zijn zindelijk! Onthoud 19 november, de knopjes in Japan en maak je telefoon eens schoon."]},
 {id:"tractors", naam:"Tractors", thema:"groen", indeling:["vol","stappen","ster","pijlen","drie","man"], slides:[
  ["Tractors","","Hallo allemaal! Ze gaan langzaam en jij rijdt erachter."],
  ["Lamborghini","Eerst tractors|Toen pas auto's","Lamborghini maakte eerst tractors. Pas later kwamen de snelle auto's."],
  ["Rijbewijs","Vanaf 16 jaar|T-rijbewijs","In Nederland mag je met een T-rijbewijs al vanaf 16 jaar op een tractor de weg op."],
  ["Wielen","Achter heel groot|Tegen de modder","De achterwielen zijn zo groot zodat hij niet wegzakt in de modder."],
  ["Nu","Rijdt zelf|Met gps","Moderne tractors sturen zichzelf met gps. Tot op een paar centimeter precies."]],
  inleiding:["paspoort","Rijbewijs","Wie wil er op een tractor?","Laat je rijbewijs zien en vertel zelf de reden. Vraag dan: wie wil er op een tractor?"],
  extra:{soort:"quiz", vraag:"Welke kleur is een John Deere?", opties:"Rood|Blauw|Groen", goed:2, uitleg:"Met gele wielen.", tekst:"Quiz! Welke kleur heeft een tractor van John Deere? Groen, met gele wielen."},
  slot:["vragen","Tractor-examen","Wie maakte eerst tractors?=Lamborghini|Hoe oud moet je zijn?=16 jaar|Wie stuurt er nu?=De tractor zelf","Tijd voor het examen. De antwoorden: Lamborghini, 16 jaar en de tractor zelf."]},
 {id:"vulkanen", naam:"Vulkanen", thema:"zwart", indeling:["hoeken","grafiek:Jouw oven=250;Lava=1200:graden","vol","collage","wolk","vol"], slides:[
  ["Vulkanen","","Hallo allemaal! Een vulkaan is een berg met buikpijn."],
  ["Lava","1200 graden|Heet!!!","Lava kan 1200 graden zijn. Dat is vijf keer zo heet als je oven."],
  ["Mount Fuji","In Japan|Slaapt sinds 1707","De berg Fuji in Japan is ook een vulkaan. Hij slaapt sinds 1707."],
  ["IJsland","2010: aswolk|Geen vliegtuigen","In 2010 kwam er as uit een vulkaan op IJsland. Een groot deel van Europa kon dagen niet vliegen."],
  ["Nederland","Onder de Waddenzee|Dood. Gelukkig","Onder de Waddenzee ligt ook een vulkaan: de Zuidwal. Hij is al heel lang dood. Gelukkig."]],
  inleiding:["foto","","Wie zou er een beklimmen?","Wie zou er een vulkaan beklimmen? Kijk streng rond. Zeg dan wie je bent en waarom je dit koos."],
  extra:{soort:"quiz", vraag:"Waar is de hoogste vulkaan die we kennen?", opties:"Op IJsland|Op Mars|In Japan", goed:1, uitleg:"Ruim 20 kilometer hoog.", tekst:"Quiz! Waar staat de hoogste vulkaan die we kennen? Op Mars. Hij is ruim 20 kilometer hoog."},
  slot:["fotos","Kort en heet","Lava is 1200 graden|As stopt vliegtuigen|Nederland heeft er een","Kort en heet: lava kan 1200 graden zijn, as stopt vliegtuigen en Nederland heeft er ook een. Die is dood."]},
 {id:"fietsen", film:["sZQxTTepbv4",0,8,65], naam:"Fietsen", thema:"krijtbord", indeling:["twee","grafiek:Mensen=18;Fietsen=23:miljoen","drie","zij","rek","balon"], slides:[
  ["De fiets","","Hallo allemaal! Hij is van jou, tot hij gestolen wordt."],
  ["Hoeveel?","Ruim 20 miljoen|Meer dan mensen!","In Nederland zijn er meer fietsen dan mensen. Ruim 20 miljoen!"],
  ["In de gracht","10 tot 15 duizend|Elk jaar","In Amsterdam vissen ze elk jaar 10 tot 15 duizend fietsen uit het water."],
  ["De ligfiets","Minder wind|Sneller","Op een ligfiets ga je sneller, want je vangt minder wind. Je ziet er wel zo uit."],
  ["De eerste fiets","Uit 1817|Zonder trappers","De eerste fiets kwam uit 1817 en had geen trappers. Je moest gewoon lopen."]],
  inleiding:["vraag","Wie is er|op de fiets?","","Vraag: wie is er op de fiets? Tel de vingers. Zeg dan wie je bent en waarom je dit koos."],
  extra:{soort:"stem", vraag:"Is jouw fiets wel eens gestolen?", opties:"Ja|Nee", tekst:"Nu stemmen we. Is jouw fiets wel eens gestolen? Steek je hand op."},
  slot:["lijst","Even terugfietsen","Meer fietsen dan mensen|Heel veel in de gracht|Liggend ga je sneller","Even terugfietsen: er zijn meer fietsen dan mensen, er liggen er veel in de gracht en liggend ga je sneller."]}
];

const PERSONAGES = [
 {id:"trump", mv:"m", naam:"Donald Trump", doe:["Handen als een accordeon","Alles is het beste ooit","Zeg alles twee keer"], zin:"Het is geweldig. Echt geweldig. Iedereen zegt het."},
 {id:"ramsay", mv:"m", naam:"Gordon Ramsay", doe:["Word steeds bozer","Wijs naar het publiek","Vind alles RAUW"], zin:"Wat IS dit?! Dit is RAUW!"},
 {id:"rutte", mv:"m", naam:"Mark Rutte", doe:["Blijf altijd lachen","Hap uit een appel","Weet niks meer van vroeger"], zin:"Daar heb ik geen actieve herinnering aan."},
 {id:"maxima", mv:"v", naam:"Koningin Máxima", doe:["Zwaai heel rustig","Lach met al je tanden","Rrrol met de R"], zin:"Wat ontzettend leuk en gezellig allemaal!"},
 {id:"freek", mv:"m", naam:"Freek Vonk", doe:["Fluister, en roep dan WAUW","Kom veel te dichtbij","Laat je bijna bijten"], zin:"Wauw. WAUW! Kijk dan hoe vet!"},
 {id:"arnold", mv:"m", naam:"Arnold Schwarzenegger", doe:["Diepe stem, Oostenrijks accent","Laat je spierballen zien","Praat als een robot"], zin:"I'll be back... bij de volgende slide."},
 {id:"vangaal", mv:"m", film:["2dchzuO4aY0",14,24,44], naam:"Louis van Gaal", doe:["Kin omhoog","Leg uit dat jij gelijk hebt","Word boos op een vraag"], zin:"Ben ik nou zo slim, of ben jij zo dom?"},
 {id:"obama", mv:"m", naam:"Barack Obama", doe:["Neem lange... pauzes","Wijs met je duim en vuist","Begin met: kijk"], zin:"Kijk... uh... yes, we can."},
 {id:"alexander", mv:"m", naam:"Willem-Alexander", doe:["Praat als een kersttoespraak","Handen netjes gevouwen","Heel serieus kijken"], zin:"Landgenoten, het was een bijzonder jaar."},
 {id:"jackson", mv:"m", naam:"Michael Jackson", doe:["Moonwalk naar elke slide","Hoge zachte stem","Hand aan je hoed"], zin:"Hee hee! Shamone!"},
 {id:"elvis", mv:"m", naam:"Elvis", doe:["Wiebel met je heupen","Trek je lip omhoog","Diepe zwoele stem"], zin:"Thank you. Thank you very much."},
 {id:"verstappen", mv:"m", film:["WYKmeyVf2a0",12,25,74], naam:"Max Verstappen", doe:["Nuchter en kort","Praat door de boordradio","Klaag over je banden"], zin:"Ja, simply lovely."},
 {id:"britney", mv:"v", film:["48MR-P9yi5M",34,50,100], naam:"Britney Spears", doe:["Zing met een krakende stem","Dansje bij elke slide","Zwaai met je haar"], zin:"Oh baby, baby!"},
 {id:"einstein", mv:"m", naam:"Albert Einstein", doe:["Verstrooide professor","Duits accent","Steek je tong uit"], zin:"Ach ja, alles is relatief."},
 {id:"snoop", mv:"m", film:["wGRF3GQ4Wdk",0,18,58], naam:"Snoop Dogg", doe:["Heel relaxed en sloom","Plak -izzle achter woorden","Knik op de beat"], zin:"Fo shizzle, wat een presentizzle."},
 {id:"queen", mv:"v", naam:"Queen Elizabeth", doe:["Zwaai zonder je arm","Heel deftig praten","Zeg one in plaats van I"], zin:"One is not amused."},
 {id:"borat", mv:"m", film:["eCmk_hY5smY",39,58,61], naam:"Borat", doe:["Twee duimen omhoog","Oost-Europees accent","Zeg pas later: NOT!"], zin:"Very nice! Great success!"},
 {id:"hazes", mv:"m", film:["QNqBf9jhO78",0,15,77], naam:"André Hazes", doe:["Zing met een snik","Biertje in je hand","Plat Amsterdams"], zin:"Een beetje verliefd... op deze slide."},
 {id:"paris", mv:"v", film:["M9Z8qjK-bcM",0,10,100], naam:"Paris Hilton", doe:["Alles is saai of hot","Hand op je heup","Kijk naar je nagels"], zin:"That's hot."},
 {id:"bean", mv:"m", film:["PWH2MEDkf8c",39,60,100], naam:"Mr. Bean", doe:["Praat bijna niet","Gekke gezichten","Laat iets misgaan"], zin:"Mmmh... Bean."},
 {id:"dracula", mv:"m", naam:"Dracula", doe:["Cape voor je gezicht","Kijk naar nekken","Lach heel eng"], zin:"Goeden avond... ik heb dorst."},
 {id:"sparrow", mv:"m", film:["TEYoe7MuFUE",0,18,100], naam:"Jack Sparrow", doe:["Loop alsof je dronken bent","Fladder met je handen","Je bent KAPITEIN"], zin:"Kapitein. Kapitein Jack Sparrow. Savvy?"},
 {id:"vader", mv:"m", film:["S77QDWndegI",0,4,73], naam:"Darth Vader", doe:["Adem heel zwaar","Lage stem","Knijp van ver iemands keel dicht"], zin:"Ik... ben je vader."},
 {id:"mario", mv:"m", film:["FJU0QOotqGA",0,7,61], naam:"Super Mario", doe:["Spring bij elke slide","Hoog Italiaans stemmetje","Pak onzichtbare muntjes"], zin:"It's-a me, Mario! Wahoo!"},
 {id:"yoda", mv:"m", film:["Z1h7HzVCdvI",29,49,100], naam:"Yoda", doe:["Zet de woorden in de verkeerde volgorde","Loop krom met een stokje","Doe je ogen dicht en gebruik de Force"], zin:"Klaar voor de volgende slide, jij bent niet."},
 {id:"kennedy", mv:"m", naam:"John F. Kennedy", doe:["Praat als een president","Tik met je vinger in de lucht","Beloof een reis naar de maan"], zin:"Vraag niet wat deze slide voor jou kan doen!"},
 {id:"sjors", mv:"mv", film:["S6raYu0yK4M",85,106,100], naam:"Rapper Sjors", doe:["Rap elke slide","Begin met: yo yo yo","Armen over elkaar en stoer kijken"], zin:"Yo yo! Rapper Sjors in de house!"},
 {id:"wilders", mv:"m", film:["71p_vU90__k",44,54,100], naam:"Geert Wilders", doe:["Limburgs accent","Word boos op de vorige spreker","Streel je blonde haar"], zin:"Doe eens normaal, man!"}
];

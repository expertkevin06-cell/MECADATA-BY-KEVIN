/* MECADATA-BY-KEVIN — base technique v3 : AFFECTATION STRICTE PAR MODÈLE.
   Format modèle : nom^an0^an1^segment^phase^énergies[^familles autorisées]
   énergies : e essence · d diesel · h hybride · p hybride rechargeable · b électrique · g GPL
   Règles de génération (toutes obligatoires) :
     1. famille autorisée pour la marque (liste explicite, jamais "*")
     2. énergie de la famille ∈ énergies déclarées du modèle
     3. famille ∈ familles autorisées du modèle (si précisées)
     4. segment compatible
     5. intersection NON VIDE des années famille × années modèle
     6. alias par marque → code et appellation commerciale réels (HDi / TDCi…)
   Auto-contrôle final : suppression de toute motorisation hors énergies/familles,
   re-périmétrage des pannes et TSB par énergie, registre MD_RAW.allow. */
"use strict";
(function () {
  var SEGS = ["Citadine", "Micro", "Compacte", "SUV urbain", "SUV compact", "Berline", "Break", "Ludospace", "Utilitaire", "Coupé", "Roadster", "Sportive", "Monospace", "Pick-up"];

  var BR = [
    ["renault","Renault","France","Renault Group","france"],["dacia","Dacia","Roumanie","Renault Group","france"],
    ["peugeot","Peugeot","France","Stellantis","france"],["citroen","Citroën","France","Stellantis","france"],
    ["ds","DS Automobiles","France","Stellantis","france"],["alpine","Alpine","France","Renault Group","france"],
    ["vw","Volkswagen","Allemagne","VW Group","europe"],["audi","Audi","Allemagne","VW Group","europe"],
    ["skoda","Škoda","Tchéquie","VW Group","europe"],["seat","SEAT","Espagne","VW Group","europe"],
    ["cupra","Cupra","Espagne","VW Group","europe"],["bmw","BMW","Allemagne","BMW Group","europe"],
    ["mini","MINI","Royaume-Uni","BMW Group","europe"],["mercedes","Mercedes-Benz","Allemagne","Mercedes Group","europe"],
    ["smart","smart","Allemagne","Mercedes / Geely","europe"],["opel","Opel","Allemagne","Stellantis","europe"],
    ["porsche","Porsche","Allemagne","VW Group","europe"],["volvo","Volvo","Suède","Geely","europe"],
    ["polestar","Polestar","Suède","Geely","europe"],["landrover","Land Rover","Royaume-Uni","JLR","europe"],
    ["jaguar","Jaguar","Royaume-Uni","JLR","europe"],["fiat","Fiat","Italie","Stellantis","europe"],
    ["abarth","Abarth","Italie","Stellantis","europe"],["alfa","Alfa Romeo","Italie","Stellantis","europe"],
    ["lancia","Lancia","Italie","Stellantis","europe"],["ferrari","Ferrari","Italie","Ferrari","europe"],
    ["lamborghini","Lamborghini","Italie","VW Group","europe"],["maserati","Maserati","Italie","Stellantis","europe"],
    ["bentley","Bentley","Royaume-Uni","VW Group","europe"],["aston","Aston Martin","Royaume-Uni","Aston Martin","europe"],
    ["mclaren","McLaren","Royaume-Uni","McLaren","europe"],["lotus","Lotus","Royaume-Uni","Geely","europe"],
    ["ford","Ford","États-Unis","Ford","amerique"],["tesla","Tesla","États-Unis","Tesla","amerique"],
    ["jeep","Jeep","États-Unis","Stellantis","amerique"],["chevrolet","Chevrolet","États-Unis","GM","amerique"],
    ["cadillac","Cadillac","États-Unis","GM","amerique"],["gmc","GMC","États-Unis","GM","amerique"],
    ["ram","RAM","États-Unis","Stellantis","amerique"],["dodge","Dodge","États-Unis","Stellantis","amerique"],
    ["chrysler","Chrysler","États-Unis","Stellantis","amerique"],["lucid","Lucid","États-Unis","Lucid","amerique"],
    ["rivian","Rivian","États-Unis","Rivian","amerique"],["toyota","Toyota","Japon","Toyota","asie"],
    ["lexus","Lexus","Japon","Toyota","asie"],["nissan","Nissan","Japon","Alliance","asie"],
    ["infiniti","Infiniti","Japon","Nissan","asie"],["honda","Honda","Japon","Honda","asie"],
    ["acura","Acura","Japon","Honda","asie"],["mazda","Mazda","Japon","Mazda","asie"],
    ["suzuki","Suzuki","Japon","Suzuki","asie"],["mitsubishi","Mitsubishi","Japon","Mitsubishi","asie"],
    ["subaru","Subaru","Japon","Subaru","asie"],["isuzu","Isuzu","Japon","Isuzu","asie"],
    ["daihatsu","Daihatsu","Japon","Toyota","asie"],["hyundai","Hyundai","Corée du Sud","Hyundai-Kia","asie"],
    ["kia","Kia","Corée du Sud","Hyundai-Kia","asie"],["genesis","Genesis","Corée du Sud","Hyundai-Kia","asie"],
    ["kgm","KGM / SsangYong","Corée du Sud","KG Group","asie"],["mg","MG","Chine / UK","SAIC","chine"],
    ["byd","BYD","Chine","BYD","chine"],["chery","Chery","Chine","Chery","chine"],
    ["geely","Geely","Chine","Geely","chine"],["zeekr","Zeekr","Chine","Geely","chine"],
    ["xpeng","XPeng","Chine","XPeng","chine"],["nio","NIO","Chine","NIO","chine"],
    ["liauto","Li Auto","Chine","Li Auto","chine"],["leapmotor","Leapmotor","Chine","Leapmotor","chine"],
    ["ora","ORA","Chine","Great Wall","chine"],["haval","Haval","Chine","Great Wall","chine"],
    ["tank","Tank","Chine","Great Wall","chine"],["hongqi","Hongqi","Chine","FAW","chine"],
    ["xiaomi","Xiaomi","Chine","Xiaomi","chine"],["vinfast","VinFast","Vietnam","Vingroup","asie"],
    ["togg","Togg","Turquie","Togg","europe"],["lada","Lada","Russie","Avtovaz","europe"],
    ["tata","Tata","Inde","Tata","asie"],["mahindra","Mahindra","Inde","Mahindra","asie"],
    ["perodua","Perodua","Malaisie","Perodua","asie"],["proton","Proton","Malaisie","Geely","asie"]
  ];

  /* nom^an0^an1^segment^phase^énergies[^familles] */
  var MD = {
    renault:"Clio III^2006^2014^0^3^e,d|Clio IV^2012^2020^0^4^e,d|Clio V^2019^2027^0^5^e,h^H4DT,H5HT,HR12|Twingo II^2007^2014^1^2^e|Twingo III^2014^2026^1^3^e,b^H4D,5AT|Mégane II^2006^2009^2^2^e,d|Mégane III^2008^2016^2^3^e,d|Mégane IV^2016^2024^2^4^e,d,p|Mégane E-Tech^2022^2027^2^6^b^6AM|Scénic III^2009^2016^12^3^e,d|Scénic IV^2016^2022^12^4^e,d|Scénic E-Tech^2024^2027^12^5^b^6AM|Laguna III^2007^2015^5^3^e,d|Talisman^2015^2022^5^2^e,d|Captur I^2013^2019^3^1^e,d|Captur II^2019^2027^3^2^e,h^H4DT,H5HT,HR12|Kadjar^2015^2022^4^1^e,d|Austral^2022^2027^4^1^h^HR12|Arkana^2019^2027^4^1^e,h|Koleos II^2016^2024^4^2^e,d|Espace IV^2006^2014^12^3^e,d|Espace V^2015^2023^12^4^e,d|Espace VI^2023^2027^4^6^h^HR12|R5 E-Tech^2024^2027^0^1^b^5AT|Kangoo II^2008^2021^7^2^e,d,b|Kangoo III^2021^2027^7^3^e,d,b|Trafic II^2006^2014^8^2^d|Trafic III^2014^2027^8^3^d|Master III^2010^2027^8^3^d|Zoe^2012^2024^0^2^b^5AT",
    dacia:"Sandero I^2008^2012^0^1^e,d,g|Sandero II^2012^2020^0^2^e,d,g|Sandero III^2020^2027^0^3^e,g^H4DT,H4DG|Logan I^2006^2012^5^1^e,d,g|Logan II^2012^2020^5^2^e,d,g|Duster I^2010^2017^4^1^e,d|Duster II^2017^2024^4^2^e,d,g|Duster III^2024^2027^4^3^e,h,g^H4DT,H4DG,HR12|Lodgy^2012^2022^12^1^e,d|Dokker^2012^2021^7^1^e,d|Jogger^2021^2027^6^1^e,h,g^H4DT,H4DG,HR12|Spring^2021^2027^1^1^b^5AT|Bigster^2025^2027^4^1^e,h,g",
    peugeot:"107^2006^2014^1^1^e|108^2014^2022^1^2^e|206+^2009^2013^0^2^e,d|207^2006^2014^0^3^e,d|208 I^2012^2019^0^1^e,d|208 II^2019^2027^0^2^e,b^EB2,EB2G3,ZKX|2008 I^2013^2019^3^1^e,d|2008 II^2019^2027^3^2^e,b^EB2,EB2G3,ZKX|307^2006^2008^2^2^e,d|308 I^2007^2013^2^1^e,d|308 II^2013^2021^2^2^e,d|308 III^2021^2027^2^3^e,d,h,p^EB2,EB2G3,DV5,EP6P|3008 I^2009^2016^4^1^e,d|3008 II^2016^2023^4^2^e,d,p^EB2,DV5,DW10,EP6,EP6P|3008 III^2023^2027^4^3^e,h,p,b^EB2G3,EP6P,EM2|407^2006^2011^5^2^e,d|508 I^2010^2018^5^1^e,d|508 II^2018^2027^5^2^e,d,p^DV5,DW10,EP6P|5008 I^2009^2017^12^1^e,d|5008 II^2017^2024^4^2^e,d,p|5008 III^2024^2027^4^3^h,p,b^EB2G3,EP6P,EM2|408^2022^2027^5^1^h,p,b^EB2G3,EP6P,EM2|Rifter^2018^2027^7^1^e,d,b|Partner II^2008^2018^7^2^e,d|Partner III^2018^2027^7^3^e,d,b|Expert III^2016^2027^8^3^d,b|Boxer III^2014^2027^8^3^d,b|RCZ^2010^2015^9^1^e^EP6|iOn^2010^2018^1^1^b^ZKX",
    citroen:"C1^2006^2022^1^1^e|C2^2006^2009^0^1^e,d|C3 I^2006^2010^0^2^e,d|C3 II^2009^2016^0^3^e,d|C3 III^2016^2024^0^3^e,d|C3 IV^2024^2027^0^4^e,h,b^EB2,EB2G3,ZKX|C3 Picasso^2009^2017^7^1^e,d|C3 Aircross^2017^2027^3^1^e,d,h|C4 I^2006^2010^2^2^e,d|C4 II^2010^2018^2^3^e,d|C4 III^2020^2027^2^3^e,d,h,b^EB2,EB2G3,DV5,ZKX|C4 Picasso^2006^2022^12^2^e,d|C4 Cactus^2014^2020^3^1^e,d|C5 II^2008^2017^5^3^e,d|C5 X^2021^2027^6^1^e,p^EB2G3,EP6P|C5 Aircross^2017^2027^4^1^e,d,h,p|C6^2006^2012^5^1^e,d|Berlingo II^2008^2018^7^2^e,d|Berlingo III^2018^2027^7^3^e,d,b|Jumpy III^2016^2027^8^3^d,b|Jumper III^2014^2027^8^3^d,b|Ami^2020^2027^1^1^b^ZKX|C-Zero^2010^2018^1^1^b^ZKX",
    ds:"DS3^2010^2019^0^1^e,d|DS3 Crossback^2018^2027^3^1^e,d,b^EB2,DV5,ZKX|DS4^2011^2018^2^1^e,d|DS4 II^2021^2027^2^2^e,d,h,p^EB2G3,DV5,EP6P|DS5^2011^2018^5^1^e,d,h|DS7 Crossback^2017^2027^4^1^e,d,p^EB2,DV5,DW10,EP6P|DS9^2020^2027^5^1^e,p^EP6P|DS N8^2025^2027^5^1^b^EM2",
    alpine:"A110 II^2017^2027^9^2^e^M5PT|A290^2024^2027^0^1^b^5AT|A390^2025^2027^4^1^b^5AT",
    vw:"Polo IV^2006^2009^0^4^e,d|Polo V^2009^2017^0^5^e,d|Polo VI^2017^2027^0^6^e|Up!^2011^2023^1^1^e,b|Golf V^2006^2009^2^5^e,d|Golf VI^2008^2013^2^6^e,d|Golf VII^2012^2020^2^7^e,d,p^EA211,EA111,EA888,EA288,EA189,DGEA|Golf VIII^2019^2027^2^8^e,d,h,p^EA211,EA888,EA288,DGEA|Passat B6^2006^2010^5^6^e,d|Passat B7^2010^2015^5^7^e,d|Passat B8^2014^2023^5^8^e,d,p^EA211,EA888,EA288,DGEA|Passat B9^2024^2027^6^9^e,d,h,p^EA211,EA888,DGEA|Arteon^2017^2024^5^1^e,d,p|T-Cross^2018^2027^3^1^e|T-Roc^2017^2027^3^1^e,d|Taigo^2021^2027^3^1^e|Tiguan I^2007^2016^4^1^e,d|Tiguan II^2016^2024^4^2^e,d,p|Tiguan III^2024^2027^4^3^e,d,h,p^EA211,EA888,EA288,DGEA|Touareg II^2010^2018^4^2^e,d|Touareg III^2018^2027^4^3^e,d,p|Touran^2006^2027^12^1^e,d|Sharan^2010^2022^12^2^e,d|Caddy IV^2015^2020^7^4^e,d|Caddy V^2020^2027^7^5^e,d,h,p|Transporter T5^2006^2015^8^5^d|Transporter T6^2015^2024^8^6^d|ID.3^2019^2027^2^1^b^APP310,APP550|ID.4^2020^2027^4^1^b^APP310,APP550|ID.5^2021^2027^4^1^b^APP310,APP550|ID.7^2023^2027^5^1^b^APP550|ID.Buzz^2022^2027^12^1^b^APP310,APP550|Scirocco^2008^2017^9^1^e|Amarok^2010^2027^13^1^d",
    audi:"A1^2010^2027^0^1^e|A3 8P^2006^2013^2^2^e,d|A3 8V^2012^2020^2^3^e,d,p^EA211,EA888,EA288,DGEA|A3 8Y^2020^2027^2^4^e,d,h,p^EA211,EA888,EA288,DGEA|A4 B8^2008^2016^5^8^e,d|A4 B9^2015^2025^5^9^e,d,h^EA211,EA888,EA288|A5^2007^2027^9^1^e,d,h|A6 C7^2011^2018^5^4^e,d|A6 C8^2018^2027^5^5^e,d,h,p^EA888,EA288,DGEA|A7^2010^2027^5^1^e,d,h,p|A8^2010^2027^5^3^e,d,h,p|Q2^2016^2027^3^1^e,d|Q3^2011^2027^4^1^e,d,p|Q4 e-tron^2021^2027^4^1^b^APP310,APP550|Q5^2008^2027^4^2^e,d,h,p|Q6 e-tron^2024^2027^4^1^b^J1|Q7^2006^2027^4^2^e,d,p|Q8^2018^2027^4^1^e,d,p|e-tron GT^2021^2027^5^1^b^J1|TT^2006^2023^9^2^e|R8^2006^2024^11^2^e",
    skoda:"Fabia II^2007^2014^0^2^e,d|Fabia III^2014^2021^0^3^e,d|Fabia IV^2021^2027^0^4^e|Rapid^2012^2019^5^1^e,d|Scala^2019^2027^2^1^e|Octavia II^2006^2013^2^2^e,d|Octavia III^2013^2020^2^3^e,d,p^EA211,EA888,EA288,DGEA|Octavia IV^2019^2027^2^4^e,d,h,p^EA211,EA888,EA288,DGEA|Kamiq^2019^2027^3^1^e|Karoq^2017^2027^4^1^e,d|Kodiaq^2016^2027^4^2^e,d,h,p|Superb II^2008^2015^5^2^e,d|Superb III^2015^2024^5^3^e,d,p|Superb IV^2024^2027^5^4^e,d,h,p^EA211,EA888,DGEA|Enyaq^2020^2027^4^1^b^APP310,APP550|Elroq^2024^2027^4^1^b^APP310,APP550",
    seat:"Ibiza IV^2008^2017^0^4^e,d|Ibiza V^2017^2027^0^5^e|Arona^2017^2027^3^1^e|Leon II^2006^2012^2^2^e,d|Leon III^2012^2020^2^3^e,d,p^EA211,EA888,EA288,DGEA|Leon IV^2020^2027^2^4^e,d,h,p^EA211,EA888,DGEA|Ateca^2016^2027^4^1^e,d|Tarraco^2018^2027^4^1^e,d,p|Alhambra^2010^2020^12^2^e,d",
    cupra:"Leon VZ^2020^2027^2^1^e,h,p^EA888,DGEA|Formentor^2020^2027^4^1^e,h,p^EA888,DGEA|Born^2021^2027^2^1^b^APP310,APP550|Tavascan^2024^2027^4^1^b^APP550|Terramar^2024^2027^4^1^e,h,p|Ateca VZ^2018^2024^4^1^e^EA888",
    bmw:"Série 1 E87^2006^2011^2^1^e,d|Série 1 F20^2011^2019^2^2^e,d|Série 1 F40^2019^2027^2^3^e,d|Série 2 F22^2014^2021^9^1^e,d|Série 3 E90^2006^2012^5^5^e,d|Série 3 F30^2012^2019^5^6^e,d,p|Série 3 G20^2018^2027^5^7^e,d,h,p^B38,B48,B58,B47,B48P|Série 4 G22^2020^2027^9^2^e,d,h|Série 5 E60^2006^2010^5^5^e,d|Série 5 F10^2010^2017^5^6^e,d|Série 5 G30^2017^2023^5^7^e,d,p|Série 5 G60^2023^2027^5^8^e,d,h,p,b|Série 7 G70^2022^2027^5^7^e,d,h,p,b|X1 E84^2009^2015^3^1^e,d|X1 F48^2015^2022^3^2^e,d,p|X1 U11^2022^2027^3^3^e,d,h,p,b|X3 F25^2010^2017^4^2^e,d|X3 G01^2017^2024^4^3^e,d,p|X3 G45^2024^2027^4^4^e,d,h,p|X5 E70^2006^2013^4^2^e,d|X5 G05^2018^2027^4^4^e,d,p|X6 G06^2019^2027^4^3^e,d,h|X7^2019^2027^4^2^e,d,h|Z4 G29^2018^2027^10^3^e|i3^2013^2022^0^1^b^GEN5|i4^2021^2027^5^1^b^GEN5|iX^2021^2027^4^1^b^GEN5|iX1^2022^2027^3^1^b^GEN5|M2^2016^2027^9^2^e^S58|M3 G80^2021^2027^5^6^e^S58|M4 G82^2021^2027^9^3^e^S58|M5 F90^2017^2024^5^6^e",
    mini:"Cooper R56^2006^2014^0^2^e,d|Cooper F56^2014^2024^0^3^e,d|Cooper J01^2024^2027^0^4^b^GEN5|Countryman R60^2010^2017^3^1^e,d|Countryman F60^2017^2024^3^2^e,d,p|Countryman U25^2024^2027^4^3^e,b|Clubman F54^2015^2024^6^1^e,d|Aceman^2024^2027^3^1^b^GEN5",
    mercedes:"Classe A W176^2012^2018^2^3^e,d|Classe A W177^2018^2027^2^4^e,d,p^M282,M260,M254,OM654,M254P|Classe B W246^2011^2019^12^2^e,d|Classe C W204^2007^2014^5^3^e,d|Classe C W205^2014^2021^5^4^e,d,p|Classe C W206^2021^2027^5^5^e,d,h,p^M254,M254P,OM654|Classe E W212^2009^2016^5^3^e,d|Classe E W213^2016^2023^5^4^e,d,p|Classe E W214^2023^2027^5^6^e,d,h,p^M254,M254P,M256,OM654|Classe S W222^2013^2020^5^4^e,d,p|Classe S W223^2020^2027^5^5^e,d,h,p|CLA C117^2013^2019^5^1^e,d|CLA C118^2019^2027^5^2^e,d,p|GLA X156^2013^2020^3^1^e,d|GLA H247^2020^2027^3^2^e,d,p|GLB^2019^2027^4^1^e,d|GLC X253^2015^2022^4^2^e,d,p|GLC X254^2022^2027^4^3^e,d,h,p|GLE V167^2018^2027^4^2^e,d,p|GLS X167^2019^2027^4^3^e,d,h|Classe G^2006^2027^4^2^e,d|EQA^2021^2027^3^1^b^EM0055|EQB^2021^2027^4^1^b^EM0055|EQC^2019^2025^4^1^b^EM0055|EQE^2022^2027^5^1^b^EM0055|EQS^2021^2027^5^1^b^EM0055|Citan^2012^2027^7^1^e,d,b|Vito W447^2014^2027^8^3^d,b|Sprinter^2006^2027^8^2^d,b|AMG GT^2014^2027^11^2^e^M139",
    smart:"fortwo II^2007^2014^1^2^e,b|fortwo III^2014^2024^1^3^e,b|forfour II^2014^2021^1^1^e,b|#1^2022^2027^3^1^b^SMARTE|#3^2023^2027^4^1^b^SMARTE|#5^2024^2027^4^1^b^SMARTE",
    opel:"Corsa D^2006^2014^0^3^e,d|Corsa E^2014^2019^0^4^e,d|Corsa F^2019^2027^0^6^e,b^EB2,ZKX|Astra H^2006^2010^2^5^e,d|Astra J^2009^2015^2^6^e,d|Astra K^2015^2021^2^7^e,d|Astra L^2021^2027^2^8^e,d,h,p^EB2G3,DV5,EP6P|Insignia A^2008^2017^5^1^e,d|Insignia B^2017^2022^5^2^e,d|Mokka A^2012^2019^3^1^e,d|Mokka B^2020^2027^3^2^e,b^EB2,ZKX|Crossland^2017^2024^3^1^e,d|Grandland^2017^2027^4^1^e,d,h,p^EB2G3,DV5,EP6P|Zafira C^2011^2019^12^3^e,d|Combo E^2018^2027^7^5^e,d,b|Vivaro C^2019^2027^8^3^d,b|Movano^2010^2027^8^2^d|Adam^2012^2019^1^1^e",
    porsche:"Macan I^2014^2024^4^1^e,d^EA888,EA825|Macan Electric^2024^2027^4^2^b^J1|911 997^2006^2012^11^6^e^9A2|911 991^2011^2019^11^7^e^9A2|911 992^2019^2027^11^8^e,h^9A2,MA2|718 Cayman^2016^2027^9^2^e^9A2,MA2|718 Boxster^2016^2027^10^2^e^9A2,MA2|Taycan^2019^2027^5^1^b^J1|Cayenne II^2010^2017^4^2^e,d,p|Cayenne III^2017^2027^4^3^e,d,p^EA888,EA825,EA825P|Panamera II^2016^2027^5^2^e,p^EA825,EA825P",
    volvo:"XC40^2017^2027^4^1^e,d,h,p,b|EX30^2023^2027^3^1^b^EVV|EX40^2024^2027^4^1^b^EVV|XC60 I^2008^2017^4^1^e,d|XC60 II^2017^2027^4^2^e,d,p^B4204T,D4204T,B4204TP|XC90 II^2015^2027^4^2^e,d,p|EX90^2024^2027^4^1^b^EVV|V40^2012^2019^2^1^e,d|V60 II^2018^2027^6^2^e,d,p|V90^2016^2027^6^2^e,d,p|S60 III^2019^2027^5^3^e,d,p|S90^2016^2027^5^2^e,d,p",
    polestar:"Polestar 1^2019^2022^9^1^p^B4204TP|Polestar 2^2020^2027^5^1^b^EVV|Polestar 3^2024^2027^4^1^b^EVV|Polestar 4^2024^2027^4^1^b^EVV",
    landrover:"Defender L663^2020^2027^4^1^e,d,h,p^AJ200D,AJ200P,AJ300,AJ150P3|Evoque I^2011^2019^3^1^e,d|Evoque II^2019^2027^3^2^e,d,p^AJ200D,AJ200P,AJ150P3|Discovery Sport^2015^2027^4^1^e,d,p|Discovery 4^2009^2016^4^4^d|Discovery 5^2017^2027^4^5^e,d,h|Range Rover IV^2012^2022^4^4^e,d,p|Range Rover V^2022^2027^4^5^e,d,h,p,b|Velar^2017^2027^4^1^e,d,p|Sport III^2013^2022^4^3^e,d,p|Sport IV^2022^2027^4^4^e,d,h,p|Freelander 2^2006^2014^4^2^e,d",
    jaguar:"F-Pace^2016^2027^4^1^e,d,h^AJ200D,AJ200P,AJV8|E-Pace^2017^2024^3^1^e,d,p|I-Pace^2018^2026^4^1^b^LGEV|XE^2015^2024^5^1^e,d|XF II^2015^2024^5^2^e,d|F-Type^2013^2024^11^1^e^AJV8",
    fiat:"500 II^2007^2020^1^2^e,d|500e^2020^2027^1^4^b^E500|500X^2014^2024^3^1^e,d,h|500L^2012^2022^12^1^e,d|600^2023^2027^3^1^e,h,b^EB2G3,FIRE,E500|Grande Panda^2024^2027^0^1^e,h,b^FIRE,EB2G3,E500|Panda III^2011^2024^1^3^e,d|Punto^2006^2018^0^3^e,d|Tipo II^2015^2027^2^2^e,d|Doblo III^2015^2027^7^2^e,d,b|Ducato III^2014^2027^8^3^d,b|Talento^2016^2027^8^1^d|Qubo^2008^2019^7^1^e,d",
    abarth:"595^2016^2024^11^1^e^TJET|695^2016^2024^11^1^e^TJET|124 Spider^2016^2020^10^1^e^TJET|500e^2023^2027^11^1^b^E500|600e^2024^2027^3^1^b^E500",
    alfa:"Giulia^2016^2027^5^1^e,d^GME,ALFA22,690T|Stelvio^2017^2027^4^1^e,d^GME,ALFA22,690T|Tonale^2022^2027^4^1^e,h,p^FFVGT,FF4XE|Junior^2024^2027^3^1^e,h,b^EB2G3,E500|Giulietta^2010^2020^2^3^e,d|MiTo^2008^2018^0^1^e,d|4C^2013^2020^9^1^e",
    lancia:"Ypsilon III^2011^2024^0^3^e,d|Ypsilon IV^2024^2027^0^4^e,h,b^FIRE,EB2G3,E500|Delta III^2008^2014^2^1^e,d",
    ferrari:"458^2009^2015^11^1^e|488^2015^2020^11^1^e^FERV8|F8^2019^2024^11^1^e^FERV8|296 GTB^2022^2027^11^1^p^FERV6P|Roma^2020^2027^9^1^e^FERV8|SF90^2019^2027^11^1^p^FERV6P|Purosangue^2023^2027^4^1^e^FERV12|812^2017^2024^11^1^e^FERV12",
    lamborghini:"Huracan^2014^2024^11^2^e^LAMV10|Revuelto^2023^2027^11^1^p^LAMV12P|Urus^2018^2027^4^1^e,p^EA825,EA825P|Aventador^2011^2022^11^1^e",
    maserati:"Grecale^2022^2027^4^1^e,h^GMEM,NETTUNO|Levante^2016^2024^4^1^e,h^GMEM|Ghibli III^2013^2024^5^3^e,h|MC20^2021^2027^11^1^e^NETTUNO|GranTurismo II^2023^2027^9^2^e^NETTUNO",
    bentley:"Continental GT^2011^2027^9^2^e,p^BENTW12,BENTP,EA825|Bentayga^2016^2027^4^2^e,d,p^BENTW12,BENTP,EA825|Flying Spur^2019^2027^5^2^e,p^BENTW12,BENTP",
    aston:"DB11^2016^2027^9^2^e^M177|Vantage^2018^2027^11^2^e^M177|DBX^2020^2027^4^2^e^M177|DB12^2023^2027^9^1^e^M177",
    mclaren:"720S^2017^2023^11^2^e^MCLV8|750S^2023^2027^11^2^e^MCLV8|Artura^2021^2027^11^1^p^MCLV6P|GT^2019^2027^9^1^e^MCLV8",
    lotus:"Emira^2022^2027^10^1^e^LOT20|Eletre^2023^2027^4^1^b^LOTE|Evora^2009^2021^10^2^e|Exige^2012^2021^10^2^e",
    ford:"Fiesta VI^2008^2017^0^6^e,d|Fiesta VII^2017^2023^0^7^e,d^FOX,DV6|Focus II^2006^2011^2^2^e,d|Focus III^2011^2018^2^3^e,d^FOX,DV6,PANTHER|Focus IV^2018^2027^2^4^e,d,h^FOX,DRAGON,PANTHER|Puma^2019^2027^3^1^e,h^FOX|Kuga II^2012^2019^4^2^e,d|Kuga III^2019^2027^4^3^e,d,h,p^DRAGON,PANTHER,DURA25,DURA25P|EcoSport^2013^2022^3^1^e,d|Mondeo IV^2007^2014^5^4^e,d|Mondeo V^2014^2022^5^5^e,d,h^DW10,DURA25|S-MAX^2006^2023^12^2^e,d|Galaxy^2006^2023^12^2^e,d|C-MAX^2010^2019^12^2^e,d|Transit Custom^2012^2027^8^2^d,b^PANTHER|Transit 2T^2014^2027^8^6^d^PANTHER|Ranger^2011^2027^13^4^d^PANTHER|Mustang VI^2015^2024^9^6^e^COYOTE|Mustang VII^2024^2027^9^7^e^COYOTE|Mustang Mach-E^2021^2027^4^1^b^GE1|Explorer EV^2024^2027^4^1^b^GE1",
    tesla:"Model S^2012^2027^5^2^b^TSLALR|Model X^2015^2027^4^2^b^TSLALR|Model 3^2017^2027^5^1^b^TSLALR|Model Y^2020^2027^4^1^b^TSLALR|Cybertruck^2023^2027^13^1^b^TSLALR",
    jeep:"Renegade^2014^2027^3^1^e,d,p^MJ16,FFT4,FF4XE|Compass II^2017^2027^4^2^e,d,p^MJ16,GME,FF4XE|Cherokee KL^2014^2023^4^3^e,d^PENTA|Wrangler JL^2018^2027^4^4^e,p^PENTA,GME4XE|Grand Cherokee WL^2021^2027^4^5^e,p^PENTA,GME4XE|Avenger^2023^2027^3^1^e,h,b^EB2G3,ZKX|Gladiator^2019^2027^13^1^e,d^PENTA",
    chevrolet:"Cruze^2009^2019^2^1^e,d|Malibu^2012^2024^5^8^e,h|Corvette C7^2013^2019^11^7^e^LT1|Corvette C8^2020^2027^11^8^e,h^LT1|Camaro VI^2016^2024^9^6^e^LT1|Tahoe V^2021^2027^4^5^e,d^L87,LZ0|Silverado^2019^2027^13^4^e,d^L87,LZ0|Bolt EV^2017^2027^2^1^b^ULT|Equinox EV^2024^2027^4^1^b^ULT|Spark^2010^2022^1^3^e",
    cadillac:"Escalade V^2021^2027^4^5^e^L87|Lyriq^2023^2027^4^1^b^ULT|CT5^2020^2027^5^1^e^LSY|XT5^2016^2027^4^2^e^LSY",
    gmc:"Sierra 1500^2019^2027^13^5^e,d^L87,LZ0|Yukon^2021^2027^4^5^e,d^L87,LZ0|Hummer EV^2022^2027^13^1^b^ULT|Canyon^2023^2027^13^2^e^LSY",
    ram:"1500 DT^2019^2027^13^5^e^HEMI,SST|2500 HD^2019^2027^13^4^e,d^HEMI,CTD|ProMaster^2014^2027^8^3^e,d^PENTA",
    dodge:"Charger VII^2015^2023^5^7^e^HEMI,HEMIHC|Challenger III^2015^2023^9^3^e^HEMI,HEMIHC|Durango IV^2014^2027^4^4^e^HEMI,PENTA|Hornet^2023^2027^4^1^e,p^FFT4",
    chrysler:"300 II^2011^2023^5^3^e^HEMI,PENTA|Pacifica^2017^2027^12^2^e,p^PENTA|Voyager V^2008^2016^12^4^e^PENTA",
    lucid:"Air^2021^2027^5^2^b^LUCID|Gravity^2024^2027^4^1^b^LUCID",
    rivian:"R1T^2021^2027^13^1^b^RIV|R1S^2022^2027^4^1^b^RIV|R2^2026^2027^4^1^b^RIV",
    toyota:"Aygo I^2006^2014^1^1^e|Aygo II^2014^2022^1^2^e|Aygo X^2022^2027^1^3^e,h^M15A|Yaris II^2006^2011^0^2^e,d|Yaris III^2011^2020^0^3^e,h^NZ,ZR|Yaris IV^2020^2027^0^4^e,h^M15A,ZR|Yaris Cross^2021^2027^3^1^h^M15A|Auris I^2007^2012^2^1^e,d,h|Auris II^2012^2019^2^2^e,d,h^ZR|Corolla E150^2007^2013^2^10^e,d|Corolla E210^2018^2027^2^12^h^ZR,ZR2|Avensis T270^2009^2018^5^3^e,d|Camry XV70^2017^2024^5^8^h^A25A|Camry XV80^2024^2027^5^9^h^A25A|Prius XW30^2009^2015^2^3^h^ZR|Prius XW50^2015^2023^2^4^h,p^ZR|Prius V^2023^2027^5^5^p^A25AP|C-HR I^2016^2023^3^1^h^ZR,ZR2|C-HR II^2023^2027^3^2^h,p^ZR2,A25AP|RAV4 XA30^2006^2012^4^3^e,d|RAV4 XA40^2012^2018^4^4^e,d,h|RAV4 XA50^2018^2027^4^5^h,p^A25A,A25AP|Highlander^2014^2027^4^3^h^A25A,T24A|Land Cruiser 150^2009^2024^4^4^d^GD|Land Cruiser 250^2024^2027^4^5^d^GD|Hilux VII^2006^2015^13^7^d^GD,GD2|Hilux VIII^2015^2027^13^8^d^GD,GD2|Proace II^2016^2027^8^3^d,b|Proace City^2019^2027^7^1^d,b|bZ4X^2022^2027^4^1^b^E4TN|GR Yaris^2020^2027^0^1^e^G16E|GR86^2022^2027^9^1^e^FA24|Supra A90^2019^2027^11^1^e^B58|Verso^2009^2018^12^2^e,d",
    lexus:"CT 200h^2011^2022^2^1^h^ZR|IS III^2013^2024^5^3^e,h|UX^2018^2027^3^1^h,b^ZR2,E4TN|NX I^2014^2021^4^1^h^A25A|NX II^2021^2027^4^2^h,p^A25A,A25AP|RZ^2023^2027^4^1^b^E4TN|RX IV^2015^2022^4^4^h^A25A|RX V^2022^2027^4^5^h,p^A25A,A25AP,T24A|LBX^2023^2027^3^1^h^M15A|ES VII^2018^2027^5^7^h^A25A",
    nissan:"Micra IV^2010^2017^0^4^e,d|Micra V^2017^2022^0^5^e,d|Note II^2013^2020^12^2^e,h|Juke I^2010^2019^3^1^e,d|Juke II^2019^2027^3^2^e,h^HR13,H4M|Qashqai J10^2006^2013^4^1^e,d|Qashqai J11^2013^2021^4^2^e,d^HR13,K9K|Qashqai J12^2021^2027^4^3^e,h^HR13,KR15|X-Trail T32^2013^2022^4^3^e,d|X-Trail T33^2022^2027^4^4^e,h^KR15|Leaf I^2010^2017^2^1^b^EM57|Leaf II^2017^2026^2^2^b^EM57|Ariya^2022^2027^4^1^b^CMFEV|Navara NP300^2015^2027^13^3^d^YS23|Pulsar^2014^2018^2^1^e|370Z^2009^2020^9^4^e|GT-R R35^2008^2024^11^5^e^VR38",
    infiniti:"Q50^2013^2024^5^1^e,d,h^KR20,VR30|Q30^2015^2019^2^1^e,d|QX30^2016^2019^3^1^e,d|QX50^2018^2027^4^2^e^KR20|QX60^2021^2027^4^2^e^VR30|QX70^2013^2017^4^2^e",
    honda:"Jazz III^2015^2020^0^2^e,h|Jazz IV^2020^2027^0^4^h^LEB|Civic VIII^2006^2011^2^8^e,d|Civic IX^2012^2017^2^9^e,d|Civic X^2017^2022^2^10^e,d^L15B|Civic XI^2022^2027^2^11^h^LFB|HR-V II^2015^2021^3^2^e,h|HR-V III^2021^2027^3^3^h^LEB|CR-V IV^2012^2018^4^4^e,d|CR-V V^2018^2023^4^5^e,h,p^L15B,LFB|CR-V VI^2023^2027^4^6^h,p^LFB|ZR-V^2023^2027^4^1^h^LFB|e:Ny1^2023^2027^3^1^b|Type R FK8^2017^2022^11^1^e^K20C|Type R FL5^2023^2027^11^1^e^K20C|NSX II^2016^2022^11^1^h",
    acura:"Integra^2023^2027^2^5^e^L15B|TLX^2021^2027^5^2^e^K20C|MDX^2021^2027^4^4^e|RDX^2019^2027^4^3^e^K20C|ZDX^2024^2027^4^1^b^ULT",
    mazda:"Mazda2 III^2014^2027^0^3^e,h^PE,M15A|Mazda3 III^2013^2019^2^3^e,d^PE,SH|Mazda3 IV^2019^2027^2^4^e,h^PE,SKX|CX-3^2015^2024^3^1^e,d^PE,SH|CX-30^2019^2027^3^1^e,h^PE,SKX|CX-5 I^2012^2017^4^1^e,d^PE,SH|CX-5 II^2017^2027^4^2^e,d,h^PE,SKX,SH|CX-60^2022^2027^4^1^d,p^SKD33,PYPHEV|CX-80^2024^2027^4^1^d,p^SKD33,PYPHEV|MX-5 ND^2015^2027^10^4^e^PE|MX-30^2020^2027^3^1^b,e|Mazda6 III^2012^2024^5^3^e,d^PE,PY,SH",
    suzuki:"Swift III^2006^2010^0^3^e|Swift IV^2010^2017^0^4^e|Swift V^2017^2027^0^5^e,h^K12C,K14C,K14D|Ignis^2016^2027^1^2^e,h^K12C|SX4^2006^2014^3^1^e,d|Vitara II^2015^2027^3^2^e,h^K14C,K14D,K15C|S-Cross I^2013^2021^4^1^e,d,h|S-Cross II^2021^2027^4^2^e,h^K14D,K15C|Jimny III^2006^2018^3^3^e|Jimny IV^2018^2027^3^4^e^K15C|Swace^2020^2027^6^1^h^ZR|Across^2020^2027^4^1^p^A25AP|Baleno^2015^2027^0^2^e,h^K12C",
    mitsubishi:"Colt VI^2006^2012^0^2^e,d|Space Star^2012^2027^0^2^e|Lancer X^2007^2017^5^3^e,d|ASX I^2010^2023^3^2^e,d^4B11|ASX II^2023^2027^3^2^e,h|Eclipse Cross^2017^2027^4^1^e,p^4B12P|Outlander III^2012^2021^4^3^e,d,p^4B11,4B12P|Outlander IV^2021^2027^4^4^p^4B12P|Pajero IV^2006^2021^4^3^d^4N15|L200 V^2015^2019^13^5^d^4N15|L200 VI^2019^2027^13^6^d^4N15|i-MiEV^2009^2020^1^1^b",
    subaru:"Impreza IV^2011^2016^2^4^e|Impreza V^2017^2027^2^5^e,h^FB20|XV I^2012^2017^3^1^e,h^FB20|XV II^2017^2023^3^2^e,h^FB20|Crosstrek III^2023^2027^3^3^e,h^FB20,FB25|Forester IV^2012^2018^4^4^e,h^FB20,FB25|Forester V^2018^2024^4^5^e,h^FB20,FB25|Forester VI^2024^2027^4^6^h^FB20,FB25|Outback V^2014^2020^6^5^e^FB25|Outback VI^2020^2027^6^6^e^FB25|BRZ II^2021^2027^9^2^e^FA24|WRX^2014^2027^5^3^e^FA24|Solterra^2022^2027^4^1^b^E4TN|Levorg^2014^2027^6^1^e",
    isuzu:"D-Max II^2012^2019^13^2^d|D-Max III^2019^2027^13^3^d^4JJ3|MU-X II^2021^2027^4^2^d^4JJ3",
    daihatsu:"Sirion^2006^2015^0^3^e^DAIH10|Terios^2006^2018^3^2^e^DAIH13|Copen^2014^2027^10^2^e^DAIH10|Rocky^2020^2027^3^1^e,h^DAIH10",
    hyundai:"i10 II^2013^2020^1^2^e|i10 III^2020^2027^1^3^e^G4LA,G3LC|i20 II^2014^2020^0^2^e,d|i20 III^2020^2027^0^3^e,h^G3LC,G4LF|i30 II^2012^2017^2^2^e,d|i30 III^2017^2027^2^3^e,d,h^G4LD,G4FP,G4LF,D4FB|Bayon^2021^2027^3^1^e,h^G3LC,G4LF|Kona I^2017^2023^3^1^e,h,b^G4FP,G4LE,EVK|Kona II^2023^2027^3^2^e,h,b^G4LF,G4FT,EVK|Tucson III^2015^2020^4^3^e,d^G4FP,D4FB,D4HB|Tucson IV^2020^2027^4^4^e,d,h,p^G4FP,G4FT,G4FTP,D4HB|Santa Fe IV^2018^2023^4^4^e,d,h^D4HB,G4FT|Santa Fe V^2023^2027^4^5^h,p^G4FT,G4FTP|Ioniq I^2016^2022^2^1^h,p,b^G4LE,EVK|Ioniq 5^2021^2027^2^1^b^EGMP|Ioniq 6^2022^2027^5^1^b^EGMP|Inster^2024^2027^1^1^b^EVK|Nexo^2018^2027^4^1^b|i40^2011^2019^5^1^e,d",
    kia:"Picanto II^2011^2017^1^2^e|Picanto III^2017^2027^1^3^e^G4LA,G3LC|Rio III^2011^2017^0^3^e,d|Rio IV^2017^2027^0^4^e,h^G4LA,G4LF|Ceed II^2012^2018^2^2^e,d|Ceed III^2018^2027^2^3^e,d,h,p^G4LD,G4FP,G4LF,D4FB|XCeed^2019^2027^3^1^e,h,p^G4FP,G4LF|Stonic^2017^2027^3^1^e,h^G3LC,G4LF|Sportage III^2010^2016^4^3^e,d|Sportage IV^2016^2021^4^4^e,d^G4FP,D4FB,D4HB|Sportage V^2021^2027^4^5^e,d,h,p^G4FP,G4FT,G4FTP,D4HB|Sorento III^2015^2020^4^3^d^D4HB|Sorento IV^2020^2027^4^4^d,h,p^D4HB,G4FT,G4FTP|Niro I^2016^2022^4^1^h,p,b^G4LE,EVK|Niro II^2022^2027^4^2^h,p,b^G4FT,G4FTP,EVK|EV6^2021^2027^5^1^b^EGMP|EV9^2023^2027^4^1^b^EGMP|EV3^2024^2027^3^1^b^EGMP|EV4^2024^2027^2^1^b^EGMP|Venga^2009^2019^12^1^e,d",
    genesis:"GV60^2022^2027^4^1^b^EGMP|GV70^2021^2027^4^1^e,d,b^G4FP,D4HB,EGMP|GV80^2020^2027^4^1^e,d^G4FP,D4HB|G70^2021^2027^5^1^e^G4FP|G80^2020^2027^5^1^e,b^G4FP,EGMP|G90^2022^2027^5^1^e^G4FP",
    kgm:"Torres^2022^2027^4^1^e,b^G15T|Korando IV^2019^2027^4^4^e,d^G15T,D22DT|Rexton II^2017^2027^4^2^d^D22DT|Musso^2018^2027^13^1^d^D22DT|Tivoli^2015^2027^3^1^e,d^G15T",
    mg:"MG3 II^2011^2024^0^2^e|MG3 III Hybrid+^2024^2027^0^3^h^MGHEV|ZS^2017^2027^3^1^e,b^SQRF4J16,EMG|ZS EV^2019^2027^3^1^b^EMG|HS^2020^2027^4^1^e,p^SQRF4J16,GWMPHEV|MG4^2022^2027^2^1^b^EMG|MG5 EV^2020^2027^6^1^b^EMG|Cyberster^2024^2027^10^1^b^EMG|MGS5 EV^2025^2027^4^1^b^EMG|Marvel R^2021^2027^4^1^b^EMG",
    byd:"Atto 3^2022^2027^4^1^b^EBY|Dolphin^2023^2027^0^1^b^EBY|Seal^2023^2027^5^1^b^EBY|Seal U^2024^2027^4^1^p,b^DMI,EBY|Han^2023^2027^5^1^p,b^DMI,EBY|Tang^2023^2027^4^1^p,b^DMI,EBY|Seal 5 DM-i^2025^2027^5^1^p^DMI|Sealion 7^2024^2027^4^1^b^EBY|Song Plus^2021^2027^4^2^p,b^DMI,EBY",
    chery:"Tiggo 4^2023^2027^3^1^e^SQRF4J16|Tiggo 7^2023^2027^4^1^e,p^SQRF4J16,GWMPHEV|Tiggo 8^2023^2027^4^1^e,p^SQRF4J20,GWMPHEV|Arrizo 8^2023^2027^5^1^e,p^SQRF4J20,GWMPHEV|Omoda 5^2022^2027^3^2^e,b^SQRF4J16,EBY",
    geely:"EX5^2025^2027^4^1^b^SEAE|Coolray^2019^2027^3^1^e^GW4B15|Atlas^2020^2027^4^1^e^GW4C20|Preface^2021^2027^5^1^e^GW4B15|Starray^2024^2027^4^1^e,p^GW4B15,GWMPHEV",
    zeekr:"Zeekr X^2024^2027^3^1^b^SEAE|Zeekr 001^2023^2027^5^1^b^SEAE|Zeekr 7X^2025^2027^4^1^b^SEAE|Zeekr 009^2024^2027^12^1^b^SEAE",
    xpeng:"G6^2024^2027^4^1^b^XPEV|G9^2024^2027^4^1^b^XPEV|P7^2023^2027^5^1^b^XPEV|P5^2022^2027^5^1^b^XPEV",
    nio:"ET5^2022^2027^5^1^b^NIOEV|EL6^2023^2027^4^1^b^NIOEV|ET9^2025^2027^5^1^b^NIOEV|EL7^2023^2027^4^1^b^NIOEV",
    liauto:"L7^2023^2027^4^1^p^LIREV|L8^2022^2027^4^2^p^LIREV|L9^2022^2027^4^1^p^LIREV|Mega^2024^2027^12^1^b^LIREV",
    leapmotor:"T03^2024^2027^1^1^b^LPEV|C10^2024^2027^4^1^b,p^LPEV|C01^2023^2027^5^1^b,p^LPEV|B10^2025^2027^3^1^b^LPEV",
    ora:"ORA 03^2023^2027^0^1^b^GWMEV|ORA 07^2024^2027^5^1^b^GWMEV",
    haval:"Jolion^2021^2027^3^1^e,h^GW4B15,GWMPHEV|H6 III^2020^2027^4^3^e,h,p^GW4B15,GW4C20,GWMPHEV|Dargo^2021^2027^4^1^e,h^GW4C20,GWMPHEV|H9 II^2024^2027^4^2^e,p^GW4C20,GWMPHEV",
    tank:"Tank 300^2021^2027^4^1^e,p^GW4C20,GWMPHEV|Tank 500^2022^2027^4^1^e,p^GW4C20,GWMPHEV",
    hongqi:"E-HS9^2022^2027^4^1^b^HQE|H9^2020^2027^5^1^e^HQE|EH7^2024^2027^5^1^b^HQE|H5^2018^2027^5^3^e^HQE",
    xiaomi:"SU7^2024^2027^5^1^b^XIAE|YU7^2025^2027^4^1^b^XIAE",
    vinfast:"VF 3^2024^2027^1^1^b^VFE|VF 6^2024^2027^3^1^b^VFE|VF 7^2024^2027^4^1^b^VFE|VF 8^2023^2027^4^1^b^VFE|VF 9^2023^2027^4^1^b^VFE",
    togg:"T10X^2023^2027^3^1^b^TOGGE|T10F^2024^2027^5^1^b^TOGGE",
    lada:"Vesta^2015^2027^5^2^e^VAZ|Granta^2011^2027^5^2^e^VAZ|Niva Travel^2020^2027^4^2^e^VAZ|Largus^2012^2027^7^1^e^VAZ|XRAY^2016^2022^3^1^e^VAZ",
    tata:"Tiago^2016^2027^0^2^e,d,b^TATAE,TATAD|Nexon^2016^2027^3^2^e,d,b^TATAE,TATAD|Harrier^2019^2027^4^2^d^TATAD|Safari^2021^2027^4^2^d^TATAD|Punch^2021^2027^3^1^e,b^TATAE",
    mahindra:"XUV700^2021^2027^4^2^e,d^MHAWK,MHAWKD|Scorpio^2006^2027^4^4^d^MHAWKD|Thar^2010^2027^4^2^e,d^MHAWK,MHAWKD|XUV400^2023^2027^3^1^b^MHAWK",
    perodua:"Myvi^2006^2027^0^4^e^PROT13,DAIH10|Bezza^2016^2027^5^2^e^PROT13|Ativa^2021^2027^3^1^e^PROT13|Axia^2014^2027^1^2^e^DAIH10",
    proton:"Saga^2006^2027^5^4^e^PROT13|Persona^2007^2027^5^3^e^PROT13|X50^2020^2027^3^1^e^PROT15|X70^2018^2027^4^2^e^PROT15|e.MAS 7^2024^2027^4^1^b^PROTE"
  };

  /* canon|carburant|cyl|libellé|ch:Nm,…|boîte|an0|an1|marques|segments|alias(marque:CODE:Libellé;…) */
  var FAM = [
    "EB2|e|1199|1.2 PureTech|82:118,110:205,130:230|BVM6|2012|2023|peugeot;citroen;ds|0;1;2;3|",
    "EB2G3|h|1199|1.2 Hybrid 48V|100:205,136:230,145:230|e-DCS6|2023|2027|peugeot;citroen;ds;opel;fiat;lancia;jeep;alfa|0;2;3;4;5|opel:F130:1.2 Hybrid;fiat:F130:1.2 Hybrid;lancia:F130:1.2 Hybrid;jeep:F130:1.2 Hybrid;alfa:F130:1.2 Hybrid",
    "DV5|d|1499|1.5 BlueHDi|100:250,110:250,130:300|BVM6 / EAT8|2014|2026|peugeot;citroen;ds;opel;toyota|0;2;3;4;5;7|opel:D15DT:1.5 Diesel;toyota:1WW:1.5 D-4D",
    "DV6|d|1560|1.6 HDi / TDCi|92:230,110:240,115:270|BVM6|2006|2016|peugeot;citroen;ds;ford;volvo;mazda;mini|0;2;3;4;5;7|peugeot:HDI:1.6 HDi;citroen:HDI:1.6 HDi;ds:HDI:1.6 HDi;ford:TDCI:1.6 TDCi;volvo:D4164T:1.6 D DRIVe;mazda:Y6:1.6 MZ-CD;mini:16D4D:1.6 D",
    "DW10|d|1997|2.0 BlueHDi / TDCi|140:340,150:370,160:400,180:400|EAT8 / BVA|2006|2027|peugeot;citroen;ds;opel;ford|4;5;8|peugeot:HDI:2.0 BlueHDi;citroen:HDI:2.0 BlueHDi;ds:HDI:2.0 BlueHDi;opel:D20DTH:2.0 Diesel;ford:DW10T:2.0 TDCi",
    "EP6|e|1598|1.6 THP / Turbo|150:240,165:240,180:250,200:275|BVM6 / EAT8|2006|2023|peugeot;citroen;ds;mini|2;4;5;9|mini:N18:1.6 Turbo",
    "EP6P|p|1598|1.6 Plug-in Hybrid|180:360,225:360,300:520|e-EAT8|2019|2027|peugeot;citroen;ds;opel|2;4;5|opel:G16P:1.6 Plug-in",
    "ZKX|b|0|Électrique e-CMP|136:260,156:260|Réducteur|2019|2027|peugeot;citroen;ds;opel;fiat;jeep|0;1;2;3;7|fiat:500e:Électrique",
    "EM2|b|0|STLA Medium électrique|210:345,230:345,325:511|Réducteur|2023|2027|peugeot;ds|4;5|",
    "H4D|e|999|1.0 SCe|65:95,70:97|BVM5|2014|2027|renault;dacia;smart|0;1|",
    "K4M|e|1598|1.6 16v|105:148,110:155|BVM5|2006|2016|renault;dacia;nissan|0;2;5;7;12|",
    "H4DT|e|999|1.0 TCe|90:160,100:170|BVM6|2015|2027|renault;dacia|0;1;3;4;5;6|",
    "H4DG|g|999|1.0 ECO-G|90:160,100:170|BVM6|2019|2027|renault;dacia|0;3;4;5;6|",
    "H5HT|e|1332|1.3 TCe / DIG-T|115:220,140:260,160:270|EDC7 / BVM6|2018|2024|renault;dacia;nissan;mercedes|2;3;4;5|nissan:HR13:1.3 DIG-T;mercedes:M282:1.3 Turbo",
    "HR12|h|1199|1.2 E-Tech|130:205,145:148,200:205|MMT|2020|2027|renault;dacia|0;2;3;4;6|",
    "H4M|h|1598|E-Tech Hybrid|140:148,145:148|MMT|2020|2027|renault;dacia;nissan|0;2;3;4;6|nissan:H4M:1.6 Hybrid",
    "K9K|d|1461|1.5 dCi / Blue dCi|75:180,90:220,95:240,110:260,115:260|BVM6|2006|2023|renault;dacia;nissan;mercedes;suzuki|0;2;3;4;5;7|mercedes:OM607:1.5 CDI;suzuki:K9K:1.5 DDiS",
    "M9R|d|1997|2.0 dCi / Blue dCi|150:340,160:360,180:380,200:400|EDC6|2006|2027|renault;nissan;opel|4;5;8;12|opel:M9R:2.0 CDTI",
    "6AM|b|0|E-Tech Electric|130:250,170:280,220:300|Réducteur|2022|2027|renault|2;4;7;12|",
    "5AT|b|0|AmpR Electric|95:215,120:225,150:245|Réducteur|2012|2027|renault;alpine;dacia|0;1;3;4|",
    "M5PT|e|1798|1.8 TCe|252:320,280:390,300:400|EDC7|2015|2027|renault;alpine|2;9;11|alpine:M5Pt:1.8 Turbo",
    "EA111|e|1390|1.4 TSI|122:200,140:220,160:240|DQ200|2006|2015|vw;audi;skoda;seat|0;2;3;5|",
    "EA211|e|1395|1.4 / 1.5 TSI|125:200,130:200,150:250|BVM6 / DQ200|2012|2027|vw;audi;skoda;seat;cupra|0;2;3;4;5;6|",
    "EA113|e|1984|2.0 TFSI|200:280,220:300,240:310|DQ250|2006|2015|vw;audi;skoda;seat|2;4;5;9|",
    "EA888|e|1984|2.0 TSI|220:350,245:370,265:400,300:400,320:420|DQ381|2013|2027|vw;audi;skoda;seat;cupra;porsche|2;4;5;9;11|porsche:EA888:2.0 Turbo",
    "EA288|d|1968|2.0 TDI|105:280,115:300,150:340,190:400,204:430|BVM6 / DSG|2006|2027|vw;audi;skoda;seat;cupra|2;3;4;5;6;7;8|",
    "EA189|d|1968|2.0 TDI CR|110:280,140:320,170:350|DQ250|2008|2015|vw;audi;skoda;seat|2;4;5|",
    "DGEA|p|1395|eHybrid / TSI iV|204:350,245:400,272:400|DQ400|2019|2027|vw;skoda;seat;cupra|2;4;5|",
    "APP310|b|0|Électrique MEB|170:310,204:310,231:310|Réducteur|2019|2027|vw;audi;skoda;cupra;seat|2;3;4|",
    "APP550|b|0|Électrique MEB+|286:545,299:460,340:560|Réducteur|2024|2027|vw;skoda;cupra;audi|4;5;6;12|",
    "B38|e|1499|1.5 TwinPower Turbo|102:180,136:220,140:220|ZF8|2014|2027|bmw;mini|0;2;3;6|mini:B38:1.5 Turbo",
    "B48|e|1998|2.0 TwinPower Turbo|184:300,204:320,258:400|ZF8|2014|2027|bmw;mini|2;4;5;9;10|mini:B48:2.0 Turbo",
    "B58|e|2998|3.0 TwinPower Turbo|340:450,374:500,381:520|ZF8|2015|2027|bmw;toyota|4;5;9;10;11|toyota:B58:3.0 Turbo",
    "S58|e|2993|3.0 M TwinPower|460:550,480:550,510:650,530:650|ZF8 / DCT|2021|2027|bmw|5;9;11|",
    "N47|d|1995|2.0 diesel N47|143:320,163:350,184:380|ZF8|2006|2015|bmw;mini|2;3;4;5;6|mini:N47:2.0 D",
    "B47|d|1995|2.0 diesel B47|150:350,190:400|ZF8|2014|2027|bmw;mini|2;3;4;5;6|mini:B47:2.0 D",
    "B57|d|2993|3.0 diesel|286:650,320:680,340:700|ZF8|2015|2027|bmw|4;5|",
    "B48P|p|1998|Plug-in Hybrid|204:350,292:420|ZF8|2019|2027|bmw|3;4;5|",
    "GEN5|b|0|Électrique Gen5|286:400,340:430,408:660,544:795|Réducteur|2013|2027|bmw;mini|0;3;4;5|mini:GEN5:Électrique",
    "M282|e|1332|1.3 turbo|100:180,136:200,163:250|7G-DCT|2018|2027|mercedes|2;3;4;7|",
    "M260|e|1991|2.0 turbo|190:300,224:350|9G-Tronic|2018|2027|mercedes|2;3;4|",
    "M254|h|1999|2.0 EQ Boost|170:250,204:320,258:400|9G-Tronic|2018|2027|mercedes|2;4;5;6|",
    "M256|h|2999|3.0 EQ Boost|367:500,408:520,435:520|9G-Tronic|2017|2027|mercedes|4;5|",
    "M254P|p|1999|Plug-in Hybrid|312:550,313:550|9G-Tronic|2021|2027|mercedes|4;5;6|",
    "M139|e|1991|2.0 AMG|306:400,381:480,421:500|DCT8|2018|2027|mercedes|2;3;11|",
    "OM651|d|2143|2.2 CDI|136:330,170:400,204:500|7G-Tronic|2009|2019|mercedes|2;4;5;8|",
    "OM654|d|1950|2.0 diesel|150:320,194:400,265:550|9G-Tronic|2016|2027|mercedes|2;4;5;6;8|",
    "OM656|d|2925|3.0 diesel|286:600,330:700|9G-Tronic|2017|2027|mercedes|4;5|",
    "EM0055|b|0|Électrique EVA2|190:370,292:565,408:858,626:950|Réducteur|2019|2027|mercedes|3;4;5|",
    "SMARTE|b|0|Électrique smart|82:120,150:240,200:343|Réducteur|2007|2027|smart|0;1;3;4|",
    "FOX|e|998|1.0 EcoBoost|100:170,125:170,140:180,155:190|BVM6|2012|2027|ford|0;2;3|",
    "DRAGON|e|1496|1.5 EcoBoost|150:240,182:240|BVA8|2018|2027|ford|2;3;4|",
    "PANTHER|d|1995|2.0 EcoBlue|105:310,130:360,150:370,185:415,205:500|BVA8|2016|2027|ford|4;8;13|",
    "DURA25|h|2488|2.5 FHEV|190:200|eCVT|2019|2027|ford|4;5;12|",
    "DURA25P|p|2488|2.5 PHEV|225:200|eCVT|2019|2027|ford|4|",
    "COYOTE|e|5038|5.0 V8|450:529,460:529,486:567,500:566|BVM6 / BVA10|2015|2027|ford|9;11|",
    "GE1|b|0|Ford Electric|269:430,294:430,351:580,487:860|Réducteur|2021|2027|ford|3;4|",
    "TSLALR|b|0|Tesla propulsion / AWD|283:420,299:420,498:660,514:660,670:931|Réducteur|2012|2027|tesla|4;5;13|",
    "LT1|e|6162|6.2 V8|453:624,460:624|BVM6 / BVA10|2016|2027|chevrolet|9;11|",
    "L87|e|6162|6.2 V8 DFM|420:624|BVA10|2019|2027|chevrolet;cadillac;gmc|4;13|",
    "LSY|e|1998|2.0 Turbo|228:350,237:350|BVA9|2016|2027|chevrolet;cadillac;gmc|3;4;5|",
    "LZ0|d|2999|3.0 Duramax|277:624,305:671|BVA10|2019|2027|chevrolet;gmc|4;13|",
    "ULT|b|0|Ultium|204:360,340:440,500:700,750:1064|Réducteur|2017|2027|chevrolet;cadillac;gmc;acura|2;4;13|",
    "HEMI|e|5654|5.7 V8 HEMI|370:529,395:556|BVA8|2006|2027|ram;dodge;chrysler;jeep|4;5;9;13|",
    "HEMIHC|e|6166|6.2 V8 supercharged|717:881,807:958|BVA8|2015|2023|dodge|5;9|",
    "PENTA|e|3604|3.6 V6 Pentastar|280:347,290:353|BVA8|2014|2027|jeep;ram;chrysler|4;8;12|",
    "CTD|d|6690|6.7 Cummins|370:1150,420:1460|BVA6|2019|2027|ram|13|",
    "SST|e|2993|3.0 Hurricane|420:635,540:706|BVA8|2022|2027|ram|13|",
    "MJ16|d|1598|1.6 MultiJet|95:200,120:320,130:320|BVM6|2014|2027|fiat;jeep;alfa|0;2;3;4|",
    "MJ13|d|1248|1.3 MultiJet|95:200|BVM6|2006|2020|fiat;abarth;alfa;jeep|0;1;2;7|",
    "MJ23|d|2287|2.3 MultiJet|120:320,140:350,180:400|BVA9|2014|2027|fiat|8|",
    "TJET|e|1368|1.4 T-Jet|145:206,165:230,180:250|BVM5|2006|2024|abarth;fiat|0;1;10;11|",
    "FIRE|h|999|1.0 FireFly Hybrid|70:102|BVM6|2020|2027|fiat;lancia|0;1|lancia:FIRE:1.0 Hybrid",
    "FFT4|e|1332|1.3 T4 FireFly|150:270,180:270|DCT6|2018|2027|fiat;jeep;dodge|0;2;3;4|jeep:FFT4:1.3 Turbo;dodge:FFT4:1.3 Turbo",
    "E500|b|0|500e électrique|95:220,118:220,156:260|Réducteur|2020|2027|fiat;abarth;lancia;alfa|1;3|abarth:E500:500e;lancia:E500:Électrique;alfa:E500:Électrique",
    "GME|e|1995|2.0 Turbo|200:330,280:400|ZF8|2016|2027|alfa;jeep|4;5|jeep:GME:2.0 Turbo",
    "ALFA22|d|2143|2.2 Diesel|150:380,190:450,210:470|ZF8|2016|2024|alfa|4;5|",
    "690T|e|2891|2.9 V6 QV|510:600,540:600|ZF8|2016|2027|alfa|4;5;11|",
    "FFVGT|h|1469|1.5 VGT Hybrid|130:240,160:240|DCT7|2022|2027|alfa|3;4|",
    "FF4XE|p|1332|4xe Plug-in|190:270,240:270|BVA6|2020|2027|jeep;alfa|3;4|alfa:FF4XE:Plug-in",
    "GME4XE|p|1995|4xe Plug-in|380:637|ZF8|2021|2027|jeep|4|",
    "LUCID|b|0|Lucid électrique|480:900,819:1200,1234:1940|Réducteur|2021|2027|lucid|4;5|",
    "RIV|b|0|Rivian électrique|533:830,665:1231,835:1500|Réducteur|2021|2027|rivian|4;13|",
    "NZ|e|1496|1.5 VVT-i|110:147|BVM5|2006|2020|toyota|0;3|",
    "M15A|h|1490|1.5 Dynamic Force Hybrid|116:120,130:120|eCVT|2020|2027|toyota;mazda;lexus|0;1;3|",
    "ZR|h|1798|1.8 Hybrid|122:142,140:142|eCVT|2006|2027|toyota;lexus;suzuki|0;2;3;6|",
    "ZR2|h|1987|2.0 Hybrid|140:188,180:188,196:188|eCVT|2018|2027|toyota;lexus|2;3;4;5|",
    "A25A|h|2487|2.5 Hybrid|218:221,222:221,250:239|eCVT|2018|2027|toyota;lexus|4;5|",
    "A25AP|p|2487|2.5 Plug-in Hybrid|306:227,329:227|eCVT|2020|2027|toyota;lexus;suzuki|4|",
    "T24A|h|2393|2.4 Turbo Hybrid|279:460,371:550|BVA6|2022|2027|toyota;lexus|4;13|",
    "GD|d|2755|2.8 D-4D|150:400,177:450,204:500|BVA6|2015|2027|toyota|4;13|",
    "GD2|d|2393|2.4 D-4D|150:400|BVM6|2015|2027|toyota|13|",
    "E4TN|b|0|e-TNGA|204:265,218:336,313:435|Réducteur|2022|2027|toyota;lexus;subaru|3;4|",
    "G16E|e|1618|1.6 Turbo GR|261:360,280:390,304:400|BVM6|2020|2027|toyota|0|",
    "FA24|e|2387|2.4 Boxer|228:249,234:250|BVM6|2022|2027|subaru;toyota|9|toyota:FA24:2.4 Boxer",
    "HR13|e|1332|1.3 DIG-T|140:240,158:270|BVM6 / DCT7|2019|2027|nissan;infiniti|3;4|",
    "KR15|h|1497|e-Power|190:330,204:330|Réducteur|2021|2027|nissan|4|",
    "KR20|e|1997|2.0 VC-Turbo|268:380|CVT|2018|2027|nissan;infiniti|4;5|",
    "VR30|e|2997|3.0 V6 biturbo|300:400,405:475|BVA7|2016|2027|nissan;infiniti|5;9;11|",
    "VR38|e|3799|3.8 V6 biturbo|570:637,600:652|DCT6|2008|2024|nissan|11|",
    "EM57|b|0|Leaf électrique|110:280,150:320,217:340|Réducteur|2010|2026|nissan|2|",
    "CMFEV|b|0|Ariya électrique|218:300,306:560,435:600|Réducteur|2022|2027|nissan|4|",
    "YS23|d|2298|2.3 dCi|163:403,190:450|BVA7|2015|2027|nissan;renault|13|renault:YS23:2.3 dCi",
    "L15B|e|1498|1.5 VTEC Turbo|182:240,193:243|CVT|2016|2023|honda;acura|2;4|",
    "LFB|h|1993|2.0 e:HEV|184:315|eCVT|2018|2027|honda;acura|2;4|",
    "LEB|h|1498|1.5 e:HEV|109:253,122:253|eCVT|2015|2027|honda|0;3|",
    "K20C|e|1996|2.0 VTEC Turbo|272:400,320:400,329:420|BVM6|2015|2027|honda;acura|2;5;11|",
    "PE|e|1998|2.0 Skyactiv-G|120:213,150:213,165:213|BVM6|2012|2027|mazda|0;2;3;4;10|",
    "SKX|e|1998|2.0 Skyactiv-X|180:224,186:240|BVM6|2019|2027|mazda|2;3|",
    "PY|e|2488|2.5 Skyactiv-G|192:258,194:258|BVA6|2012|2027|mazda|4;5|",
    "SH|d|2191|2.2 Skyactiv-D|150:380,175:420,184:445|BVA6|2012|2022|mazda|2;4;5|",
    "SKD33|d|3283|3.3 e-Skyactiv D|200:450,254:550|BVA8|2022|2027|mazda|4|",
    "PYPHEV|p|2488|2.5 PHEV|327:500|BVA8|2022|2027|mazda|4|",
    "K12C|h|1242|1.2 Dualjet Hybrid|83:107,90:120|BVM5|2016|2027|suzuki|0;1|",
    "K14C|e|1373|1.4 Boosterjet|140:220|BVM6|2015|2020|suzuki|0;3;4|",
    "K14D|h|1373|1.4 Boosterjet 48V|129:235|BVM6|2019|2027|suzuki|3;4|",
    "K15C|h|1462|1.5 Dualjet Hybrid|116:138|BVM5|2018|2027|suzuki|3;4|",
    "FB20|h|1995|2.0 e-Boxer|150:194,156:196|CVT|2012|2027|subaru|2;3;4|",
    "FB25|e|2498|2.5 Boxer|169:252|CVT|2018|2027|subaru|4;6|",
    "4B11|e|1998|2.0 MIVEC|150:197|CVT|2007|2023|mitsubishi|3;4|",
    "4N15|d|2268|2.2 DI-D|150:400,184:430|BVM6|2015|2027|mitsubishi|4;13|",
    "4B12P|p|2360|2.4 PHEV|224:199,306:450|Réducteur|2012|2027|mitsubishi|4|",
    "4JJ3|d|1898|1.9 DDi|164:400|BVA6|2020|2027|isuzu|4;13|",
    "G3LC|e|998|1.0 T-GDi|100:172,120:172|BVM6 / DCT7|2017|2027|hyundai;kia|0;1;2;3|",
    "G4LA|e|1248|1.2 MPi|84:118|BVM5|2017|2027|hyundai;kia|0;1;3|",
    "G4LD|e|1353|1.4 T-GDi|140:242|DCT7|2014|2020|hyundai;kia|2;3|",
    "G4LF|e|1482|1.5 T-GDi|160:253|DCT7|2020|2027|hyundai;kia|0;2;3;4|",
    "G4FP|e|1598|1.6 T-GDi|150:250,180:265|DCT7|2015|2027|hyundai;kia;genesis|2;3;4;5|",
    "G4FT|h|1598|1.6 T-GDi Hybrid|215:367,230:350|BVA6|2020|2027|hyundai;kia|4;5|",
    "G4FTP|p|1598|1.6 T-GDi Plug-in|253:350,265:350|BVA6|2021|2027|hyundai;kia|4;5|",
    "G4LE|h|1580|1.6 GDi Hybrid|141:265,183:265|DCT6|2016|2027|hyundai;kia|2;4;5|",
    "D4FB|d|1582|1.6 CRDi|110:260,128:260,136:320|BVM6 / DCT7|2012|2024|hyundai;kia|2;3;4|",
    "D4HB|d|2199|2.2 CRDi|200:440,202:440|BVA8|2015|2027|hyundai;kia;genesis|4;5;12|",
    "EGMP|b|0|E-GMP 800V|170:350,229:350,325:605,585:740,650:770|Réducteur|2021|2027|hyundai;kia;genesis|2;4;5|",
    "EVK|b|0|Hyundai électrique|136:395,204:395,218:350|Réducteur|2016|2027|hyundai;kia|1;2;3;4|",
    "AJ200D|d|1999|2.0 Ingenium D|163:380,180:430,204:430,249:500|ZF8|2015|2027|landrover;jaguar|3;4;5|",
    "AJ200P|e|1997|2.0 Ingenium P|200:320,250:365,300:400|ZF8|2015|2027|landrover;jaguar|3;4;5|",
    "AJ300|h|2996|3.0 MHEV|360:500,400:550|ZF8|2019|2027|landrover|4|",
    "AJV8|e|4999|5.0 V8 SC|450:580,525:625,550:700,575:700|ZF8|2006|2024|landrover;jaguar|4;11|",
    "AJ150P3|p|1498|P300e Plug-in|309:540|ZF8|2020|2027|landrover|3;4|",
    "LGEV|b|0|Jaguar électrique|400:696|Réducteur|2018|2026|jaguar|4|",
    "B4204T|h|1969|2.0 Drive-E|163:265,197:300,250:350|ZF8|2015|2027|volvo|2;4;5;6|",
    "D4204T|d|1969|2.0 D4 / B4 D|150:320,190:400,197:420|ZF8|2015|2022|volvo|4;5;6|",
    "B4204TP|p|1969|Recharge T6 / T8|350:590,455:709|ZF8|2019|2027|volvo;polestar|4;5;6;9|polestar:B4204TP:Recharge",
    "EVV|b|0|Volvo / Polestar électrique|238:420,272:343,408:660,517:770|Réducteur|2020|2027|volvo;polestar|3;4;5|polestar:PST:Électrique",
    "9A2|e|2981|3.0 Flat-6|385:450,450:530,510:470,541:610|PDK / BVM7|2006|2027|porsche|9;10;11|",
    "MA2|e|3995|4.0 Flat-6|400:420,510:470,525:470|PDK|2016|2027|porsche|9;10;11|",
    "EA825|e|3996|4.0 V8 biturbo|550:770,650:850,666:850|ZF8|2017|2027|porsche;lamborghini;bentley;audi|4;5;9|",
    "EA825P|p|3996|4.0 V8 E-Hybrid|470:650,782:950|ZF8|2017|2027|porsche;lamborghini|4;5|",
    "J1|b|0|J1 / PPE 800V|408:585,476:630,646:830,761:1050|Réducteur|2019|2027|porsche;audi|4;5;9|audi:J1:e-tron",
    "FERV8|e|3855|3.9 V8 biturbo|620:760,720:770|DCT8|2015|2027|ferrari|9;11|",
    "FERV6P|p|2992|3.0 V6 Hybrid|830:740,1000:800|DCT8|2019|2027|ferrari|11|",
    "FERV12|e|6496|6.5 V12|725:716,830:725|DCT8|2017|2027|ferrari|4;9;11|",
    "LAMV10|e|5204|5.2 V10|610:560,640:600|DCT7|2014|2024|lamborghini|11|",
    "LAMV12P|p|6498|6.5 V12 Hybrid|1015:1000|DCT8|2023|2027|lamborghini|11|",
    "NETTUNO|e|2995|3.0 V6 Nettuno|490:600,550:650,630:730|DCT8|2021|2027|maserati|4;9;11|",
    "GMEM|h|1995|2.0 MHEV|300:450,330:450|ZF8|2016|2027|maserati|4;5|",
    "M177|e|3982|4.0 V8 biturbo|510:685,680:800,725:800|ZF8|2016|2027|aston|4;9;11|",
    "MCLV8|e|3994|4.0 V8 biturbo|720:770,750:800|DCT7|2017|2027|mclaren|9;11|",
    "MCLV6P|p|2993|3.0 V6 Hybrid|680:720|DCT8|2021|2027|mclaren|11|",
    "LOTE|b|0|Lotus électrique|603:710,905:985|Réducteur|2023|2027|lotus|4;5;11|",
    "LOT20|e|1998|2.0 Lotus|300:400|DCT8|2022|2027|lotus|10|",
    "BENTW12|e|5950|6.0 W12|635:900|DCT8|2016|2024|bentley|4;5;9|",
    "BENTP|p|2995|3.0 V6 PHEV|462:700|DCT8|2021|2027|bentley|4;5|",
    "SQRF4J16|e|1598|1.6 TGDi|186:275|DCT7|2016|2027|chery;mg;geely;haval|0;3;4;5|mg:SQRF4J16:1.5 Turbo",
    "SQRF4J20|e|1998|2.0 TGDi|254:390,261:400|DCT7|2023|2027|chery|4;5|",
    "GW4B15|e|1499|1.5 T-GDi|143:210,150:230|DCT7|2018|2027|haval;geely;mg|3;4|mg:GW4B15:1.5 Turbo",
    "GW4C20|e|1998|2.0 T-GDi|204:320,224:385|DCT7|2020|2027|haval;tank;geely|4;13|",
    "GWMPHEV|p|1499|Hi4 / DHT PHEV|347:525,428:580,476:847|DHT|2022|2027|haval;tank;chery;geely;mg|4|mg:GWMPHEV:Plug-in",
    "EBY|b|0|Blade EV|204:310,313:360,517:700|Réducteur|2022|2027|byd;mg;chery|0;3;4;5|mg:EBY:Électrique;chery:EBY:Électrique",
    "DMI|p|1498|DM-i Super Hybrid|218:300,262:435,324:550|eCVT|2024|2027|byd|4;5;12|",
    "EMG|b|0|MG électrique|143:250,156:280,170:250,204:250,245:350,435:600|Réducteur|2019|2027|mg|2;3;4;6;10|",
    "MGHEV|h|1498|MG Hybrid+|195:425|BVA3|2024|2027|mg|0;3;4|",
    "SEAE|b|0|SEA électrique|272:343,428:543,544:686,646:710|Réducteur|2023|2027|zeekr;geely|3;4;5;12|geely:SEAE:Électrique",
    "XPEV|b|0|XPeng électrique|276:440,313:450,487:660|Réducteur|2020|2027|xpeng|4;5;12|",
    "NIOEV|b|0|NIO électrique|489:700,653:850|Réducteur|2022|2027|nio|4;5|",
    "LIREV|p|1496|EREV prolongateur|449:620,544:710|Réducteur|2022|2027|liauto|4;12|",
    "LPEV|b|0|Leapmotor électrique|95:158,218:320|Réducteur|2023|2027|leapmotor|1;3;4;5|",
    "GWMEV|b|0|ORA électrique|171:250,204:340,408:680|Réducteur|2023|2027|ora|0;3;5|",
    "HQE|b|0|Hongqi électrique|344:450,435:600,551:750|Réducteur|2020|2027|hongqi|4;5|",
    "XIAE|b|0|Xiaomi électrique|299:400,673:838,1548:1770|Réducteur|2024|2027|xiaomi|4;5|",
    "VFE|b|0|VinFast électrique|134:200,201:310,349:500,402:620|Réducteur|2023|2027|vinfast|1;3;4|",
    "TOGGE|b|0|Togg électrique|218:350,435:700|Réducteur|2023|2027|togg|3;5|",
    "VAZ|e|1596|1.6 essence|106:148,122:170|BVM5|2011|2027|lada|0;3;4;5;6;7|",
    "TATAD|d|1497|1.5 Revotorq|110:260|BVM6|2016|2027|tata|0;3;4|",
    "TATAE|e|1199|1.2 Revotron|85:113,110:140|BVM5|2016|2027|tata|0;1;3|",
    "MHAWK|e|1997|2.0 mStallion|200:380|BVA6|2021|2027|mahindra|3;4|",
    "MHAWKD|d|2184|2.2 mHawk|140:320,175:400|BVM6|2006|2027|mahindra|4;13|",
    "G15T|e|1497|1.5 T-GDi|163:280|BVA6|2015|2027|kgm|3;4|",
    "D22DT|d|2157|2.2 e-XDi|202:441|BVA6|2017|2027|kgm|4;13|",
    "PROT15|e|1477|1.5 Turbo|150:226,177:255|DCT7|2018|2027|proton;perodua|0;3;4;5|perodua:PROT15:1.5 Turbo",
    "PROT13|e|1299|1.3 Turbo|130:196|CVT|2016|2027|perodua;proton|0;1;3;5|",
    "PROTE|b|0|Proton / Perodua électrique|150:260,204:310|Réducteur|2024|2027|proton;perodua|3;4|",
    "DAIH10|e|998|1.0 Daihatsu|69:92|CVT|2006|2027|daihatsu;perodua|0;1;3;10|perodua:DAIH10:1.0",
    "DAIH13|e|1329|1.3 Daihatsu|94:121|CVT|2006|2027|daihatsu|0;3|"
  ];

  /* Pannes : titre|familles|modèles|phases|sev|freq|an0|an1|km0|km1|sympt|cause|action|€0|€1|statut|dom|ORIGINE|CONSÉQUENCES|REMISE */
  var FT = [
    "Courroie humide PureTech désagrégée|EB2;EB2G3|208;308;3008;2008;C3;C4;Corsa;Astra|1;2;3|critique|élevée|2012|2023|40000|120000|Voyant pression huile;Crépine colmatée;Casse moteur|Courroie immergée dégradée par une huile non conforme, débris colmatant la crépine.|Remplacer courroie dernière référence, déposer carter, nettoyer crépine et circuit, huile 0W-20 spec exclusive.|450|1100|Rappel + extension 10 ans|Distribution|Courroie en bain d'huile : additifs lessivés si huile hors spécification ou vidanges espacées.|Perte de pression d'huile, casse moteur complète, immobilisation.|Kit courroie + galets, dépose carter, nettoyage crépine et circuit, huile 0W-20 PSA B71 2010 exclusivement, contrôle pompe à huile.",
    "Chaîne AAC 1.5 BlueHDi allongée|DV5|308;3008;5008;508;2008;C4;C5;Corsa;Astra|2;3|critique|moyenne|2014|2022|50000|150000|Cliquetis à froid;Casse chaîne;Calage distribution|Chaîne AAC 7 mm sous-dimensionnée, guides et tendeurs usés.|Kit chaîne 8 mm renforcé, pignons, carter modifié, contrôle calage.|1200|2300|Rappel constructeur|Distribution|Chaîne 7 mm insuffisante pour les couples diesel et régénérations FAP répétées.|Rupture de chaîne, destruction culasse et soupapes.|Kit chaîne 8 mm renforcé, pignons et tendeurs, contrôle calage et pompe à vide, huile 0W-30 spec.",
    "Pompe AdBlue SCR cristallisée|DV5;DV6;DW10;EA288;EA189;OM651;OM654;B47;N47;PANTHER;AJ200D;SH;SKD33;GD;MJ16;MJ23;D4FB;D4HB;4N15;CTD;YS23;LZ0|3008;508;Tiguan;Classe C;Série 3;Kuga;Defender;CX-5;Hilux;Tucson|2;3;4;5|majeure|élevée|2006|2027|40000|180000|Countdown antipollution;P20E8;Odeur ammoniaque|Cristallisation de l'urée dans le réservoir-pompe et l'injecteur, sondes NOx dérivées.|Réservoir-pompe, injecteur urée, sondes NOx, reset SCR, AdBlue ISO 22241.|900|2100|Rappel partiel|Antipollution|Urée cristallisée lors de cycles courts ou avec un AdBlue non conforme.|Countdown d'immobilisation, refus de démarrage, NOx hors limites.|Réservoir-pompe et injecteur urée remplacés, sondes NOx contrôlées, reset SCR, AdBlue ISO 22241.",
    "Sondes NOx dérive SCR|DV5;DW10;EA288;OM654;B47;PANTHER;AJ200D;SH;GD;D4HB|3008;508;Classe C;Série 3;Tiguan;Defender;CX-60;Hilux|2;3;4;5|modérée|élevée|2014|2027|40000|180000|Voyant moteur;Countdown;Consommation AdBlue anormale|Sondes NOx amont et aval fatiguées par cycles thermiques.|Diagnostic guidé des deux sondes, remplacement, reset SCR.|300|1400|Surveillance|Antipollution|Électrodes empoisonnées par la qualité d'AdBlue.|Régulation SCR faussée, surconsommation, countdown.|Diagnostic des deux sondes, remplacement de la sonde dérivante, reset SCR, essai routier.",
    "FAP colmaté en usage urbain|DV5;DV6;DW10;EA288;EA189;OM651;OM654;B47;N47;PANTHER;AJ200D;SH;GD;MJ16;D4FB;D4HB;4N15|3008;C5;Tiguan;Golf;Série 3;Classe C;Kuga;Defender;Hilux;Tucson|1;2;3;4;5|majeure|élevée|2006|2027|30000|180000|Voyant FAP;Régénérations fréquentes;Mode dégradé;Dilution huile|Régénérations incomplètes en ville, suie accumulée, gazole dans l'huile.|Régénération forcée, nettoyage ou remplacement FAP, vidange si dilution.|120|1800|Surveillance|Antipollution|Trajets courts empêchant la montée en température des régénérations.|Colmatage, surpression échappement, dilution huile, casse turbo.|Régénération forcée valise, nettoyage ou remplacement FAP, vidange moteur, conseil d'usage.",
    "Vanne EGR encrassée|DV5;DV6;DW10;EA288;OM651;OM654;B47;PANTHER;AJ200D;SH;GD;MJ16;D4HB;4N15|3008;508;Tiguan;Passat;Série 3;Classe C;Kuga;Defender;Hilux|1;2;3;4;5|modérée|élevée|2006|2027|40000|180000|À-coups;Fumée noire;Mode tortue|Calamine sur clapet EGR et radiateur basse pression.|Nettoyage ou remplacement EGR et radiateur, adaptation valise.|150|900|Surveillance|Antipollution|Recirculation de gaz chargés de suies se déposant sur clapet et échangeur.|Débit d'air faussé, fumées, usure turbo accélérée.|Nettoyage vanne et radiateur EGR, remplacement si grippé, adaptation débitmètre.",
    "Refroidisseur EGR fuite de glycol|EA288;EA189|Tiguan;Passat;Golf;Octavia;Superb;Ateca;Leon;A4;Q5|2;3;4|critique|moyenne|2008|2022|30000|190000|Odeur glycol;Fumée blanche;Surchauffe|Fuite interne, mélange glycol-suie inflammable.|Campagne : refroidisseur EGR, contrôle admission et faisceau, VIN.|0|0|Rappel constructeur|Refroidissement|Soudures du refroidisseur fatiguant sous cycles thermiques diesel.|Fuite dans l'admission, mélange inflammable, risque d'incendie.|Campagne : refroidisseur remplacé, admission et faisceau contrôlés, éligibilité VIN.",
    "Refroidisseur EGR BMW risque incendie|B47;N47|Série 1;Série 3;Série 5;X1;X3;X5;Countryman|3;4;6;7|critique|moyenne|2006|2022|20000|180000|Odeur glycol;Fumée;Niveau LDR bas|Fuite interne du refroidisseur, mélange inflammable.|Campagne BMW : refroidisseur, admission, faisceau, VIN.|0|0|Rappel constructeur|Refroidissement|Soudures cédant, glycol aspiré dans l'admission.|Risque d'incendie, surchauffe, casse moteur.|Campagne : refroidisseur remplacé, admission et faisceau contrôlés.",
    "Pompe à vide assistance freinage|EB2;DV5|3008 II;5008 II;2008 II;C5 Aircross|2|critique|faible|2017|2021|0|90000|Pédale dure;Assistance réduite|Défaillance pompe à vide ou clapet.|Campagne : pompe à vide, contrôle circuit, essai de freinage.|0|0|Rappel constructeur|Freinage|Membrane de pompe à vide non conforme sur lots identifiés.|Perte d'assistance, distances allongées, danger immédiat.|Campagne : pompe à vide remplacée, clapet et durites contrôlés, essai instrumenté.",
    "Turbo géométrie variable grippée|DV5;DV6;DW10;EA288;OM651;OM654;B47;AJ200D;PANTHER;GD;4N15;SH;CTD;YS23|3008;C5;Tiguan;Classe C;Série 3;Defender;Kuga;Hilux|2;3;4;5|majeure|moyenne|2006|2027|70000|250000|Perte de puissance;Sifflement;Fumée noire|Calamine sur ailettes VGT, actionneur fatigué.|Nettoyage mécanisme ou turbo complet, actionneur, apprentissage.|600|2200|Surveillance|Turbo|Suie durcie bloquant les ailettes en usage urbain bas régime.|Sur/sous-alimentation, casse turbo, consommation en hausse.|Nettoyage VGT ou turbo remplacé, actionneur neuf, lubrification et admission contrôlées.",
    "Alimentation huile turbo colmatée|EB2;EP6;EA111;EA888;B48;FOX|208;308;Golf;Tiguan;Série 3;Fiesta;Focus|1;2;3;4|critique|moyenne|2006|2027|60000|200000|Casse turbo;Voyant pression huile;Sifflement|Canalisation et crépine colmatées par résidus.|Turbo, canalisation et crépine neuves, vidange normative.|900|2100|Surveillance|Turbo|Crépine obstruée par boues et résidus de courroie.|Roulements non lubrifiés, casse turbo, débris moteur.|Turbo échange standard, canalisation et crépine neuves, vidange spec, pression contrôlée.",
    "Injecteurs débit retour hors cote|K9K;M9R;DV5;DV6;DW10;EA288;OM651;OM654;B47;N47;AJ200D;GD;4N15;MJ16;MJ23;D4FB;D4HB;CTD;YS23|Clio;Captur;Sandero;Duster;3008;Tiguan;Classe C;Série 3;Hilux;Tucson|1;2;3;4;5|majeure|moyenne|2006|2027|80000|250000|Claquements;Démarrage difficile;Ralenti instable|Usure injecteurs, qualité gazole, dérive des débits retour.|Test débit retour, codage IMA/SCN, remplacement hors cote.|400|2000|Surveillance|Injection|Usure interne common rail aggravée par gazole variable.|Ralenti irrégulier, fumées, casse pompe HP.|Mesure débits retour, codage IMA/SCN, remplacement hors cote, filtre gazole neuf.",
    "Pompe haute pression limaille|DV5;DW10;EA288;OM651;OM654;B47;AJ200D;GD;MJ16;D4HB;CTD|3008;Tiguan;Classe C;Série 3;Defender;Hilux|2;3;4|critique|faible|2006|2024|150000|400000|Casse injection;Claquement pompe;Mode dégradé|Usure poussoir ou came générant de la limaille.|Pompe HP, poussoir, rinçage complet, injecteurs et rampe.|2500|6500|Surveillance renforcée|Injection|Usure du poussoir ou de la came d'entraînement.|Limaille dans tout le circuit, injecteurs et rampe détruits.|Pompe HP et poussoir neufs, rinçage complet, injecteurs et rampe remplacés.",
    "1.3 TCe consommation d'huile|H5HT;HR12|Clio IV;Captur I;Mégane IV;Kadjar;Scénic IV|3;4|critique|élevée|2015|2018|30000|100000|Appoint > 0,5 L/1000 km;Fumée bleue|Segmentation et décanteur sensibles, dilution trajets courts.|Test normé puis échange moteur sous extension, dossier VIN.|0|6500|Extension garantie|Moteur|Segmentation fragile et décanteur saturé sur premières séries.|Consommation excessive, encrassement, casse moteur.|Test normé 1000 km, échange moteur selon VIN, huile RN17, intervalle 15000 km.",
    "K9K coussinets de bielles usés|K9K|Clio;Captur;Mégane;Sandero;Duster;Micra;Qashqai;Classe A;Citan|1;2;3;4|critique|faible|2006|2019|120000|280000|Cognement à chaud;Limaille|Usure coussinets aggravée par vidanges espacées.|Analyse huile, jeu coussinets, vidange 15000 km RN17.|300|5200|Surveillance renforcée|Moteur|Coussinets sous-lubrifiés au-delà de 20000 km.|Casse moteur brutale, limaille circuit.|Analyse huile, mesure jeu, réfection bas moteur, vidange 15000 km RN17.",
    "Module pompe à eau fissuré|EA211;EA111|Polo;Golf;T-Roc;Tiguan;Octavia;Fabia;Ibiza;Leon;A1;A3;Q2|1;2;3;4;5;6;7;8|majeure|élevée|2012|2027|40000|140000|Fuite LDR;Surchauffe;Odeur sucrée|Module thermopompe plastique fissuré.|Module complet, purge sous vide, contrôle durites et vase.|350|950|Surveillance|Refroidissement|Corps plastique sensible aux cycles thermiques.|Fuite LDR, surchauffe, joint de culasse.|Module complet remplacé, purge sous vide, durites et vase contrôlés.",
    "1.0 EcoBoost courroie humide|FOX|Fiesta VII;Focus III;Focus IV;Puma;EcoSport|3;4;7|critique|élevée|2012|2019|50000|130000|Voyant pression huile;Casse moteur|Courroie bain d'huile désagrégée si huile non conforme.|Courroie, crépine, huile 5W-20 WSS-M2C948-B exclusive.|500|1100|TSB + rappel partiel|Distribution|Courroie immergée se désagrégeant avec huile hors spec Ford.|Crépine colmatée, perte pression, casse moteur.|Courroie et crépine neuves, huile 5W-20 WSS-M2C948-B, pompe et pression contrôlées.",
    "2.0 EcoBlue courroie usée|PANTHER|Transit Custom;Transit 2T;Kuga III;Ranger|2;3;4|critique|moyenne|2016|2022|60000|180000|Bruit distribution;Débris carter|Usure prématurée courroie immergée.|Courroie et crépine, inspection 20000 km, huile WSS-M2C950-A.|600|1400|Contrôle renforcé|Distribution|Courroie sollicitée par charges utilitaires et intervalles longs.|Rupture distribution, casse moteur.|Courroie et crépine remplacées, inspection 20000 km, huile WSS-M2C950-A.",
    "DSG7 DQ200 mécatronique|EA211;EA111|Polo;Golf;T-Roc;Octavia;Fabia;Ibiza;Leon;A1;A3;Q2|1;2;3;4;5;6;7;8|majeure|moyenne|2008|2027|40000|160000|À-coups;Point mort;Voyant boîte|Accumulateur mécatronique et embrayage sec usés.|Mise à jour logiciel, mécatronique si pression HS, huile spec.|0|2100|TSB logiciel|Transmission|Accumulateur perdant sa pression, embrayage sec usé en urbain.|À-coups, perte propulsion, mode secours.|Mise à jour logiciel, mécatronique si hors cote, huile DQ200 spec.",
    "EAT8 à-coups logiciel|DV5;DW10;EP6P|3008 II;5008 II;508 II;308 III;C5 Aircross;DS7;Astra L|2;3|modérée|moyenne|2018|2023|20000|130000|À-coups 1-2;Hésitations|Cartographie première série, apprentissages dérivés.|Mise à jour calculateur, recalibration, vidange 100000 km.|0|560|TSB logiciel|Transmission|Gestion des transitions basse vitesse perfectible.|À-coups, usure embrayages.|Mise à jour calculateur, recalibration, essai routier, vidange AW-1.",
    "ZF8 vidange 100000 km|B48;B58;B47;B57;AJ200D;AJ200P;AJV8;GME;M260|Série 3;Série 5;X3;X5;Giulia;Stelvio;Defender;Range Rover;Touareg;Q7|1;2;3;4;5;6;7;8|info|moyenne|2006|2027|80000|130000|À-coups si huile dégradée|Boîte annoncée lubrifiée à vie mais retours terrain.|Vidange ZF8 et crépine 100000 km, Lifeguard 8.|350|700|Note entretien|Transmission|Huile dégradée malgré l'annonce à vie.|À-coups, usure embrayages internes.|Vidange ZF8 avec crépine, Lifeguard 8, adaptation pressions.",
    "Cellules LG risque thermique|LGEV;EM57;ULT|I-Pace;Bolt EV;Leaf II|1;2|critique|moyenne|2016|2023|0|120000|Charge limitée;Odeur;Voyant batterie|Court-circuit interne cellules sur lots identifiés.|Campagne : BMS, modules ou pack, consignes stationnement.|0|0|Rappel constructeur|Batterie HV|Défaut de séparateur sur lots ciblés.|Emballement thermique, incendie à l'arrêt.|Campagne : BMS, modules ou pack remplacés, consignes de stationnement.",
    "E-GMP ICCU défaillant|EGMP|Ioniq 5;Ioniq 6;EV6;EV9;GV60|1|majeure|moyenne|2021|2025|5000|90000|12V non chargée;Perte puissance;Charge AC impossible|Fusible ou transformateur ICCU défaillant.|Campagne logiciel ICCU puis remplacement si DTC.|0|2900|Rappel constructeur|Charge|ICCU dont fusible ou transformateur casse en charge rapide.|12V déchargée, perte propulsion, immobilisation.|Mise à jour ICCU, remplacement si DTC, contrôle 12V et DC-DC.",
    "MEB batterie 12V et logiciel|APP310;APP550|ID.3;ID.4;ID.5;Enyaq;Elroq;Q4 e-tron;Born;Tavascan|1|modérée|moyenne|2019|2027|0|80000|Écran noir;12V déchargée;Charge DC bridée|Piles logicielles immatures, gestion veille perfectible.|Campagnes OTA ou atelier, 12V AGM, contrôle DC-DC.|0|340|Campagne logicielle|Logiciel|Versions MEB de première génération instables.|Redémarrages, écran noir, 12V déchargée.|Mises à jour OTA/atelier, 12V AGM neuve, DC-DC contrôlé.",
    "e-TNGA boulons de roue|E4TN|bZ4X;RZ;Solterra|1|critique|faible|2022|2023|0|8000|Risque desserrage roue;Vibration|Couple de serrage moyeu non conforme en usine.|Campagne : boulons remplacés, couple contrôlé, VIN.|0|0|Rappel constructeur|Pneumatiques|Assemblage moyeu non conforme premiers lots.|Desserrage de roue, accident.|Campagne : boulons remplacés, couple contrôlé, livraison bloquée avant passage.",
    "Mach-E contacteurs HV|GE1|Mustang Mach-E;Explorer EV|1|critique|faible|2021|2022|0|60000|Perte puissance soudaine;Mode tortue|Ouverture sous charge des contacteurs HT.|Campagne : boîtier contacteurs, logiciel, essai.|0|0|Rappel constructeur|Batterie HV|Contacteurs ouvrant sous charge, soudures fatiguées.|Coupure propulsion, perte d'assistance.|Campagne : boîtier remis à niveau, logiciel, essai validation.",
    "4xe batterie HV incendie|FF4XE;GME4XE|Renegade;Compass II;Wrangler JL;Grand Cherokee WL|1;2|critique|faible|2020|2023|0|60000|Odeur;Voyant HV;Fumée|Cellules HT susceptibles de court-circuit.|Campagne : stationner extérieur sans charger, diagnostic pack.|0|0|Rappel constructeur|Batterie HV|Défaut de séparateur sur lots identifiés.|Risque d'incendie à l'arrêt.|Campagne : consignes, diagnostic pack, modules remplacés.",
    "Ingenium chaîne allongée|AJ200D|Defender;Discovery Sport;Evoque II;Velar;F-Pace;E-Pace;XE;XF|1;2|critique|moyenne|2015|2020|60000|160000|Cliquetis démarrage;Casse chaîne|Allongement documenté chaîne 2.0 Ingenium diesel.|Kit chaîne révisé, tendeurs, huile STJLR, 16000 km max.|1500|3200|TSB kit révisé|Distribution|Tendeurs et chaîne s'allongeant prématurément.|Décalage distribution, casse moteur.|Kit chaîne révisé, tendeurs dernière référence, STJLR, 16000 km.",
    "Skyactiv-D dilution repère X|SH;SKD33|Mazda3 III;Mazda6 III;CX-5 II;CX-60;CX-80|1;2;3|majeure|élevée|2012|2027|10000|120000|Niveau au-dessus repère X;Odeur gazole|Post-injections FAP lessivant du gazole dans le carter.|Vidange 10000 km, jauge X à chaque plein, mise à jour PCM.|100|380|TSB Mazda|Moteur|Régénérations incomplètes envoyant gazole dans l'huile.|Huile diluée, usure coussinets.|Vidange 10000 km, jauge X à chaque plein, PCM à jour.",
    "Theta II coussinets de bielles|G4FP;G4LD|Ceed GT;Tucson III;Sportage IV;i30 N|2;3;4|critique|faible|2011|2021|80000|200000|Cognement à chaud;Limaille|Usure coussinets, campagnes KSDS selon marché.|Diagnostic cliquetis, KSDS, prise en charge VIN.|0|6200|Campagne KSDS|Moteur|Coussinets sous-dimensionnés familles Theta turbo.|Casse moteur brutale, limaille.|KSDS, détection cliquetis, échange moteur selon VIN.",
    "HEMI poussoirs AFM|HEMI|Charger VII;Challenger III;Durango IV;1500 DT;Grand Cherokee WL|4;5;7|critique|moyenne|2006|2023|60000|200000|Claquement haut moteur;Ratés|Poussoirs AFM et rouleaux usés.|Kit poussoirs révisé, arbre à cames, huile MS-6395.|1500|4800|Surveillance renforcée|Moteur|Poussoirs de désactivation s'effondrant sous charge.|Casse poussoirs, arbre marqué.|Kit poussoirs révisé, arbre à cames si marqué, MS-6395.",
    "Model S / X eMMC usée|TSLALR|Model S;Model X|2|majeure|moyenne|2012|2018|80000|180000|Écran noir;MCU lent|Usure mémoire eMMC 8 Go du MCU1.|Campagne : eMMC 64 Go ou MCU2.|0|2600|Rappel constructeur|Électronique|eMMC 8 Go en limite d'écritures.|Écran noir, fonctions perdues.|Campagne : eMMC 64 Go ou rétrofit MCU2.",
    "Batterie 12V véhicule non prêt|APP310;APP550;EGMP;EMG;EBY;LPEV;XPEV;NIOEV;SEAE;TSLALR;ZKX;EVV;GEN5|ID.3;Elroq;Enyaq;Ioniq 5;MG4;Seal;C10;G6;ET5;Zeekr X;Model 3;Polestar 2;i4|1;2|modérée|moyenne|2017|2027|20000|130000|Véhicule non prêt;Écran noir;Voyants aléatoires|12V plomb très sollicitée par cycles DC-DC et veille.|12V AGM ou EFB, test DC-DC, mise à jour veille.|120|340|Surveillance|Batterie 12V|12V plomb supportant mal cycles DC-DC et veille télématique.|Non-démarrage malgré traction chargée.|12V AGM/EFB neuve, DC-DC testé, gestion veille à jour.",
    "Freins corrodés par régénératif|APP310;APP550;EGMP;EMG;EBY;TSLALR;EVV;E4TN;GE1;ULT;GEN5|ID.3;Elroq;Ioniq 5;MG4;Seal;Model 3;EX30;bZ4X;Mach-E;Bolt EV;i4|1;2|mineure|moyenne|2017|2027|15000|120000|Disques corrodés;Bruit;Freinage moins mordant|Freinage régénératif sollicitant peu les mécanismes.|Nettoyage et lubrification annuel, purge 2 ans.|80|320|Note entretien|Freinage|Régénératif laissant disques peu sollicités.|Corrosion, bruit, efficacité réduite.|Nettoyage et graissage coulisseaux annuel, purge 2 ans.",
    "Hybrides e-CVT robustesse|ZR;ZR2;A25A;H4M;LEB;LFB|Yaris;Corolla;C-HR;RAV4;Prius;Camry;UX;NX;LBX;Swace|1;2;3;4;5;11;12|info|élevée|2006|2027|0|450000|Aucun symptôme notable|Train planétaire sans embrayage ni alternateur.|Filtre batterie HV 30000 km, bilan santé annuel.|0|90|Note fiabilisation|Hybridation|Architecture sans pièces d'usure classiques.|Fiabilité élevée, entretien réduit.|Filtre HV 30000 km, bilan annuel.",
    "CVT Xtronic patinage|HR13;KR20|Qashqai J11;Qashqai J12;X-Trail T32;Juke II;QX50|2;3;4;5|majeure|moyenne|2014|2027|60000|180000|Patinage;Bruit chaîne CVT;Surchauffe|Huile CVT dégradée, chaîne usée en charge.|Vidange NS-3 60000 km, apprentissages, refroidisseur.|300|2700|Note entretien|Transmission|Huile CVT dégradée sous charge et température.|Patinage, à-coups, casse boîte.|Vidange NS-3 60000 km, apprentissages, refroidisseur contrôlé.",
    "CVT Lineartronic patinage|FB20;FB25|Impreza V;XV II;Crosstrek III;Forester V;Outback VI|2;3;5;6|majeure|moyenne|2012|2027|60000|180000|Patinage;Voyant CVT|Huile CVT dégradée, chaîne usée.|Vidange CVT 60000 km, huile spec Subaru.|300|2700|TSB Subaru|Transmission|Huile Lineartronic oxydée en charge/remorquage.|Patinage, surchauffe, casse boîte.|Vidange CVT 60000 km, apprentissages, refroidisseur.",
    "1.5 VTEC dilution d'huile|L15B|Civic X;CR-V V;Integra|10;5|majeure|moyenne|2016|2019|5000|80000|Niveau huile qui monte;Odeur essence|Trajets courts froids envoyant essence au carter.|Mise à jour PGM-FI, vidanges rapprochées.|0|240|TSB calculateur|Moteur|Injection directe + trajets courts froids.|Huile diluée, usure accélérée.|PGM-FI à jour, vidanges rapprochées hiver, niveau hebdomadaire.",
    "VC-Turbo coussinets de bielles|KR20|QX50;QX60|2;1|critique|faible|2018|2024|60000|160000|Cognement à chaud;Limaille|Rapport volumétrique variable sensible huile/charges.|Analyse huile, jeu coussinets, vidange 10000 km.|400|6500|Campagne constructeur|Moteur|Mécanisme VCR sollicitant coussinets et huile.|Cognement, limaille, casse moteur.|Analyse huile, jeu coussinets, huile spec, vidange 10000 km.",
    "VE Chine 12V et OTA|LPEV;GWMEV;XPEV;NIOEV;SEAE;EMG;EBY;HQE;XIAE|C10;ORA 03;G6;ET5;EX5;MG4;Seal;Zeekr X;Tiggo 7;H6;E-HS9;SU7|1|mineure|moyenne|2022|2027|5000|80000|Écran figé;Non prêt après OTA|OTA successives et veille vidant la 12V.|12V AGM, dernière version, maintien de charge.|120|340|Surveillance|Logiciel|OTA fréquentes et veille excessive sur 12V plomb.|Écrans figés, non prêt après mise à jour.|12V AGM, logiciel à jour, maintien de charge.",
    "DCT7 à-coups basse vitesse|SQRF4J16;GW4B15;GW4C20;G4FP;G4LD|Tiggo 7;Tiggo 8;Jolion;H6;Tucson;Sportage;i30|1;3;4|modérée|moyenne|2020|2027|10000|90000|À-coups en ville;Broutage|Cartographie DCT première série.|Mise à jour calculateur, apprentissages, essai.|0|320|Campagne logicielle|Transmission|Cartographie embrayage perfectible en urbain.|À-coups, broutage, usure disques.|Mise à jour calculateur, réapprentissage, essai validation.",
    "Pompe à chaleur vanne 4 voies|EGMP;APP550;EM2;SEAE|Ioniq 5;EV6;ID.4;Elroq;3008 III;EX5;Zeekr X|1|modérée|faible|2021|2027|20000|160000|Chauffage faible hiver;Autonomie réduite|Vanne 4 voies ou compresseur électrique défaillant.|Diagnostic frigorifique, vanne, logiciel thermique.|400|2400|Surveillance|Climatisation|Vanne 4 voies se grippant par froid intense.|Chauffage insuffisant, autonomie réduite, charge DC bridée.|Diagnostic frigorifique, vanne ou compresseur, logiciel thermique.",
    "Suspension pneumatique boudins|AJ300;AJV8;M254;OM656|Range Rover;Discovery;Defender;GLE;GLS;Touareg;Q7|3;4;5;2|modérée|faible|2006|2027|80000|220000|Affaissement;Compresseur bruyant|Membranes poreuses, compresseur vieillissant.|Boudin ou compresseur, calibration hauteur.|400|2400|Surveillance|Suspension|Membranes poreuses avec âge et sel.|Affaissement, compresseur en surchauffe.|Boudin ou compresseur remplacé, calibration hauteur, valves.",
    "BSI écran et caméra figés|EB2;DV5;EP6P;EB2G3|3008 II;5008 II;508 II;308 III;C5 Aircross|2;3|mineure|moyenne|2017|2023|10000|160000|Écran figé;Caméra noire;ADAS indisponible|Logiciel multimédia et faisceau hayon fatigué.|Mise à jour BSI, reprise faisceau, calibration.|150|750|Campagne logicielle|Électronique|Faisceau hayon fatigué, logiciel immature.|Écran figé, caméra noire, ADAS indisponibles.|BSI et multimédia à jour, faisceau repris, caméra calibrée.",
    "Batterie 12V Stop and Start|EB2;DV5;DV6;EA211;EA888;B48;M254;G4FP;FOX|208;3008;C3;Clio;Golf;Série 3;Classe C;Tucson;Fiesta|1;2;3;4|modérée|élevée|2006|2027|20000|100000|Non prêt;Voyants aléatoires|AGM/EFB sollicitée par micro-cycles urbains.|AGM/EFB neuve, test alternateur, reset énergie.|150|420|Surveillance|Batterie 12V|Micro-cycles Stop&Start usant la batterie.|Non-démarrage, voyants aléatoires.|AGM/EFB neuve, alternateur testé, reset gestion énergie.",
    "Bougies de préchauffage|DV5;DV6;DW10;EA288;OM654;B47;PANTHER;AJ200D;GD;CTD|3008;Tiguan;Série 3;Classe C;Transit;Defender;Hilux|2;3;4|modérée|moyenne|2006|2027|80000|220000|Démarrage difficile à froid;Fumée blanche|Bougies ou boîtier usés.|Bougies et boîtier, effacement défauts.|200|750|Surveillance|Moteur|Bougies en fin de vie, boîtier fatigué.|Démarrage difficile, fumée, régénérations perturbées.|Bougies et boîtier remplacés, défauts effacés, essai à froid.",
    "Calamine admission injection directe|EA888;EA113;EP6;GME;G4FP;SQRF4J16;B48;M254|Golf;Tiguan;308 II;3008;Giulia;Tucson;Tiggo 8;Série 3;Classe C|2;3;4|modérée|élevée|2006|2027|40000|140000|Ralenti instable;Ratés à froid|Dépôts sur soupapes d'admission en injection directe.|Walnut blasting, décanteur, bougies.|150|520|Surveillance|Moteur|Le carburant ne lave plus les soupapes.|Ralenti instable, ratés, rendement perdu.|Décalaminage walnut blasting, décanteur nettoyé, bougies neuves.",
    "Étriers de frein grippés|EB2;DV5;EA211;B48;G4FP|208;3008;C3;Golf;Série 3;Tucson|1;2;3;4|modérée|moyenne|2006|2027|50000|180000|Freinage qui tire;Usure irrégulière|Coulisseaux corrodés, pistons grippés.|Révision étriers, graissage, plaquettes.|150|700|Surveillance|Freinage|Coulisseaux corrodés par sel, graissage absent.|Freinage déséquilibré, usure irrégulière.|Révision étriers, graissage coulisseaux, plaquettes et purge.",
    "Entretien V8 / V12 lourd|EA825;FERV8;LAMV10;M177;BENTW12|Bentayga;Continental GT;Urus;Huracan;Roma;812;DB11|1;3;8;4|info|faible|2006|2027|0|150000|Coût d'entretien élevé|Motorisations d'exception à accès spécifique.|Entretien réseau, huile spec, intervalles réduits.|0|0|Note utilisation|Entretien|V8/V12 biturbo à accès complexe.|Coûts très supérieurs, risques si différé.|Réseau constructeur, huile spec, intervalles réduits, turbos contrôlés."
  ];

  /* ref|marques|familles|modèles|phases|titre|date|cat|sev|résumé|action|dom */
  var TS = [
    "RPL-PSA-2024-EB2|peugeot;citroen;ds|EB2;EB2G3|208;2008;308;3008;C3;C4|1;2;3|Campagne courroie PureTech|2024-04|Rappel|critique|Casse moteur par colmatage crépine sur 1.2 PureTech 2012-2023.|Courroie remplacée, circuit d'huile nettoyé, prise en charge VIN.|Distribution",
    "RPL-PSA-2023-DV5|peugeot;citroen;ds;opel|DV5|308;3008;5008;508;C4;C5;Astra|2;3|Campagne chaîne AAC 1.5 BlueHDi|2023-11|Rappel|critique|Rupture de chaîne AAC pouvant casser le moteur.|Kit chaîne 8 mm, pignons, carter modifié, calage contrôlé.|Distribution",
    "RPL-PSA-2021-VAC|peugeot;citroen;ds|EB2;DV5|3008 II;5008 II;2008 II;C5 Aircross|2|Campagne pompe à vide de freinage|2021-06|Rappel|critique|Défaut d'assistance lié à la pompe à vide.|Pompe remplacée, circuit contrôlé, essai de freinage.|Freinage",
    "RPL-PSA-2019-ADB|peugeot;citroen;ds;opel|DV5;DV6;DW10|3008;5008;508;C5;DS7|2;3|Campagne réservoir AdBlue|2019-10|Rappel|majeure|Défaut réservoir-pompe, countdown et immobilisation.|Réservoir-pompe, injecteur urée, reset SCR.|Antipollution",
    "TSB-PSA-2024-EDCS6|peugeot;citroen;opel;ds;fiat;alfa;jeep;lancia|EB2G3|208;2008;308;408;C3;C4;Astra;600;Tonale;Junior|2;3;4;6|Bulletin boîte e-DCS6 hybride|2024-06|Transmission|modérée|À-coups et calages au redémarrage.|Mise à jour calculateurs, apprentissages, essai routier.|Transmission",
    "TSB-PSA-2024-ECMP|peugeot;citroen;opel;ds;fiat;jeep|ZKX|208 II;2008 II;C3 IV;Corsa F;Mokka B;Avenger|1;2|Bulletin e-CMP chargeur et 12V|2024-05|Charge|modérée|Charge AC interrompue, véhicule non prêt.|Diagnostic OBC, mise à jour, 12V AGM, câble T2.|Charge",
    "TSB-PSA-2020-EAT8|peugeot;citroen;ds;opel|DV5;DW10;EP6P|3008 II;5008 II;508 II;DS7;C5 Aircross|2|Bulletin logiciel EAT8|2020-09|Transmission|modérée|À-coups et hésitations à basse vitesse.|Mise à jour calculateur, recalibration, essai.|Transmission",
    "TSB-RLT-2019-H5HT|renault;dacia|H5HT;HR12|Clio IV;Captur I;Mégane IV;Kadjar;Scénic IV|3;4|Bulletin consommation 1.3 TCe|2019-03|Moteur|critique|Consommation excessive et casses sur premières séries.|Test normé puis échange moteur sous extension, VIN.|Moteur",
    "RPL-RLT-2019-EGR|renault;dacia|M9R|Mégane IV;Kadjar;Scénic IV;Trafic;Espace V|3;4|Campagne refroidisseur EGR dCi|2019-10|Rappel|critique|Fuite interne du refroidisseur EGR.|Refroidisseur remplacé, admission et faisceau, VIN.|Refroidissement",
    "TSB-RLT-2020-K9K|renault;dacia;nissan;mercedes|K9K|Clio;Captur;Mégane;Sandero;Duster;Micra;Qashqai;Classe A;Citan|1;2;3;4|Bulletin vidange 15000 km RN17|2020-05|Entretien|modérée|Protection coussinets et turbo par intervalle réduit.|Vidange 15000 km ou 1 an, RN17 ou MB 229.52.|Entretien",
    "RPL-BMW-2022-EGR|bmw;mini|B47;N47|Série 1;Série 3;Série 5;X1;X3;X5;Countryman|3;4;6;7|Campagne refroidisseur EGR diesel|2022-08|Rappel|critique|Fuite de glycol avec risque d'incendie.|Refroidisseur, admission, faisceau, VIN.|Refroidissement",
    "RPL-BMW-2021-N47|bmw;mini|N47;B47|Série 1;Série 3;X1;X3;Countryman|3;6;2|Campagne chaîne de distribution|2021-04|Rappel|critique|Allongement de chaîne côté volant moteur.|Kit chaîne complet, guides, tendeur, calage.|Distribution",
    "TSB-BMW-2019-CBS|bmw;mini|B48;B58;B47|Série 1;Série 3;Série 5;X1;X3;X5;Countryman;Cooper|3;4;6;7|Bulletin LL-17FE+ et CBS réduit|2019-04|Entretien|info|Intervalles CBS trop longs en usage sévère.|0W-20 LL-17FE+, CBS 15000 km ou 1 an.|Entretien",
    "RPL-MB-2023-EQ|mercedes|EM0055|EQA;EQB;EQC;EQE;EQS|1|Campagne gestion HV et chargeur EQ|2023-09|Rappel|majeure|Défaut surveillance batterie et chargeur embarqué.|Mise à jour logicielle, OBC et 12V contrôlés.|Batterie HV",
    "TSB-MB-2021-NOX|mercedes|OM654;OM651|Classe C;Classe E;GLC;GLE;GLS;Vito|4;5;6|Bulletin sondes NOx|2021-03|Antipollution|modérée|Countdown antipollution récurrent.|Diagnostic sondes, injecteur urée, reset SCR.|Antipollution",
    "RPL-VW-2022-EA288|vw;audi;skoda;seat;cupra|EA288;EA189|Golf;Passat;Tiguan;Octavia;Superb;Ateca;Leon;A4;A5;Q5|2;3;4;7;8|Campagne refroidisseur EGR TDI|2022-04|Rappel|critique|Risque d'incendie par fuite interne.|Refroidisseur remplacé, admission contrôlée, VIN.|Refroidissement",
    "TSB-VW-2020-DQ200|vw;audi;skoda;seat;cupra|EA211;EA111|Polo;Golf;T-Roc;Octavia;Fabia;Ibiza;Leon;A1;A3;Q2|1;2;3;4;5;6;7;8|Bulletin DSG7 DQ200|2020-02|Transmission|majeure|À-coups et défauts mécatronique à sec.|Logiciel, huile spec, mécatronique si HS.|Transmission",
    "TSB-VAG-2025-MEB|vw;audi;skoda;cupra|APP310;APP550|ID.3;ID.4;ID.5;ID.7;Enyaq;Elroq;Q4 e-tron;Q6 e-tron;Born;Tavascan|1|Bulletin MEB 12V et préconditionnement|2025-02|Logiciel|modérée|Écrans noirs, 12V déchargée, charge DC lente à froid.|Mise à jour OTA, 12V AGM, préconditionnement vers borne.|Logiciel",
    "RPL-POR-2021-J1|porsche;audi|J1|Taycan;e-tron GT;Q6 e-tron|1|Campagne logiciel onduleur|2021-06|Rappel|majeure|Perte de puissance soudaine.|Campagne logicielle, diagnostic HV, 12V.|Batterie HV",
    "TSB-POR-2019-PDK|porsche|9A2;MA2;EA825|911 992;718 Cayman;Macan I;Cayenne III;Panamera|8;4;1;3;2|Bulletin vidange PDK 60000 km|2019-06|Transmission|info|Huile PDK dégradée en urbain.|Vidange PDK et filtre 60000 km, huile spec.|Transmission",
    "TSB-FRD-2019-FOX|ford|FOX|Fiesta VII;Focus III;Focus IV;Puma;EcoSport|3;4;7|Bulletin 1.0 EcoBoost huile exclusive|2019-08|Distribution|critique|Désagrégation courroie si huile non conforme.|5W-20 WSS-M2C948-B, courroie et crépine.|Distribution",
    "RPL-FRD-2017-FOX|ford|FOX|Fiesta VII;Focus III;EcoSport|3;7|Campagne durite de dégazage|2017-03|Rappel|critique|Surchauffe et risque d'incendie.|Durite remplacée, circuit contrôlé.|Refroidissement",
    "RPL-FRD-2022-MACHE|ford|GE1|Mustang Mach-E;Explorer EV|1|Campagne contacteurs HV|2022-06|Rappel|critique|Ouverture sous charge des contacteurs.|Boîtier remis à niveau, logiciel, essai.|Batterie HV",
    "TSB-FRD-2021-PAN|ford|PANTHER|Transit Custom;Transit 2T;Kuga III;Ranger|2;3;4|Bulletin 2.0 EcoBlue courroie|2021-02|Distribution|critique|Usure prématurée courroie immergée.|Inspection 20000 km, crépine, WSS-M2C950-A.|Distribution",
    "RPL-TYT-2022-BZ4X|toyota;lexus;subaru|E4TN|bZ4X;RZ;Solterra|1|Campagne boulons de roue e-TNGA|2022-06|Rappel|critique|Risque de desserrage de roue.|Boulons remplacés, couple contrôlé, VIN.|Pneumatiques",
    "TSB-TYT-2020-HYB|toyota;lexus;suzuki|ZR;ZR2;A25A|Yaris IV;Corolla E210;C-HR II;RAV4 V;Prius V;UX;NX II;Swace|1;2;4;5;12|Bulletin filtre batterie hybride|2020-06|Hybridation|info|Colmatage du filtre HV sous assise.|Nettoyage 30000 km, bilan annuel.|Hybridation",
    "TSB-HND-2018-L15B|honda|L15B|Civic X;CR-V V|10;5|Bulletin dilution PGM-FI|2018-11|Moteur|majeure|Essence dans l'huile par froid et trajets courts.|PGM-FI, vidange rapprochée, niveau.|Moteur",
    "RPL-HND-2020-FUEL|honda;acura|L15B;LFB|Civic X;Civic XI;CR-V V;CR-V VI;Integra|10;11;5;6|Campagne pompe carburant|2020-05|Rappel|critique|Rotor déformé pouvant couper l'alimentation.|Pompe remplacée, démarrage et pression contrôlés.|Carburant",
    "RPL-HK-2024-EGMP|hyundai;kia;genesis|EGMP|Ioniq 5;Ioniq 6;EV6;EV9;GV60|1|Campagne ICCU 800V|2024-03|Rappel|majeure|12V non chargée par ICCU défaillant.|Logiciel puis remplacement si DTC, 12V.|Charge",
    "TSB-HK-2020-KSDS|hyundai;kia|G4FP;G4LD|Ceed GT;Tucson III;Sportage IV;i30 N|2;3;4|Bulletin KSDS cliquetis|2020-07|Moteur|critique|Coussinets de bielles Theta selon marché.|KSDS et prise en charge moteur selon VIN.|Moteur",
    "TSB-MZD-2019-SH|mazda|SH;SKD33|Mazda3 III;Mazda6 III;CX-5 II;CX-60;CX-80|1;2;3|Bulletin Skyactiv-D jauge X|2019-03|Moteur|majeure|Dilution par régénérations incomplètes.|Jauge X à chaque plein, vidange 10000 km, PCM.|Moteur",
    "TSB-JLR-2020-AJ20|landrover;jaguar|AJ200D|Defender;Discovery Sport;Evoque II;Velar;F-Pace;E-Pace;XE;XF|1;2|Bulletin Ingenium chaîne|2020-09|Distribution|critique|Chaîne 2.0D allongée.|Kit révisé, STJLR, 16000 km max.|Distribution",
    "RPL-JLR-2023-IPACE|jaguar|LGEV|I-Pace|1|Campagne I-Pace batterie LG|2023-05|Rappel|critique|Risque thermique cellules LG.|Limitation transitoire puis modules ou pack.|Batterie HV",
    "RPL-GM-2021-BOLT|chevrolet|ULT|Bolt EV|1|Campagne Bolt EV batterie LG|2021-08|Rappel|critique|Risque d'incendie cellules LG.|Modules ou pack, logiciel limitation, stationner à l'écart.|Batterie HV",
    "RPL-GM-2023-L87|cadillac;chevrolet;gmc|L87|Tahoe;Silverado;Escalade|4;5|Campagne V8 AFM DFM|2023-04|Rappel|majeure|Usure poussoirs de désactivation.|Kit poussoirs, huile dexos spec.|Moteur",
    "RPL-RAM-2023-HEMI|ram;dodge;chrysler;jeep|HEMI|1500 DT;Charger VII;Challenger III;Durango IV|5;7;3;4|Campagne poussoirs AFM HEMI|2023-04|Rappel|majeure|Usure poussoirs de désactivation.|Kit révisé, arbre à cames si atteint, MS-6395.|Moteur",
    "TSB-FCA-2019-MJT|fiat;alfa;jeep|MJ16;MJ13;MJ23|500X;Tipo;Renegade;Compass;Ducato|1;2;3|Bulletin MultiJet courroie|2019-05|Distribution|modérée|Échéances courroie 1.3/1.6/2.3.|Courroie, galets, pompe à eau, 5W-30 C2.|Distribution",
    "TSB-FCA-2018-TA|fiat;abarth|TJET|Panda;500;595;695;124 Spider|1;3|Bulletin MultiAir huile 5W-40 C3|2018-03|Moteur|majeure|Module MultiAir très sensible à l'huile.|5W-40 C3 exclusivement, vidange 15000 km.|Moteur",
    "TSB-NSN-2022-CVT|nissan;infiniti|HR13;KR20|Qashqai J11;Qashqai J12;X-Trail T32;Juke II;QX50|2;3;4;1|Bulletin CVT et VC-Turbo|2022-05|Transmission|majeure|Patinage CVT et cognement VC-Turbo.|NS-3 60000 km, huile spec VC-Turbo, analyse.|Transmission",
    "TSB-SUB-2022-CVT|subaru|FB20;FB25|Impreza V;XV II;Crosstrek III;Forester V;Outback VI|2;3;5;6|Bulletin CVT Lineartronic|2022-02|Transmission|modérée|À-coups et patinage si huile dégradée.|Vidange CVT 60000 km, apprentissages.|Transmission",
    "TSB-CN-2025-OTA|byd;mg;chery;geely;zeekr;xpeng;nio;leapmotor;ora;haval;hongqi;xiaomi|LPEV;XPEV;NIOEV;SEAE;EMG;EBY;HQE;XIAE|C10;ORA 03;G6;ET5;EX5;MG4;Seal;Zeekr X;Tiggo 7;H6;E-HS9;SU7|1|Bulletin VE Chine OTA et 12V|2025-02|Logiciel|mineure|Écrans figés et 12V déchargée après OTA.|Dernière version, 12V AGM, maintien de charge.|Logiciel",
    "TSB-ALL-2024-ADAS|peugeot;vw;bmw;mercedes;hyundai;toyota;renault;ford;volvo;audi;skoda|EB2;EA211;B48;M254;G4FP;EGMP;APP310;APP550;ZR;FOX;B4204T|3008;5008;Golf;Série 3;Classe C;Tucson;Ioniq 5;ID.3;Elroq;Enyaq;Corolla;Clio V;Focus IV;XC60 II;A3 8Y|2;3;4;1;12;5;7;8|Bulletin calibration ADAS après vitrage|2024-06|ADAS|modérée|ACC et maintien de voie indisponibles après pare-brise.|Calibration statique et dynamique caméra, radar.|ADAS",
    "TSB-ALL-2023-EPB|peugeot;citroen;vw;bmw;mercedes;hyundai;dodge|EB2;DV5;EA211;B48;M254;G4FP;HEMI|3008;5008;C5;Golf;Passat;Série 3;Classe C;Tucson;Durango|2;3;4|Bulletin frein de parking électrique|2023-09|Freinage|modérée|Blocage EPB et actionneur fatigué.|Actionneur remplacé, dépose valise, calibration.|Freinage",
    "TSB-ALL-2022-12V|peugeot;renault;vw;bmw;mercedes;hyundai;ford;fiat;skoda|EB2;DV5;EA211;B48;M254;G4FP;FOX|208;3008;C3;Clio;Golf;Série 3;Classe C;Tucson;Fiesta;Panda;Octavia|1;2;3;4|Bulletin batterie 12V Stop and Start|2022-10|Batterie 12V|modérée|Non prêt et voyants par AGM/EFB usée.|AGM/EFB, alternateur, reset BSI, DC-DC.|Batterie 12V",
    "TSB-ALL-2025-SCR|peugeot;vw;mercedes;bmw;ford;landrover;mazda;toyota;fiat;kia;mitsubishi;nissan;ram;chevrolet|DV5;DW10;EA288;OM654;B47;PANTHER;AJ200D;SH;GD;MJ16;D4HB;4N15;CTD|3008;508;Tiguan;Classe C;Série 3;Transit;Defender;CX-5;Hilux;Ducato;Sorento;L200;Navara;Silverado|2;3;4;5|Bulletin AdBlue SCR cristallisation|2025-06|Antipollution|modérée|Countdown et cristallisation de l'urée.|Réservoir-pompe, injecteur, sondes NOx, reset SCR.|Antipollution",
    "TSB-ALL-2025-DPF|peugeot;vw;mercedes;bmw;ford;landrover;mazda;toyota;fiat;kia;mitsubishi;nissan;ram;chevrolet|DV5;DW10;EA288;OM654;B47;PANTHER;AJ200D;SH;GD;MJ16;D4HB;4N15;CTD|3008;508;Tiguan;Classe C;Série 3;Transit;Defender;CX-5;Hilux;Ducato;Sorento;L200;Navara;Silverado|2;3;4;5|Bulletin FAP colmatage urbain|2025-07|Antipollution|modérée|Régénérations incomplètes et dilution en urbain.|Régénération forcée, nettoyage ou remplacement FAP, vidange.|Antipollution",
    "TSB-GEN-2024-HV|hyundai;kia;genesis|EGMP|Ioniq 5;Ioniq 6;EV6;EV9;GV60|1|Bulletin préconditionnement hiver|2024-12|Batterie HV|info|Charge DC lente par temps froid.|Préconditionnement via navigation vers borne, BMS.|Batterie HV"
  ];

  /* clé|familles|carburant|base km|mois|huile|litres|distribution|km dist|mois dist|opérations|contrôles|fluides */
  var SVC = [
    "def|*|*|20000|12|5W-30 ACEA C3|4.5|Selon constructeur|150000|72|Vidange huile + filtre^20000^12;Filtre habitacle^20000^12;Filtre à air^40000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Courroie accessoires^120000^72;Contrôle plaquettes et disques^20000^12;Contrôle trains et géométrie^40000^24;Contrôle éclairage et ADAS^20000^12;Contrôle pneumatiques^10000^6;Rotation pneumatiques^10000^6|Niveau huile;Niveau LDR;Liquide de freins;Pression pneus;Plaquettes;Jeux direction;Fuites;Voyants valise;Éclairage|DOT4;G12 OAT;120;2.4;2.4;R1234yf;AGM 70Ah",
    "ess|*|e|20000|12|0W-20 API SP|4.2|Chaîne|0|0|Vidange huile + filtre^20000^12;Filtre habitacle^20000^12;Filtre à air^40000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Nettoyage papillon^60000^0;Contrôle décanteur^80000^0;Contrôle plaquettes et disques^20000^12;Contrôle trains^40000^24;Contrôle catalyseur et sondes^60000^0;Contrôle pneumatiques^10000^6|Niveau huile;Niveau LDR;Dilution essence;Pression pneus;Plaquettes;Jeux direction;Fuites;Voyants|DOT4;G12 OAT;115;2.4;2.4;R1234yf;EFB 60Ah",
    "die|*|d|20000|12|5W-30 ACEA C3|5.0|Selon constructeur|150000|72|Vidange huile + filtre^20000^12;Filtre gazole^40000^48;Filtre habitacle^20000^12;Filtre à air^40000^48;Appoint AdBlue^10000^6;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Nettoyage EGR^60000^0;Contrôle régénération FAP^40000^0;Contrôle injecteurs^80000^0;Bougies de préchauffage^80000^0;Contrôle plaquettes^20000^12;Contrôle trains^40000^24;Contrôle turbo^60000^0;Contrôle pneumatiques^10000^6|Niveau huile;Repère X dilution;Niveau LDR;AdBlue;Pression pneus;Plaquettes;Fuites gazole;Voyants antipollution;Bruit turbo|DOT4;G12 OAT;125;2.5;2.5;R1234yf;AGM 80Ah",
    "hyb|*|h|15000|12|0W-16 API SP|4.2|Chaîne|0|0|Vidange huile + filtre^15000^12;Filtre batterie HV^30000^24;Filtre habitacle^15000^12;Filtre à air^40000^48;Bougies iridium^100000^0;Liquide de freins^0^24;LDR moteur et inverter^150000^120;Bilan santé HV^15000^12;Contrôle plaquettes^15000^12;Contrôle trains^40000^24;Contrôle pneumatiques^10000^6|Niveau huile;LDR inverter;Ventilation HV;Pression pneus;Plaquettes;Corrosion disques;Voyants hybridation|DOT4;SLLC;103;2.4;2.4;R1234yf;AGM 60Ah",
    "phe|*|p|15000|12|0W-20 API SP|4.5|Chaîne|0|0|Vidange huile + filtre^15000^12;Filtre habitacle^15000^12;Filtre à air^40000^48;Bougies^60000^48;Liquide de freins^0^24;LDR moteur et HV^120000^72;Bilan HV et OBC^15000^12;Contrôle câble T2^20000^12;Contrôle plaquettes^15000^12;Contrôle trains^40000^24;Contrôle pneumatiques^10000^6|Niveau huile;Niveau LDR;Charge AC et DC;Câble T2;Pression pneus;Corrosion disques;Voyants HV;Batterie 12V|DOT4;LDR spec;125;2.5;2.5;R1234yf;AGM 70Ah",
    "ele|*|b|20000|24|Sans objet|0|Réducteur|150000|0|Filtre habitacle^20000^24;Liquide de freins^0^24;Huile réducteur^150000^0;LDR batterie HV^120000^72;Test batterie 12V^30000^24;Bilan SOH batterie HV^15000^12;Contrôle freins et corrosion^15000^12;Contrôle trains^40000^24;Rotation pneumatiques^10000^6;Contrôle câble T2^20000^12;Contrôle pompe à chaleur^40000^24;Mise à jour logiciel BMS^20000^12|Batterie 12V;LDR batterie;SOH HV;Corrosion disques;Pression pneus;Usure pneus;Charge AC et DC;Fuites circuit batterie;Voyants HV|DOT4 LV;LDR batterie spec;130;2.6;2.6;R1234yf;AGM 12V",
    "EB2|EB2;EB2G3|e|20000|12|0W-20 PSA B71 2010|3.2|Courroie humide bain d'huile|100000|72|Vidange huile + filtre^20000^12;Contrôle visuel courroie humide^20000^12;Contrôle crépine pompe à huile^40000^12;Courroie + crépine^100000^72;Filtre habitacle^20000^12;Filtre à air^40000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Boîtier eau et thermostat^90000^0;Contrôle consommation d'huile^10000^6;Contrôle plaquettes^20000^12;Contrôle trains et biellettes^40000^24|Niveau huile;Consommation d'huile;Niveau LDR;État courroie;Débris carter;Pression huile;Pression pneus;Plaquettes;Biellettes|DOT4;G30 PSA;110;2.4;2.4;R1234yf;AGM 60Ah",
    "DV5|DV5;DV6;DW10|d|25000|12|0W-30 PSA B71 2312|3.9|Courroie + chaîne AAC|150000|120|Vidange huile + filtre^25000^12;Contrôle chaîne AAC 7 mm^60000^0;Kit chaîne AAC 8 mm renforcé^100000^0;Courroie distribution + pompe à eau^150000^120;Filtre gazole^40000^48;Filtre habitacle^25000^12;Filtre à air^40000^48;Appoint AdBlue^10000^6;Réservoir pompe AdBlue^60000^0;Contrôle sondes NOx^60000^0;Nettoyage EGR^60000^0;Contrôle régénération FAP^40000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Contrôle turbo géométrie^70000^0;Contrôle injecteurs^80000^0;Contrôle plaquettes^25000^12;Pompe à vide freinage^60000^0|Niveau huile;Niveau LDR;AdBlue;Bruit chaîne AAC;Countdown SCR;Pression pneus;Plaquettes;Assistance freinage|DOT4;G30 PSA;110;2.4;2.4;R1234yf;AGM 70Ah",
    "K9K|K9K;M9R|d|15000|12|5W-30 RN17|4.5|Courroie de distribution|150000|72|Vidange huile + filtre^15000^12;Courroie + galets + pompe à eau^150000^72;Filtre gazole^30000^24;Filtre à air^30000^24;Filtre habitacle^15000^12;Écoute coussinets de bielles^120000^0;Analyse huile limaille^60000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Contrôle alimentation huile turbo^60000^0;Contrôle injecteurs débit retour^80000^0;Appoint AdBlue si SCR^10000^6;Contrôle plaquettes^15000^12|Niveau huile;Limaille;Niveau LDR;Bruit coussinets;Pression pneus;Plaquettes;Fuites|DOT4;Glaceol RX D;110;2.4;2.4;R1234yf;AGM 70Ah",
    "VAG|EA211;EA111;EA888;EA113;EA288;EA189|e|15000|12|0W-20 VW 508 00|4.0|Courroie ou chaîne selon code|210000|0|Vidange huile + filtre^15000^12;Contrôle courroie distribution^90000^0;Courroie + galets + pompe à eau^210000^0;Module pompe à eau thermostat^90000^0;Filtre habitacle^30000^24;Filtre à air^60000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Vidange DSG7 DQ200^60000^0;Nettoyage papillon^60000^0;Contrôle consommation d'huile^10000^6;Contrôle plaquettes^15000^12|Niveau huile;Niveau LDR;Fuite module eau;Pression pneus;Plaquettes;À-coups DSG|DOT4;G12evo;120;2.4;2.4;R1234yf;AGM 70Ah",
    "MEB|APP310;APP550|b|20000|24|Sans objet|0|Réducteur|150000|0|Filtre habitacle^20000^24;Liquide de freins^0^24;Test batterie 12V^30000^24;Bilan SOH et préconditionnement^15000^12;LDR batterie HV^120000^72;Huile réducteur^150000^0;Contrôle freins et corrosion^15000^12;Rotation pneumatiques^10000^6;Contrôle câble T2 et prise CCS^20000^12;Mise à jour logicielle MEB^20000^12;Contrôle pompe à chaleur^40000^24|Batterie 12V;SOH HV;Charge AC et DC;Préconditionnement;Corrosion disques;Pression pneus;Fuites circuit batterie|DOT4 LV;LDR batterie spec;125;2.5;2.5;R1234yf;AGM 12V",
    "BMW|B48;B38;B58;S58;B47;N47;B57|e|15000|12|0W-20 BMW LL-17FE+|5.25|Chaîne de distribution|0|0|Vidange huile + filtre^15000^12;Filtre habitacle^25000^24;Filtre à air^60000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Vidange ZF8^100000^0;Courroie accessoires^120000^72;Contrôle consommation d'huile^10000^6;Bilan HV si PHEV^15000^12;Contrôle refroidisseur huile^80000^0;Contrôle plaquettes^15000^12|Niveau huile;Niveau LDR;Pression pneus;Plaquettes;Charge AC;Fuites|DOT4 LV;BMW HT-12;140;2.5;2.7;R1234yf;AGM 80Ah",
    "MB|OM654;OM651;OM656;M254;M256;M260;M282|d|20000|12|5W-30 MB 229.52|6.0|Chaîne de distribution|0|0|Vidange huile + filtre^20000^12;Filtre gazole^60000^48;Filtre à air^60000^48;Filtre habitacle^25000^24;Appoint AdBlue^10000^6;Diagnostic sondes NOx^60000^0;Nettoyage EGR^60000^0;Contrôle régénération FAP^40000^0;Vidange 9G-Tronic^100000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Codage injecteurs SCN^80000^0;Chaîne côté volant moteur^120000^0;Contrôle plaquettes^20000^12|Niveau huile;Niveau LDR;AdBlue;Countdown;Bruit chaîne;Pression pneus;Plaquettes|DOT4+;MB 331.0;140;2.6;2.6;R1234yf;AGM 95Ah",
    "HK|G4FP;G4FT;G4FTP;G4LE;G4LF;G4LD;G3LC;G4LA;D4FB;D4HB|e|15000|12|0W-20 API SP C2|4.0|Chaîne de distribution|0|0|Vidange huile + filtre^15000^12;Filtre habitacle^15000^12;Filtre à air^40000^48;Bougies^60000^48;Décalaminage GDi^60000^48;Vidange DCT7 ou DCT8^60000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Bilan HV si hybridé^15000^12;Contrôle cliquetis KSDS^40000^0;Contrôle plaquettes^15000^12;Contrôle trains^40000^24|Niveau huile;Niveau LDR;Cliquetis moteur;À-coups DCT;Pression pneus;Plaquettes|DOT4;Hyundai LLC;110;2.4;2.4;R1234yf;AGM 60Ah",
    "EGMP|EGMP;EVK|b|20000|24|Sans objet|0|Réducteur|150000|0|Filtre habitacle^20000^24;Bilan SOH et ICCU^15000^12;Contrôle DTC ICCU campagne^15000^12;Liquide de freins^0^24;Test batterie 12V^30000^24;LDR batterie HV^120000^72;Huile réducteur^150000^0;Contrôle freins et corrosion^15000^12;Rotation pneumatiques^10000^6;Contrôle pompe à chaleur^40000^24;Mise à jour BMS OTA^20000^12|Batterie 12V;DTC ICCU;SOH HV;Charge AC et DC;Corrosion disques;Chauffage hiver|DOT4;LDR spec;120;2.5;2.5;R1234yf;AGM 70Ah",
    "TYT|ZR;ZR2;A25A;A25AP;M15A|h|15000|12|0W-16 API SP|4.2|Chaîne de distribution|0|0|Vidange huile + filtre^15000^12;Filtre batterie HV^30000^24;Bilan santé HV^15000^12;Filtre habitacle^15000^12;Filtre à air^40000^48;Bougies iridium^100000^0;Liquide de freins^0^24;LDR moteur et inverter^150000^120;Contrôle plaquettes et corrosion^15000^12;Contrôle trains^40000^24;Rotation pneumatiques^10000^6;Câble T2 si PHEV^20000^12|Niveau huile;LDR inverter;Ventilation HV;SOH;Pression pneus;Corrosion disques|DOT4;Toyota SLLC;103;2.4;2.4;R1234yf;AGM 60Ah",
    "JLR|AJ200D;AJ200P;AJ300;AJV8;AJ150P3|d|16000|12|0W-20 STJLR.03.5006|6.0|Chaîne ou courroie humide|100000|72|Vidange huile + filtre^16000^12;Contrôle chaîne Ingenium^60000^0;Kit chaîne révisé^100000^0;Filtre gazole^60000^48;Filtre à air^60000^48;Filtre habitacle^20000^12;Appoint AdBlue^10000^6;Vidange ZF8^100000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Contrôle suspension pneumatique^60000^0;Contrôle injecteurs^80000^0;Contrôle plaquettes^16000^12|Niveau huile;Niveau LDR;Bruit chaîne;AdBlue;Suspension pneumatique;Pression pneus|DOT4;JLR STJLR;150;2.6;2.8;R1234yf;AGM 95Ah",
    "USV8|HEMI;HEMIHC;CTD;L87;LT1;COYOTE;PENTA|e|12000|12|0W-20 dexos1 Gen3|7.6|Chaîne de distribution|0|0|Vidange huile + filtre^12000^12;Bougies^60000^48;Filtre habitacle^20000^12;Filtre à air^40000^24;Contrôle poussoirs AFM DFM^60000^0;Vidange boîte automatique^80000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Filtre gazole si Duramax^40000^24;Appoint DEF si diesel^10000^6;Contrôle plaquettes^12000^12|Niveau huile;Consommation;Claquement AFM;Niveau LDR;Pression pneus;Plaquettes|DOT4;DEX-COOL;150;2.4;2.6;R1234yf;AGM 80Ah",
    "CNE|EBY;EMG;SEAE;XPEV;NIOEV;LPEV;GWMEV;HQE;XIAE;VFE;TOGGE;PROTE|b|20000|24|Sans objet|0|Réducteur|150000|0|Filtre habitacle^20000^24;Bilan SOH HV^15000^12;Liquide de freins^0^24;Test batterie 12V^30000^24;LDR batterie HV^120000^72;Huile réducteur^150000^0;Contrôle freins et corrosion^15000^12;Rotation pneumatiques^10000^6;Mise à jour OTA^20000^12;Contrôle pompe à chaleur^40000^24|Batterie 12V;SOH;OTA;Corrosion disques;Pression pneus;Charge AC et DC|DOT4;Spec constructeur;120;2.5;2.5;R1234yf;AGM 60Ah",
    "CNP|DMI;GWMPHEV;LIREV|p|10000|12|0W-20 API SP|4.5|Chaîne de distribution|0|0|Vidange huile + filtre^10000^12;Filtre habitacle^10000^12;Filtre à air^20000^24;Bougies^60000^48;Vidange DHT^60000^0;Bilan HV et OBC^15000^12;Liquide de freins^0^24;LDR moteur et HV^120000^72;Contrôle freins^15000^12;Rotation pneumatiques^10000^6|Niveau huile;Niveau LDR;Charge AC et DC;SOH;À-coups DHT;Pression pneus|DOT4;Spec constructeur;120;2.5;2.5;R1234yf;AGM 70Ah"
  ];

  var FORFAITS = [
    ["Vidange", 130], ["Filtre habitacle", 45], ["Filtre à air", 55], ["Filtre gazole", 95],
    ["Bougies de préchauffage", 260], ["Bougies iridium", 190], ["Bougies", 150],
    ["Liquide de freins", 95], ["Liquide de refroidissement", 130], ["LDR", 160],
    ["Courroie distribution", 780], ["Courroie + crépine", 950], ["Courroie + galets", 820],
    ["Courroie accessoires", 220], ["Kit chaîne", 1450], ["Chaîne côté volant", 1600],
    ["Module pompe à eau", 480], ["Boîtier eau", 420], ["Pompe à vide", 320],
    ["Réservoir pompe AdBlue", 1250], ["Appoint AdBlue", 45], ["Sondes NOx", 620],
    ["Nettoyage EGR", 240], ["Nettoyage papillon", 130], ["régénération FAP", 180],
    ["Décalaminage", 220], ["Injecteurs", 780], ["Codage injecteurs", 260], ["turbo", 1350],
    ["Vidange DSG", 390], ["Vidange DCT", 390], ["Vidange ZF8", 420], ["Vidange 9G", 430],
    ["Vidange boîte", 380], ["Vidange DHT", 340], ["Huile réducteur", 240],
    ["Test batterie 12V", 60], ["Bilan SOH", 120], ["Bilan santé HV", 120], ["Bilan HV", 140],
    ["Filtre batterie HV", 90], ["Mise à jour", 90], ["Diagnostic", 90], ["Contrôle", 0],
    ["Rotation pneumatiques", 50], ["Analyse huile", 110], ["Écoute coussinets", 90],
    ["Pompe à chaleur", 480], ["Câble T2", 60], ["Suspension pneumatique", 620], ["poussoirs", 1900]
  ];

  function nk(s) { return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, ""); }
  function slug(s) { var k = nk(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); return k || "x"; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v, d) { var s = String(v == null ? "" : v).trim(); return s || d; }

  /* ── modèles : lecture du type d'énergie et des familles autorisées ── */
  var models = [], md = {}, MFUEL = {}, MFAM = {};
  BR.forEach(function (b) {
    var bid = b[0];
    md[bid] = [];
    var raw = MD[bid];
    if (!raw) { return; }
    raw.split("|").forEach(function (row) {
      var f = row.split("^");
      var name = txt(f[0], "");
      if (!name || f.length < 6) { return; }
      var y0 = num(f[1], 2006), y1 = num(f[2], 2027);
      if (y0 > y1) { var t = y0; y0 = y1; y1 = t; }
      var seg = Math.min(13, Math.max(0, num(f[3], 2)));
      var ph = Math.min(12, Math.max(1, num(f[4], 1)));
      var fuels = txt(f[5], "e").split(",").map(function (x) { return x.trim(); }).filter(function (x) { return "edhpbg".indexOf(x) > -1; });
      if (!fuels.length) { fuels = ["e"]; }
      var fams = txt(f[6], "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
      var dup = md[bid].some(function (m) { return m[0] === name; });
      if (dup) { return; }
      var id = bid + "-" + slug(name);
      md[bid].push([name, y0, y1, seg, ph]);
      models.push({ id: id, b: bid, n: name, y: [y0, y1], seg: seg, phase: ph, fuels: fuels, fams: fams });
      MFUEL[id] = fuels;
      MFAM[id] = fams;
    });
  });

  /* ── catalogue familles + alias par marque ── */
  var fams = [], ALLOW = {}, FAMFUEL = {};
  FAM.forEach(function (row) {
    var f = row.split("|");
    if (f.length < 10) { return; }
    var code = txt(f[0], "");
    if (!code) { return; }
    var fuel = txt(f[1], "e").trim();
    if ("edhpbg".indexOf(fuel) < 0) { fuel = "e"; }
    var vars = txt(f[4], "").split(",").map(function (v) {
      var p = v.split(":");
      return [num(p[0], 0), num(p[1], 0)];
    }).filter(function (v) { return v[0] > 0 && v[0] <= 3000; });
    if (!vars.length) { return; }
    var brands = txt(f[8], "").split(";").map(nk).filter(Boolean);
    if (!brands.length) { return; }
    var segs = txt(f[9], "*") === "*" ? [] : f[9].split(";").map(function (x) { return num(x, -1); }).filter(function (x) { return x >= 0 && x <= 13; });
    var alias = {};
    txt(f[10], "").split(";").forEach(function (a) {
      var p = a.split(":");
      if (p.length >= 3) { alias[nk(p[0])] = { code: txt(p[1], code), label: txt(p[2], "") }; }
    });
    var rec = { code: code, fuel: fuel, cyl: num(f[2], 0), label: txt(f[3], code), vars: vars, gb: txt(f[5], "BVM6"), y0: num(f[6], 2006), y1: num(f[7], 2027), brands: brands, segs: segs, alias: alias };
    fams.push(rec);
    FAMFUEL[code] = fuel;
    brands.forEach(function (b) { if (!ALLOW[b]) { ALLOW[b] = {}; } ALLOW[b][code] = 1; });
  });

  /* repli neutre par énergie, uniquement si aucune famille réelle ne convient */
  var NEUT = {
    e: { code: "NE16E", fuel: "e", cyl: 1598, label: "1.6 essence", vars: [[110, 150], [130, 160]], gb: "BVM6" },
    d: { code: "NE20D", fuel: "d", cyl: 1998, label: "2.0 diesel", vars: [[140, 320]], gb: "BVM6" },
    h: { code: "NEHY", fuel: "h", cyl: 1798, label: "Hybride", vars: [[140, 200]], gb: "eCVT" },
    p: { code: "NEPH", fuel: "p", cyl: 1598, label: "Plug-in Hybrid", vars: [[220, 350]], gb: "BVA" },
    b: { code: "NEEV", fuel: "b", cyl: 0, label: "Électrique", vars: [[150, 260]], gb: "Réducteur" },
    g: { code: "NEGPL", fuel: "g", cyl: 999, label: "GPL", vars: [[100, 170]], gb: "BVM6" }
  };

  /* ── génération stricte ── */
  function famAllowed(Fc, m) {
    if (Fc.brands.indexOf(nk(m.b)) < 0) { return false; }
    if (m.fuels.indexOf(Fc.fuel) < 0) { return false; }
    if (m.fams.length && m.fams.indexOf(Fc.code) < 0) { return false; }
    if (Fc.segs.length && Fc.segs.indexOf(m.seg) < 0) { return false; }
    var a = Math.max(Fc.y0, m.y[0]), b = Math.min(Fc.y1, m.y[1]);
    return a <= b;
  }
  var me = {};
  models.forEach(function (m) {
    var out = [], seen = {};
    var allowed = fams.filter(function (Fc) { return famAllowed(Fc, m); });
    if (!allowed.length) {
      allowed = fams.filter(function (Fc) {
        if (Fc.brands.indexOf(nk(m.b)) < 0) { return false; }
        if (m.fuels.indexOf(Fc.fuel) < 0) { return false; }
        if (m.fams.length && m.fams.indexOf(Fc.code) < 0) { return false; }
        var a = Math.max(Fc.y0, m.y[0]), b = Math.min(Fc.y1, m.y[1]);
        return a <= b;
      });
    }
    allowed.forEach(function (Fc) {
      var a = Math.max(Fc.y0, m.y[0]), b = Math.min(Fc.y1, m.y[1]);
      var al = Fc.alias[nk(m.b)] || null;
      var ecode = al ? al.code : Fc.code;
      var baseLabel = al && al.label ? al.label : Fc.label;
      Fc.vars.forEach(function (v) {
        var key = ecode + "|" + v[0] + "|" + Fc.gb;
        if (seen[key]) { return; }
        seen[key] = 1;
        out.push([ecode, Fc.code, baseLabel + " " + v[0] + " (" + a + "-" + b + ")", Fc.fuel, Fc.cyl, v[0], v[1], Fc.gb, a, b]);
      });
    });
    if (!out.length) {
      m.fuels.slice(0, 2).forEach(function (fu) {
        var Nb = NEUT[fu] || NEUT.e;
        Nb.vars.forEach(function (v) {
          out.push([Nb.code, Nb.code, Nb.label + " " + v[0] + " (" + m.y[0] + "-" + m.y[1] + ")", Nb.fuel, Nb.cyl, v[0], v[1], Nb.gb, m.y[0], m.y[1]]);
        });
      });
    }
    out.sort(function (a, b) { return a[5] - b[5]; });
    me[m.id] = out.slice(0, 12);
  });

  /* ── auto-contrôle : aucune motorisation hors énergies / familles / années ── */
  var stripped = 0, fixedYears = 0;
  models.forEach(function (m) {
    var list = A(me[m.id]);
    me[m.id] = list.filter(function (e) {
      var okFuel = m.fuels.indexOf(e[3]) > -1;
      var okFam = !m.fams.length || m.fams.indexOf(e[1]) > -1 || String(e[1]).indexOf("NE") === 0;
      if (!okFuel || !okFam) { stripped++; return false; }
      var a = Math.max(e[8], m.y[0]), b = Math.min(e[9], m.y[1]);
      if (a > b) { stripped++; return false; }
      if (a !== e[8] || b !== e[9]) { e[8] = a; e[9] = b; e[2] = e[2].replace(/\(\d{4}-\d{4}\)/, "(" + a + "-" + b + ")"); fixedYears++; }
      return true;
    });
    if (!me[m.id].length) {
      var fu = m.fuels[0];
      var Nb = NEUT[fu] || NEUT.e;
      var v0 = Nb.vars[0];
      me[m.id] = [[Nb.code, Nb.code, Nb.label + " " + v0[0] + " (" + m.y[0] + "-" + m.y[1] + ")", Nb.fuel, Nb.cyl, v0[0], v0[1], Nb.gb, m.y[0], m.y[1]]];
    }
  });

  /* ── pannes et TSB : re-périmétrage par énergie ── */
  function faultFuels(list) {
    var set = {}, any = false;
    A(list).forEach(function (c) {
      var f = FAMFUEL[txt(c, "")];
      if (f) { set[f] = 1; any = true; }
    });
    return any ? set : null;
  }
  function compatible(token, fset) {
    var t = nk(token);
    if (!t || t === "*") { return true; }
    for (var i = 0; i < models.length; i++) {
      var m = models[i];
      if (nk(m.n).indexOf(t) < 0) { continue; }
      for (var j = 0; j < m.fuels.length; j++) { if (fset[m.fuels[j]]) { return true; } }
    }
    return false;
  }
  var scopeDropped = 0;
  function scope(list) {
    var out = [];
    A(list).forEach(function (row) {
      var fset = faultFuels(String(row[1] || "").split(";"));
      if (fset) {
        var kept = String(row[2] || "").split(";").filter(function (t) {
          var ok = compatible(t, fset);
          if (!ok) { scopeDropped++; }
          return ok;
        });
        row[2] = kept.join(";");
      }
      out.push(row);
    });
    return out;
  }
  var ft = scope(FT.map(function (r) { return r.split("|"); }));
  var ts = scope(TS.map(function (r) { return r.split("|"); }));

  var svc = SVC.map(function (r) {
    var f = r.split("|");
    return {
      key: txt(f[0], "def"),
      fams: txt(f[1], "*") === "*" ? ["*"] : f[1].split(";").filter(Boolean),
      fuel: txt(f[2], "*").trim(),
      base: Math.max(5000, num(f[3], 20000)),
      months: Math.max(6, num(f[4], 12)),
      oil: [txt(f[5], "5W-30"), num(f[6], 4)],
      dist: [txt(f[7], "Selon constructeur"), num(f[8], 0), num(f[9], 0)],
      items: txt(f[10], "").split(";").map(function (x) {
        var p = x.split("^");
        return [txt(p[0], ""), num(p[1], 0), num(p[2], 0)];
      }).filter(function (x) { return x[0]; }),
      controls: txt(f[11], "Niveau huile;Pression pneus").split(";").filter(Boolean),
      fluids: txt(f[12], "DOT4;G12;120;2.4;2.4;R1234yf;AGM").split(";").concat(["—", "—", "—", "—", "—", "—", "—"]).slice(0, 7)
    };
  }).filter(function (s) { return s.items.length && s.controls.length; });

  var MF = {};
  models.forEach(function (m) { MF[m.id] = { fuels: m.fuels, fams: m.fams, y: m.y }; });

  window.MD_RAW = {
    br: BR, md: md, me: me, ft: ft, ts: ts, svc: svc, segs: SEGS, forfaits: FORFAITS,
    allow: ALLOW, famFuel: FAMFUEL, modelFuel: MFUEL, modelFam: MFAM, modelSpec: MF
  };
  window.MD_STRICT = { allow: ALLOW, famFuel: FAMFUEL, modelSpec: MF, stripped: stripped, fixedYears: fixedYears, scopeDropped: scopeDropped, famCount: fams.length };
  window.__S.data = true;
})();

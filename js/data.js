/* MECADATA-BY-KEVIN — base technique.
   Marques, modèles 2006→2027, motorisations réelles par famille et par année,
   pannes (origine / conséquences / remise en état), rappels, TSB,
   gabarits d'entretien jusqu'à 200 000 km. */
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

  var MD = {
    renault:"Clio III^2006^2014^0^3|Clio IV^2012^2020^0^4|Clio V^2019^2027^0^5|Twingo II^2007^2014^1^2|Twingo III^2014^2026^1^3|Mégane II^2006^2009^2^2|Mégane III^2008^2016^2^3|Mégane IV^2016^2024^2^4|Mégane E-Tech^2022^2027^2^6|Scénic III^2009^2016^12^3|Scénic IV^2016^2022^12^4|Laguna III^2007^2015^5^3|Talisman^2015^2022^5^2|Captur I^2013^2019^3^1|Captur II^2019^2027^3^2|Kadjar^2015^2022^4^1|Austral^2022^2027^4^1|Arkana^2019^2027^4^1|Koleos II^2016^2024^4^2|Espace IV^2006^2014^12^3|Espace V^2015^2023^12^4|Espace VI^2023^2027^4^6|R5 E-Tech^2024^2027^0^1|Kangoo II^2008^2021^7^2|Kangoo III^2021^2027^7^3|Trafic II^2006^2014^8^2|Trafic III^2014^2027^8^3|Master III^2010^2027^8^3|Zoe^2012^2024^0^2",
    dacia:"Sandero I^2008^2012^0^1|Sandero II^2012^2020^0^2|Sandero III^2020^2027^0^3|Logan I^2006^2012^5^1|Logan II^2012^2020^5^2|Duster I^2010^2017^4^1|Duster II^2017^2024^4^2|Duster III^2024^2027^4^3|Lodgy^2012^2022^12^1|Dokker^2012^2021^7^1|Jogger^2021^2027^6^1|Spring^2021^2027^1^1|Bigster^2025^2027^4^1",
    peugeot:"107^2006^2014^1^1|108^2014^2022^1^2|206+^2009^2013^0^2|207^2006^2014^0^3|208 I^2012^2019^0^1|208 II^2019^2027^0^2|2008 I^2013^2019^3^1|2008 II^2019^2027^3^2|307^2006^2008^2^2|308 I^2007^2013^2^1|308 II^2013^2021^2^2|308 III^2021^2027^2^3|3008 I^2009^2016^4^1|3008 II^2016^2023^4^2|3008 III^2023^2027^4^3|407^2006^2011^5^2|508 I^2010^2018^5^1|508 II^2018^2027^5^2|5008 I^2009^2017^12^1|5008 II^2017^2024^4^2|5008 III^2024^2027^4^3|408^2022^2027^5^1|Rifter^2018^2027^7^1|Partner II^2008^2018^7^2|Partner III^2018^2027^7^3|Expert III^2016^2027^8^3|Boxer III^2014^2027^8^3|RCZ^2010^2015^9^1|iOn^2010^2018^1^1",
    citroen:"C1^2006^2022^1^1|C2^2006^2009^0^1|C3 I^2006^2010^0^2|C3 II^2009^2016^0^3|C3 III^2016^2024^0^3|C3 IV^2024^2027^0^4|C3 Picasso^2009^2017^7^1|C3 Aircross^2017^2027^3^1|C4 I^2006^2010^2^2|C4 II^2010^2018^2^3|C4 III^2020^2027^2^3|C4 Picasso^2006^2022^12^2|C4 Cactus^2014^2020^3^1|C5 II^2008^2017^5^3|C5 X^2021^2027^6^1|C5 Aircross^2017^2027^4^1|C6^2006^2012^5^1|Berlingo II^2008^2018^7^2|Berlingo III^2018^2027^7^3|Jumpy III^2016^2027^8^3|Jumper III^2014^2027^8^3|Ami^2020^2027^1^1|C-Zero^2010^2018^1^1",
    ds:"DS3^2010^2019^0^1|DS3 Crossback^2018^2027^3^1|DS4^2011^2018^2^1|DS4 II^2021^2027^2^2|DS5^2011^2018^5^1|DS7 Crossback^2017^2027^4^1|DS9^2020^2027^5^1|DS N8^2025^2027^5^1",
    alpine:"A110 II^2017^2027^9^2|A290^2024^2027^0^1|A390^2025^2027^4^1",
    vw:"Polo IV^2006^2009^0^4|Polo V^2009^2017^0^5|Polo VI^2017^2027^0^6|Up!^2011^2023^1^1|Golf V^2006^2009^2^5|Golf VI^2008^2013^2^6|Golf VII^2012^2020^2^7|Golf VIII^2019^2027^2^8|Passat B6^2006^2010^5^6|Passat B7^2010^2015^5^7|Passat B8^2014^2023^5^8|Passat B9^2024^2027^6^9|Arteon^2017^2024^5^1|T-Cross^2018^2027^3^1|T-Roc^2017^2027^3^1|Taigo^2021^2027^3^1|Tiguan I^2007^2016^4^1|Tiguan II^2016^2024^4^2|Tiguan III^2024^2027^4^3|Touareg II^2010^2018^4^2|Touareg III^2018^2027^4^3|Touran^2006^2027^12^1|Sharan^2010^2022^12^2|Caddy IV^2015^2020^7^4|Caddy V^2020^2027^7^5|Transporter T5^2006^2015^8^5|Transporter T6^2015^2024^8^6|ID.3^2019^2027^2^1|ID.4^2020^2027^4^1|ID.5^2021^2027^4^1|ID.7^2023^2027^5^1|ID.Buzz^2022^2027^12^1|Scirocco^2008^2017^9^1|Amarok^2010^2027^13^1",
    audi:"A1^2010^2027^0^1|A3 8P^2006^2013^2^2|A3 8V^2012^2020^2^3|A3 8Y^2020^2027^2^4|A4 B8^2008^2016^5^8|A4 B9^2015^2025^5^9|A5^2007^2027^9^1|A6 C7^2011^2018^5^4|A6 C8^2018^2027^5^5|A7^2010^2027^5^1|A8^2010^2027^5^3|Q2^2016^2027^3^1|Q3^2011^2027^4^1|Q4 e-tron^2021^2027^4^1|Q5^2008^2027^4^2|Q6 e-tron^2024^2027^4^1|Q7^2006^2027^4^2|Q8^2018^2027^4^1|e-tron GT^2021^2027^5^1|TT^2006^2023^9^2|R8^2006^2024^11^2",
    skoda:"Fabia II^2007^2014^0^2|Fabia III^2014^2021^0^3|Fabia IV^2021^2027^0^4|Rapid^2012^2019^5^1|Scala^2019^2027^2^1|Octavia II^2006^2013^2^2|Octavia III^2013^2020^2^3|Octavia IV^2019^2027^2^4|Kamiq^2019^2027^3^1|Karoq^2017^2027^4^1|Kodiaq^2016^2027^4^2|Superb II^2008^2015^5^2|Superb III^2015^2024^5^3|Superb IV^2024^2027^5^4|Enyaq^2020^2027^4^1|Elroq^2024^2027^4^1",
    seat:"Ibiza IV^2008^2017^0^4|Ibiza V^2017^2027^0^5|Arona^2017^2027^3^1|Leon II^2006^2012^2^2|Leon III^2012^2020^2^3|Leon IV^2020^2027^2^4|Ateca^2016^2027^4^1|Tarraco^2018^2027^4^1|Alhambra^2010^2020^12^2",
    cupra:"Leon VZ^2020^2027^2^1|Formentor^2020^2027^4^1|Born^2021^2027^2^1|Tavascan^2024^2027^4^1|Terramar^2024^2027^4^1|Ateca VZ^2018^2024^4^1",
    bmw:"Série 1 E87^2006^2011^2^1|Série 1 F20^2011^2019^2^2|Série 1 F40^2019^2027^2^3|Série 2 F22^2014^2021^9^1|Série 3 E90^2006^2012^5^5|Série 3 F30^2012^2019^5^6|Série 3 G20^2018^2027^5^7|Série 4 G22^2020^2027^9^2|Série 5 E60^2006^2010^5^5|Série 5 F10^2010^2017^5^6|Série 5 G30^2017^2023^5^7|Série 5 G60^2023^2027^5^8|Série 7 G70^2022^2027^5^7|X1 E84^2009^2015^3^1|X1 F48^2015^2022^3^2|X1 U11^2022^2027^3^3|X3 F25^2010^2017^4^2|X3 G01^2017^2024^4^3|X3 G45^2024^2027^4^4|X5 E70^2006^2013^4^2|X5 G05^2018^2027^4^4|X6 G06^2019^2027^4^3|X7^2019^2027^4^2|Z4 G29^2018^2027^10^3|i3^2013^2022^0^1|i4^2021^2027^5^1|iX^2021^2027^4^1|iX1^2022^2027^3^1|M2^2016^2027^9^2|M3 G80^2021^2027^5^6|M4 G82^2021^2027^9^3|M5 F90^2017^2024^5^6",
    mini:"Cooper R56^2006^2014^0^2|Cooper F56^2014^2024^0^3|Cooper J01^2024^2027^0^4|Countryman R60^2010^2017^3^1|Countryman F60^2017^2024^3^2|Countryman U25^2024^2027^4^3|Clubman F54^2015^2024^6^1|Aceman^2024^2027^3^1",
    mercedes:"Classe A W176^2012^2018^2^3|Classe A W177^2018^2027^2^4|Classe B W246^2011^2019^12^2|Classe C W204^2007^2014^5^3|Classe C W205^2014^2021^5^4|Classe C W206^2021^2027^5^5|Classe E W212^2009^2016^5^3|Classe E W213^2016^2023^5^4|Classe E W214^2023^2027^5^6|Classe S W222^2013^2020^5^4|Classe S W223^2020^2027^5^5|CLA C117^2013^2019^5^1|CLA C118^2019^2027^5^2|GLA X156^2013^2020^3^1|GLA H247^2020^2027^3^2|GLB^2019^2027^4^1|GLC X253^2015^2022^4^2|GLC X254^2022^2027^4^3|GLE V167^2018^2027^4^2|GLS X167^2019^2027^4^3|Classe G^2006^2027^4^2|EQA^2021^2027^3^1|EQB^2021^2027^4^1|EQC^2019^2025^4^1|EQE^2022^2027^5^1|EQS^2021^2027^5^1|Citan^2012^2027^7^1|Vito W447^2014^2027^8^3|Sprinter^2006^2027^8^2|AMG GT^2014^2027^11^2",
    smart:"fortwo II^2007^2014^1^2|fortwo III^2014^2024^1^3|forfour II^2014^2021^1^1|#1^2022^2027^3^1|#3^2023^2027^4^1|#5^2024^2027^4^1",
    opel:"Corsa D^2006^2014^0^3|Corsa E^2014^2019^0^4|Corsa F^2019^2027^0^6|Astra H^2006^2010^2^5|Astra J^2009^2015^2^6|Astra K^2015^2021^2^7|Astra L^2021^2027^2^8|Insignia A^2008^2017^5^1|Insignia B^2017^2022^5^2|Mokka A^2012^2019^3^1|Mokka B^2020^2027^3^2|Crossland^2017^2024^3^1|Grandland^2017^2027^4^1|Zafira C^2011^2019^12^3|Combo E^2018^2027^7^5|Vivaro C^2019^2027^8^3|Movano^2010^2027^8^2|Adam^2012^2019^1^1",
    porsche:"Macan I^2014^2024^4^1|Macan Electric^2024^2027^4^2|911 997^2006^2012^11^6|911 991^2011^2019^11^7|911 992^2019^2027^11^8|718 Cayman^2016^2027^9^2|718 Boxster^2016^2027^10^2|Taycan^2019^2027^5^1|Cayenne II^2010^2017^4^2|Cayenne III^2017^2027^4^3|Panamera II^2016^2027^5^2",
    volvo:"XC40^2017^2027^4^1|EX30^2023^2027^3^1|EX40^2024^2027^4^1|XC60 I^2008^2017^4^1|XC60 II^2017^2027^4^2|XC90 II^2015^2027^4^2|EX90^2024^2027^4^1|V40^2012^2019^2^1|V60 II^2018^2027^6^2|V90^2016^2027^6^2|S60 III^2019^2027^5^3|S90^2016^2027^5^2",
    polestar:"Polestar 1^2019^2022^9^1|Polestar 2^2020^2027^5^1|Polestar 3^2024^2027^4^1|Polestar 4^2024^2027^4^1",
    landrover:"Defender L663^2020^2027^4^1|Evoque I^2011^2019^3^1|Evoque II^2019^2027^3^2|Discovery Sport^2015^2027^4^1|Discovery 4^2009^2016^4^4|Discovery 5^2017^2027^4^5|Range Rover IV^2012^2022^4^4|Range Rover V^2022^2027^4^5|Velar^2017^2027^4^1|Sport III^2013^2022^4^3|Sport IV^2022^2027^4^4|Freelander 2^2006^2014^4^2",
    jaguar:"F-Pace^2016^2027^4^1|E-Pace^2017^2024^3^1|I-Pace^2018^2026^4^1|XE^2015^2024^5^1|XF II^2015^2024^5^2|F-Type^2013^2024^11^1",
    fiat:"500 II^2007^2020^1^2|500e^2020^2027^1^4|500X^2014^2024^3^1|500L^2012^2022^12^1|600^2023^2027^3^1|Grande Panda^2024^2027^0^1|Panda III^2011^2024^1^3|Punto^2006^2018^0^3|Tipo II^2015^2027^2^2|Doblo III^2015^2027^7^2|Ducato III^2014^2027^8^3|Talento^2016^2027^8^1|Qubo^2008^2019^7^1",
    abarth:"595^2016^2024^11^1|695^2016^2024^11^1|124 Spider^2016^2020^10^1|500e^2023^2027^11^1|600e^2024^2027^3^1",
    alfa:"Giulia^2016^2027^5^1|Stelvio^2017^2027^4^1|Tonale^2022^2027^4^1|Junior^2024^2027^3^1|Giulietta^2010^2020^2^3|MiTo^2008^2018^0^1|4C^2013^2020^9^1",
    lancia:"Ypsilon III^2011^2024^0^3|Ypsilon IV^2024^2027^0^4|Delta III^2008^2014^2^1",
    ferrari:"458^2009^2015^11^1|488^2015^2020^11^1|F8^2019^2024^11^1|296 GTB^2022^2027^11^1|Roma^2020^2027^9^1|SF90^2019^2027^11^1|Purosangue^2023^2027^4^1|812^2017^2024^11^1",
    lamborghini:"Huracan^2014^2024^11^2|Revuelto^2023^2027^11^1|Urus^2018^2027^4^1|Aventador^2011^2022^11^1",
    maserati:"Grecale^2022^2027^4^1|Levante^2016^2024^4^1|Ghibli III^2013^2024^5^3|MC20^2021^2027^11^1|GranTurismo II^2023^2027^9^2",
    bentley:"Continental GT^2011^2027^9^2|Bentayga^2016^2027^4^2|Flying Spur^2019^2027^5^2",
    aston:"DB11^2016^2027^9^2|Vantage^2018^2027^11^2|DBX^2020^2027^4^2|DB12^2023^2027^9^1",
    mclaren:"720S^2017^2023^11^2|750S^2023^2027^11^2|Artura^2021^2027^11^1|GT^2019^2027^9^1",
    lotus:"Emira^2022^2027^10^1|Eletre^2023^2027^4^1|Evora^2009^2021^10^2|Exige^2012^2021^10^2",
    ford:"Fiesta VI^2008^2017^0^6|Fiesta VII^2017^2023^0^7|Focus II^2006^2011^2^2|Focus III^2011^2018^2^3|Focus IV^2018^2027^2^4|Puma^2019^2027^3^1|Kuga II^2012^2019^4^2|Kuga III^2019^2027^4^3|EcoSport^2013^2022^3^1|Mondeo IV^2007^2014^5^4|Mondeo V^2014^2022^5^5|S-MAX^2006^2023^12^2|Galaxy^2006^2023^12^2|C-MAX^2010^2019^12^2|Transit Custom^2012^2027^8^2|Transit 2T^2014^2027^8^6|Ranger^2011^2027^13^4|Mustang VI^2015^2024^9^6|Mustang VII^2024^2027^9^7|Mustang Mach-E^2021^2027^4^1|Explorer EV^2024^2027^4^1",
    tesla:"Model S^2012^2027^5^2|Model X^2015^2027^4^2|Model 3^2017^2027^5^1|Model Y^2020^2027^4^1|Cybertruck^2023^2027^13^1",
    jeep:"Renegade^2014^2027^3^1|Compass II^2017^2027^4^2|Cherokee KL^2014^2023^4^3|Wrangler JL^2018^2027^4^4|Grand Cherokee WL^2021^2027^4^5|Avenger^2023^2027^3^1|Gladiator^2019^2027^13^1",
    chevrolet:"Cruze^2009^2019^2^1|Malibu^2012^2024^5^8|Corvette C7^2013^2019^11^7|Corvette C8^2020^2027^11^8|Camaro VI^2016^2024^9^6|Tahoe V^2021^2027^4^5|Silverado^2019^2027^13^4|Bolt EV^2017^2027^2^1|Equinox EV^2024^2027^4^1|Spark^2010^2022^1^3",
    cadillac:"Escalade V^2021^2027^4^5|Lyriq^2023^2027^4^1|CT5^2020^2027^5^1|XT5^2016^2027^4^2",
    gmc:"Sierra 1500^2019^2027^13^5|Yukon^2021^2027^4^5|Hummer EV^2022^2027^13^1|Canyon^2023^2027^13^2",
    ram:"1500 DT^2019^2027^13^5|2500 HD^2019^2027^13^4|ProMaster^2014^2027^8^3",
    dodge:"Charger VII^2015^2023^5^7|Challenger III^2015^2023^9^3|Durango IV^2014^2027^4^4|Hornet^2023^2027^4^1",
    chrysler:"300 II^2011^2023^5^3|Pacifica^2017^2027^12^2|Voyager V^2008^2016^12^4",
    lucid:"Air^2021^2027^5^2|Gravity^2024^2027^4^1",
    rivian:"R1T^2021^2027^13^1|R1S^2022^2027^4^1|R2^2026^2027^4^1",
    toyota:"Aygo I^2006^2014^1^1|Aygo II^2014^2022^1^2|Aygo X^2022^2027^1^3|Yaris II^2006^2011^0^2|Yaris III^2011^2020^0^3|Yaris IV^2020^2027^0^4|Yaris Cross^2021^2027^3^1|Auris I^2007^2012^2^1|Auris II^2012^2019^2^2|Corolla E150^2007^2013^2^10|Corolla E210^2018^2027^2^12|Avensis T270^2009^2018^5^3|Camry XV70^2017^2024^5^8|Camry XV80^2024^2027^5^9|Prius XW30^2009^2015^2^3|Prius XW50^2015^2023^2^4|Prius V^2023^2027^5^5|C-HR I^2016^2023^3^1|C-HR II^2023^2027^3^2|RAV4 XA30^2006^2012^4^3|RAV4 XA40^2012^2018^4^4|RAV4 XA50^2018^2027^4^5|Highlander^2014^2027^4^3|Land Cruiser 150^2009^2024^4^4|Land Cruiser 250^2024^2027^4^5|Hilux VII^2006^2015^13^7|Hilux VIII^2015^2027^13^8|Proace II^2016^2027^8^3|Proace City^2019^2027^7^1|bZ4X^2022^2027^4^1|GR Yaris^2020^2027^0^1|GR86^2022^2027^9^1|Supra A90^2019^2027^11^1|Verso^2009^2018^12^2",
    lexus:"CT 200h^2011^2022^2^1|IS III^2013^2024^5^3|UX^2018^2027^3^1|NX I^2014^2021^4^1|NX II^2021^2027^4^2|RZ^2023^2027^4^1|RX IV^2015^2022^4^4|RX V^2022^2027^4^5|LBX^2023^2027^3^1|ES VII^2018^2027^5^7",
    nissan:"Micra IV^2010^2017^0^4|Micra V^2017^2022^0^5|Note II^2013^2020^12^2|Juke I^2010^2019^3^1|Juke II^2019^2027^3^2|Qashqai J10^2006^2013^4^1|Qashqai J11^2013^2021^4^2|Qashqai J12^2021^2027^4^3|X-Trail T32^2013^2022^4^3|X-Trail T33^2022^2027^4^4|Leaf I^2010^2017^2^1|Leaf II^2017^2026^2^2|Ariya^2022^2027^4^1|Navara NP300^2015^2027^13^3|Pulsar^2014^2018^2^1|370Z^2009^2020^9^4|GT-R R35^2008^2024^11^5",
    infiniti:"Q50^2013^2024^5^1|Q30^2015^2019^2^1|QX30^2016^2019^3^1|QX50^2018^2027^4^2|QX60^2021^2027^4^2|QX70^2013^2017^4^2",
    honda:"Jazz III^2015^2020^0^2|Jazz IV^2020^2027^0^4|Civic VIII^2006^2011^2^8|Civic IX^2012^2017^2^9|Civic X^2017^2022^2^10|Civic XI^2022^2027^2^11|HR-V II^2015^2021^3^2|HR-V III^2021^2027^3^3|CR-V IV^2012^2018^4^4|CR-V V^2018^2023^4^5|CR-V VI^2023^2027^4^6|ZR-V^2023^2027^4^1|e:Ny1^2023^2027^3^1|Type R FK8^2017^2022^11^1|Type R FL5^2023^2027^11^1|NSX II^2016^2022^11^1",
    acura:"Integra^2023^2027^2^5|TLX^2021^2027^5^2|MDX^2021^2027^4^4|RDX^2019^2027^4^3|ZDX^2024^2027^4^1",
    mazda:"Mazda2 III^2014^2027^0^3|Mazda3 III^2013^2019^2^3|Mazda3 IV^2019^2027^2^4|CX-3^2015^2024^3^1|CX-30^2019^2027^3^1|CX-5 I^2012^2017^4^1|CX-5 II^2017^2027^4^2|CX-60^2022^2027^4^1|CX-80^2024^2027^4^1|MX-5 ND^2015^2027^10^4|MX-30^2020^2027^3^1|Mazda6 III^2012^2024^5^3",
    suzuki:"Swift III^2006^2010^0^3|Swift IV^2010^2017^0^4|Swift V^2017^2027^0^5|Ignis^2016^2027^1^2|SX4^2006^2014^3^1|Vitara II^2015^2027^3^2|S-Cross I^2013^2021^4^1|S-Cross II^2021^2027^4^2|Jimny III^2006^2018^3^3|Jimny IV^2018^2027^3^4|Swace^2020^2027^6^1|Across^2020^2027^4^1|Baleno^2015^2027^0^2",
    mitsubishi:"Colt VI^2006^2012^0^2|Space Star^2012^2027^0^2|Lancer X^2007^2017^5^3|ASX I^2010^2023^3^2|ASX II^2023^2027^3^2|Eclipse Cross^2017^2027^4^1|Outlander III^2012^2021^4^3|Outlander IV^2021^2027^4^4|Pajero IV^2006^2021^4^3|L200 V^2015^2019^13^5|L200 VI^2019^2027^13^6|i-MiEV^2009^2020^1^1",
    subaru:"Impreza IV^2011^2016^2^4|Impreza V^2017^2027^2^5|XV I^2012^2017^3^1|XV II^2017^2023^3^2|Crosstrek III^2023^2027^3^3|Forester IV^2012^2018^4^4|Forester V^2018^2024^4^5|Forester VI^2024^2027^4^6|Outback V^2014^2020^6^5|Outback VI^2020^2027^6^6|BRZ II^2021^2027^9^2|WRX^2014^2027^5^3|Solterra^2022^2027^4^1|Levorg^2014^2027^6^1",
    isuzu:"D-Max II^2012^2019^13^2|D-Max III^2019^2027^13^3|MU-X II^2021^2027^4^2",
    daihatsu:"Sirion^2006^2015^0^3|Terios^2006^2018^3^2|Copen^2014^2027^10^2|Rocky^2020^2027^3^1",
    hyundai:"i10 II^2013^2020^1^2|i10 III^2020^2027^1^3|i20 II^2014^2020^0^2|i20 III^2020^2027^0^3|i30 II^2012^2017^2^2|i30 III^2017^2027^2^3|Bayon^2021^2027^3^1|Kona I^2017^2023^3^1|Kona II^2023^2027^3^2|Tucson III^2015^2020^4^3|Tucson IV^2020^2027^4^4|Santa Fe IV^2018^2023^4^4|Santa Fe V^2023^2027^4^5|Ioniq I^2016^2022^2^1|Ioniq 5^2021^2027^2^1|Ioniq 6^2022^2027^5^1|Inster^2024^2027^1^1|Nexo^2018^2027^4^1|i40^2011^2019^5^1",
    kia:"Picanto II^2011^2017^1^2|Picanto III^2017^2027^1^3|Rio III^2011^2017^0^3|Rio IV^2017^2027^0^4|Ceed II^2012^2018^2^2|Ceed III^2018^2027^2^3|XCeed^2019^2027^3^1|Stonic^2017^2027^3^1|Sportage III^2010^2016^4^3|Sportage IV^2016^2021^4^4|Sportage V^2021^2027^4^5|Sorento III^2015^2020^4^3|Sorento IV^2020^2027^4^4|Niro I^2016^2022^4^1|Niro II^2022^2027^4^2|EV6^2021^2027^5^1|EV9^2023^2027^4^1|EV3^2024^2027^3^1|EV4^2024^2027^2^1|Venga^2009^2019^12^1",
    genesis:"GV60^2022^2027^4^1|GV70^2021^2027^4^1|GV80^2020^2027^4^1|G70^2021^2027^5^1|G80^2020^2027^5^1|G90^2022^2027^5^1",
    kgm:"Torres^2022^2027^4^1|Korando IV^2019^2027^4^4|Rexton II^2017^2027^4^2|Musso^2018^2027^13^1|Tivoli^2015^2027^3^1",
    mg:"MG3 II^2011^2024^0^2|MG3 III Hybrid+^2024^2027^0^3|ZS^2017^2027^3^1|ZS EV^2019^2027^3^1|HS^2020^2027^4^1|MG4^2022^2027^2^1|MG5 EV^2020^2027^6^1|Cyberster^2024^2027^10^1|MGS5 EV^2025^2027^4^1|Marvel R^2021^2027^4^1",
    byd:"Atto 3^2022^2027^4^1|Dolphin^2023^2027^0^1|Seal^2023^2027^5^1|Seal U^2024^2027^4^1|Han^2023^2027^5^1|Tang^2023^2027^4^1|Seal 5 DM-i^2025^2027^5^1|Sealion 7^2024^2027^4^1|Song Plus^2021^2027^4^2",
    chery:"Tiggo 4^2023^2027^3^1|Tiggo 7^2023^2027^4^1|Tiggo 8^2023^2027^4^1|Arrizo 8^2023^2027^5^1|Omoda 5^2022^2027^3^2",
    geely:"EX5^2025^2027^4^1|Coolray^2019^2027^3^1|Atlas^2020^2027^4^1|Preface^2021^2027^5^1|Starray^2024^2027^4^1",
    zeekr:"Zeekr X^2024^2027^3^1|Zeekr 001^2023^2027^5^1|Zeekr 7X^2025^2027^4^1|Zeekr 009^2024^2027^12^1",
    xpeng:"G6^2024^2027^4^1|G9^2024^2027^4^1|P7^2023^2027^5^1|P5^2022^2027^5^1",
    nio:"ET5^2022^2027^5^1|EL6^2023^2027^4^1|ET9^2025^2027^5^1|EL7^2023^2027^4^1",
    liauto:"L7^2023^2027^4^1|L8^2022^2027^4^2|L9^2022^2027^4^1|Mega^2024^2027^12^1",
    leapmotor:"T03^2024^2027^1^1|C10^2024^2027^4^1|C01^2023^2027^5^1|B10^2025^2027^3^1",
    ora:"ORA 03^2023^2027^0^1|ORA 07^2024^2027^5^1",
    haval:"Jolion^2021^2027^3^1|H6^2020^2027^4^1|Dargo^2021^2027^4^1|H9^2024^2027^4^2",
    tank:"Tank 300^2021^2027^4^1|Tank 500^2022^2027^4^1",
    hongqi:"E-HS9^2022^2027^4^1|H9^2020^2027^5^1|EH7^2024^2027^5^1|H5^2018^2027^5^3",
    xiaomi:"SU7^2024^2027^5^1|YU7^2025^2027^4^1",
    vinfast:"VF 3^2024^2027^1^1|VF 6^2024^2027^3^1|VF 7^2024^2027^4^1|VF 8^2023^2027^4^1|VF 9^2023^2027^4^1",
    togg:"T10X^2023^2027^3^1|T10F^2024^2027^5^1",
    lada:"Vesta^2015^2027^5^2|Granta^2011^2027^5^2|Niva Travel^2020^2027^4^2|Largus^2012^2027^7^1|XRAY^2016^2022^3^1",
    tata:"Tiago^2016^2027^0^2|Nexon^2016^2027^3^2|Harrier^2019^2027^4^2|Safari^2021^2027^4^2|Punch^2021^2027^3^1",
    mahindra:"XUV700^2021^2027^4^2|Scorpio^2006^2027^4^4|Thar^2010^2027^4^2|XUV400^2023^2027^3^1",
    perodua:"Myvi^2006^2027^0^4|Bezza^2016^2027^5^2|Ativa^2021^2027^3^1|Axia^2014^2027^1^2",
    proton:"Saga^2006^2027^5^4|Persona^2007^2027^5^3|X50^2020^2027^3^1|X70^2018^2027^4^2|e.MAS 7^2024^2027^4^1"
  };

  /* code|carburant|cylindrée|libellé|ch:Nm,...|boîte|an0|an1|marques|segments */
  var FAM = [
    "TU3|e|1360|1.4 essence|75:120,90:133|BVM5|2006|2016|peugeot;citroen|0;1;2",
    "EB2|e|1199|1.2 PureTech|82:118,110:205,130:230|BVM6|2012|2023|peugeot;citroen;opel;ds|0;1;2;3",
    "EB2G3|h|1199|1.2 Hybrid 48V|100:205,136:230,145:230|e-DCS6|2023|2027|peugeot;citroen;opel;ds;fiat;alfa;jeep;lancia|0;2;3;4;5",
    "DV5|d|1499|1.5 BlueHDi|100:250,110:250,130:300|BVM6 / EAT8|2014|2026|peugeot;citroen;opel;ds;toyota|0;2;3;4;5;7",
    "DV6|d|1560|1.6 HDi / e-HDi|92:230,112:270,115:270|BVM6|2006|2016|peugeot;citroen;ds;ford;volvo;mini|0;2;3;4;5;7",
    "DW10|d|1997|2.0 BlueHDi|140:340,150:370,160:400,180:400|EAT8|2006|2027|peugeot;citroen;opel;ds|4;5;8",
    "EP6|e|1598|1.6 THP / PureTech|150:240,165:240,180:250,200:275,225:300|EAT8|2006|2023|peugeot;citroen;ds;mini|2;4;5;9",
    "EP6P|p|1598|1.6 Plug-in Hybrid|180:360,225:360,300:520|e-EAT8|2019|2027|peugeot;citroen;ds;opel|2;4;5",
    "ZKX|b|0|Électrique e-CMP|136:260,156:260|Réducteur|2019|2027|peugeot;citroen;opel;ds;fiat;jeep|0;1;2;3;7",
    "EM2|b|0|STLA Medium électrique|210:345,230:345,325:511|Réducteur|2023|2027|peugeot;ds|4;5",
    "K4M|e|1598|1.6 16v|105:148,110:155|BVM5|2006|2016|renault;dacia|0;2;5;7;12",
    "H4Dt|e|999|1.0 TCe|90:160,100:170|BVM6|2015|2027|renault;dacia|0;1;3;4;5;6",
    "H4Dg|g|999|1.0 ECO-G|90:160,100:170|BVM6|2019|2027|renault;dacia|0;3;4;5;6",
    "H5Ht|e|1332|1.3 TCe|115:220,140:260,160:270|EDC7|2018|2024|renault;dacia;nissan;mercedes|2;3;4;5",
    "HR12|h|1199|1.2 E-Tech|130:205,145:148,200:205|MMT|2020|2027|renault;dacia|0;2;3;4;6",
    "H4M|h|1598|E-Tech Hybrid|140:148,145:148|MMT|2020|2027|renault;dacia;nissan|0;2;3;4;6",
    "K9K|d|1461|1.5 dCi / Blue dCi|75:180,90:220,95:240,110:260,115:260|BVM6|2006|2023|renault;dacia;nissan;mercedes; Suzuki|0;2;3;4;5;7",
    "M9R|d|1997|2.0 dCi / Blue dCi|150:340,160:360,180:380,200:400|EDC6|2006|2027|renault;nissan;opel|4;5;8;12",
    "6AM|b|0|E-Tech Electric|130:250,170:280,220:300|Réducteur|2022|2027|renault|2;4;7",
    "5AT|b|0|AmpR Electric|95:215,120:225,150:245|Réducteur|2012|2027|renault;alpine;nissan|0;1;3;4",
    "M5Pt|e|1798|1.8 TCe|252:320,280:390,300:400|EDC7|2015|2027|renault;alpine|2;9;11",
    "EA111|e|1390|1.4 TSI|122:200,140:220,160:240|DQ200|2006|2015|vw;audi;skoda;seat|0;2;3;5",
    "EA211|e|1395|1.4 / 1.5 TSI|125:200,130:200,150:250|BVM6 / DQ200|2012|2027|vw;audi;skoda;seat;cupra|0;2;3;4;5;6",
    "EA113|e|1984|2.0 TFSI|200:280,220:300,240:310|DQ250|2006|2015|vw;audi;skoda;seat|2;4;5;9",
    "EA888|e|1984|2.0 TSI|220:350,245:370,265:400,300:400,320:420|DQ381|2013|2027|vw;audi;skoda;seat;cupra;porsche|2;4;5;9;11",
    "EA288|d|1968|2.0 TDI|105:280,115:300,150:340,190:400,204:430|BVM6 / DSG|2006|2027|vw;audi;skoda;seat;cupra|2;3;4;5;6;7;8",
    "EA189|d|1968|2.0 TDI CR|110:280,140:320,170:350|DQ250|2008|2015|vw;audi;skoda;seat|2;4;5",
    "DGEA|p|1395|eHybrid / TSI iV|204:350,245:400,272:400|DQ400|2019|2027|vw;skoda;seat;cupra|2;4;5",
    "APP310|b|0|Électrique MEB|170:310,204:310,231:310|Réducteur|2019|2027|vw;audi;skoda;cupra;seat|2;3;4",
    "APP550|b|0|Électrique MEB+|286:545,299:460,340:560|Réducteur|2024|2027|vw;skoda;cupra|4;5;6;12",
    "B48|e|1998|2.0 TwinPower Turbo|184:300,204:320,258:400|ZF8|2014|2027|bmw;mini;toyota|2;4;5;9;10",
    "B38|e|1499|1.5 TwinPower Turbo|102:180,136:220,140:220|ZF8|2014|2027|bmw;mini|0;2;3;6",
    "B58|e|2998|3.0 TwinPower Turbo|340:450,374:500,381:520|ZF8|2015|2027|bmw;toyota|4;5;9;10",
    "S58|e|2993|3.0 M TwinPower|460:550,480:550,510:650,530:650|ZF8 / DCT|2021|2027|bmw|5;9;11",
    "N47|d|1995|2.0 diesel (N47)|143:320,163:350,184:380|ZF8|2006|2015|bmw;mini|2;3;4;5;6",
    "B47|d|1995|2.0 diesel (B47)|150:350,190:400|ZF8|2014|2027|bmw;mini|2;3;4;5;6",
    "B57|d|2993|3.0 diesel|286:650,320:680,340:700|ZF8|2015|2027|bmw|4;5",
    "B48P|p|1998|Plug-in Hybrid|204:350,292:420|ZF8|2019|2027|bmw|3;4;5",
    "GEN5|b|0|Électrique Gen5|286:400,340:430,408:660,544:795|Réducteur|2013|2027|bmw|0;3;4;5",
    "M282|e|1332|1.3 turbo|100:180,136:200,163:250|7G-DCT|2018|2027|mercedes;renault;dacia|2;3;4;7",
    "M260|e|1991|2.0 turbo|190:300,224:350|9G-Tronic|2018|2027|mercedes|2;3;4",
    "M254|h|1999|2.0 EQ Boost|170:250,204:320,258:400|9G-Tronic|2018|2027|mercedes|2;4;5;6",
    "M256|h|2999|3.0 EQ Boost|367:500,408:520,435:520|9G-Tronic|2017|2027|mercedes|4;5",
    "M254P|p|1999|Plug-in Hybrid|312:550,313:550|9G-Tronic|2021|2027|mercedes|4;5;6",
    "M139|e|1991|2.0 AMG|306:400,381:480,421:500|DCT8|2018|2027|mercedes|2;3;11",
    "OM651|d|2143|2.2 CDI|136:330,170:400,204:500|7G-Tronic|2009|2019|mercedes|2;4;5;8",
    "OM654|d|1950|2.0 diesel|150:320,194:400,265:550|9G-Tronic|2016|2027|mercedes|2;4;5;6;8",
    "OM656|d|2925|3.0 diesel|286:600,330:700|9G-Tronic|2017|2027|mercedes|4;5",
    "EM0055|b|0|Électrique EVA2|190:370,292:565,408:858,626:950|Réducteur|2019|2027|mercedes;smart|3;4;5",
    "FOX|e|998|1.0 EcoBoost|100:170,125:170,140:180,155:190|BVM6|2012|2027|ford|0;2;3",
    "DRAGON|e|1496|1.5 EcoBoost|150:240,182:240|BVA8|2018|2027|ford|2;3;4",
    "DURATEC|e|1596|1.6 Ti-VCT|105:150,125:159|BVM5|2006|2018|ford;volvo|0;2;5",
    "TDCI|d|1560|1.6 TDCi / Duratorq|90:215,110:240,115:270|BVM6|2006|2018|ford;peugeot;citroen;volvo;mazda|2;3;4;5;7",
    "PANTHER|d|1995|2.0 EcoBlue|105:310,130:360,150:370,185:415,205:500|BVA8|2016|2027|ford;vw|4;8;13",
    "DURA25|h|2488|2.5 FHEV|190:200|eCVT|2019|2027|ford|4;12",
    "DURA25P|p|2488|2.5 PHEV|225:200|eCVT|2019|2027|ford|4",
    "COYOTE|e|5038|5.0 V8|450:529,460:529,486:567,500:566|BVM6 / BVA10|2015|2027|ford|9;11",
    "GE1|b|0|Ford Electric|269:430,294:430,351:580,487:860|Réducteur|2021|2027|ford|3;4",
    "TSLALR|b|0|Tesla propulsion / AWD|283:420,299:420,498:660,514:660,670:931|Réducteur|2012|2027|tesla|4;5;13",
    "LT1|e|6162|6.2 V8|453:624,460:624|BVM6 / BVA10|2016|2027|chevrolet|9;11",
    "L87|e|6162|6.2 V8 DFM|420:624|BVA10|2019|2027|chevrolet;cadillac;gmc|4;13",
    "LSY|e|1998|2.0 Turbo|228:350,237:350|BVA9|2016|2027|chevrolet;cadillac;gmc|3;4;5",
    "LZ0|d|2999|3.0 Duramax|277:624,305:671|BVA10|2019|2027|chevrolet;gmc|4;13",
    "ULT|b|0|Ultium|204:360,340:440,500:700,750:1064|Réducteur|2017|2027|chevrolet;cadillac;gmc;acura|2;4;13",
    "HEMI|e|5654|5.7 V8 HEMI|370:529,395:556|BVA8|2006|2027|ram;dodge;chrysler;jeep|4;5;9;13",
    "HEMIHC|e|6166|6.2 V8 supercharged|717:881,807:958|BVA8|2015|2023|dodge|5;9",
    "PENTA|e|3604|3.6 V6 Pentastar|280:347,290:353|BVA8|2014|2027|jeep;ram;chrysler|4;8;12",
    "CTD|d|6690|6.7 Cummins|370:1150,420:1460|BVA6|2019|2027|ram|13",
    "SST|e|2993|3.0 Hurricane|420:635,540:706|BVA8|2022|2027|ram|13",
    "GME4XE|p|1995|4xe Plug-in|380:637|ZF8|2021|2027|jeep|4",
    "FF4XE|p|1332|4xe Plug-in|190:270,240:270|BVA6|2020|2027|jeep|3;4",
    "LUCID|b|0|Lucid électrique|480:900,819:1200,1234:1940|Réducteur|2021|2027|lucid|4;5",
    "RIV|b|0|Rivian électrique|533:830,665:1231,835:1500|Réducteur|2021|2027|rivian|4;13",
    "NZ|e|1496|1.5 VVT-i|110:147|BVM5|2006|2020|toyota|0;3",
    "M15A|h|1490|1.5 Dynamic Force Hybrid|116:120,130:120|eCVT|2020|2027|toyota;mazda|0;1;3",
    "ZR|h|1798|1.8 Hybrid|122:142,140:142|eCVT|2006|2027|toyota;lexus;suzuki|0;2;3;6",
    "ZR2|h|1987|2.0 Hybrid|140:188,180:188,196:188|eCVT|2018|2027|toyota;lexus|2;3;4;5",
    "A25A|h|2487|2.5 Hybrid|218:221,222:221,250:239|eCVT|2018|2027|toyota;lexus|4;5",
    "A25AP|p|2487|2.5 Plug-in Hybrid|306:227,329:227|eCVT|2020|2027|toyota;lexus;suzuki|4",
    "T24A|h|2393|2.4 Turbo Hybrid|279:460,371:550|BVA6|2022|2027|toyota;lexus|4;13",
    "GD|d|2755|2.8 D-4D|150:400,177:450,204:500|BVA6|2015|2027|toyota|4;13",
    "GD2|d|2393|2.4 D-4D|150:400|BVM6|2015|2027|toyota|13",
    "E4TN|b|0|e-TNGA|204:265,218:336,313:435|Réducteur|2022|2027|toyota;lexus;subaru|4",
    "G16E|e|1618|1.6 Turbo GR|261:360,280:390,304:400|BVM6|2020|2027|toyota|0",
    "FA24|e|2387|2.4 Boxer|228:249,234:250|BVM6|2022|2027|subaru;toyota|9",
    "HR13|e|1332|1.3 DIG-T|140:240,158:270|BVM6 / DCT7|2019|2027|nissan;infiniti;renault|3;4",
    "HRA2|e|1197|1.2 DIG-T|115:190|BVM6|2014|2019|nissan|0;3;12",
    "KR15|h|1497|e-Power|190:330,204:330|Réducteur|2021|2027|nissan|4",
    "KR20|e|1997|2.0 VC-Turbo|268:380|CVT|2018|2027|nissan;infiniti|4;5",
    "VR30|e|2997|3.0 V6 biturbo|300:400,405:475|BVA7|2016|2027|nissan;infiniti|5;9;11",
    "VR38|e|3799|3.8 V6 biturbo|570:637,600:652|DCT6|2008|2024|nissan|11",
    "EM57|b|0|Leaf électrique|110:280,150:320,217:340|Réducteur|2010|2026|nissan|2",
    "CMFEV|b|0|Ariya électrique|218:300,306:560,435:600|Réducteur|2022|2027|nissan|4",
    "YS23|d|2298|2.3 dCi|163:403,190:450|BVA7|2015|2027|nissan;renault|13",
    "L15B|e|1498|1.5 VTEC Turbo|182:240,193:243|CVT|2016|2023|honda;acura|2;4",
    "LFB|h|1993|2.0 e:HEV|184:315|eCVT|2018|2027|honda|2;4",
    "LEB|h|1498|1.5 e:HEV|109:253,122:253|eCVT|2015|2027|honda|0;3",
    "K20C|e|1996|2.0 VTEC Turbo|272:400,320:400,329:420|BVM6|2015|2027|honda;acura|2;11",
    "P10A|e|988|1.0 VTEC Turbo|129:200|BVM6|2015|2021|honda|2",
    "PE|e|1998|2.0 Skyactiv-G|120:213,150:213,165:213|BVM6|2012|2027|mazda|0;2;3;4;10",
    "SKX|e|1998|2.0 Skyactiv-X|180:224,186:240|BVM6|2019|2027|mazda|2;3",
    "PY|e|2488|2.5 Skyactiv-G|192:258,194:258|BVA6|2012|2027|mazda|4;5",
    "SH|d|2191|2.2 Skyactiv-D|150:380,175:420,184:445|BVA6|2012|2022|mazda|2;4;5",
    "SKD33|d|3283|3.3 e-Skyactiv D|200:450,254:550|BVA8|2022|2027|mazda|4",
    "PYPHEV|p|2488|2.5 PHEV|327:500|BVA8|2022|2027|mazda|4",
    "K12C|h|1242|1.2 Dualjet Hybrid|83:107,90:120|BVM5|2016|2027|suzuki|0;1",
    "K14C|e|1373|1.4 Boosterjet|140:220|BVM6|2015|2020|suzuki|0;3;4",
    "K14D|h|1373|1.4 Boosterjet 48V|129:235|BVM6|2019|2027|suzuki|3;4",
    "K15C|h|1462|1.5 Dualjet Hybrid|116:138|BVM5|2022|2027|suzuki|3;4",
    "FB20|h|1995|2.0 e-Boxer|150:194,156:196|CVT|2012|2027|subaru|2;3;4",
    "FB25|e|2498|2.5 Boxer|169:252|CVT|2018|2027|subaru|4;6",
    "4B11|e|1998|2.0 MIVEC|150:197|CVT|2007|2023|mitsubishi|3;4",
    "4N15|d|2268|2.2 DI-D|150:400,184:430|BVM6|2015|2027|mitsubishi|13",
    "4B12P|p|2360|2.4 PHEV|224:199,306:450|Réducteur|2012|2027|mitsubishi|4",
    "4JJ3|d|1898|1.9 DDi|164:400|BVA6|2020|2027|isuzu|4;13",
    "G3LC|e|998|1.0 T-GDi|100:172,120:172|BVM6 / DCT7|2017|2027|hyundai;kia|0;1;2;3",
    "G4LA|e|1248|1.2 MPi|84:118|BVM5|2017|2027|hyundai;kia|0;1;3",
    "G4LD|e|1353|1.4 T-GDi|140:242|DCT7|2014|2020|hyundai;kia|2;3",
    "G4LF|e|1482|1.5 T-GDi|160:253|DCT7|2020|2027|hyundai;kia|2;3;4",
    "G4FP|e|1598|1.6 T-GDi|150:250,180:265|DCT7|2020|2027|hyundai;kia;genesis|2;3;4",
    "G4FT|h|1598|1.6 T-GDi Hybrid|215:367,230:350|BVA6|2020|2027|hyundai;kia|4;5",
    "G4FTP|p|1598|1.6 T-GDi Plug-in|253:350,265:350|BVA6|2021|2027|hyundai;kia|4;5",
    "G4KH|e|1998|2.0 T-GDi N|250:353,275:392,280:392|DCT8|2017|2027|hyundai;kia|2;11",
    "G4LE|h|1580|1.6 GDi Hybrid|141:265,183:265|DCT6|2016|2027|hyundai;kia|2;4;5",
    "D4FB|d|1582|1.6 CRDi|110:260,128:260,136:320|BVM6 / DCT7|2012|2024|hyundai;kia|2;3;4",
    "D4HB|d|2199|2.2 CRDi|200:440,202:440|BVA8|2015|2027|hyundai;kia;genesis|4;12",
    "EGMP|b|0|E-GMP 800V|170:350,229:350,325:605,585:740,650:770|Réducteur|2021|2027|hyundai;kia;genesis|2;4;5",
    "EVK|b|0|Hyundai électrique|136:395,204:395,218:350|Réducteur|2016|2027|hyundai;kia;kgm|1;2;3;4",
    "AJ200D|d|1999|2.0 Ingenium D|163:380,180:430,204:430,249:500|ZF8|2015|2027|landrover;jaguar|3;4;5",
    "AJ200P|e|1997|2.0 Ingenium P|200:320,250:365,300:400|ZF8|2015|2027|landrover;jaguar|3;4;5",
    "AJ300|h|2996|3.0 MHEV|360:500,400:550|ZF8|2019|2027|landrover|4",
    "AJV8|e|4999|5.0 V8 SC|450:580,525:625,550:700,575:700|ZF8|2006|2024|landrover;jaguar|4;11",
    "AJ150P3|p|1498|P300e Plug-in|309:540|ZF8|2020|2027|landrover|3;4",
    "LGEV|b|0|EV400 / Kona EV|120:295,204:395,400:696|Réducteur|2016|2026|jaguar;hyundai;kia;chevrolet|2;3;4",
    "B4204T|h|1969|2.0 Drive-E|163:265,197:300,250:350|ZF8|2015|2027|volvo|2;4;5;6",
    "D4204T|d|1969|2.0 D4 / B4 D|150:320,190:400,197:420|ZF8|2015|2022|volvo|4;5;6",
    "B4204TP|p|1969|Recharge T6 / T8|350:590,455:709|ZF8|2019|2027|volvo|4;5;6",
    "EVV|b|0|Volvo électrique|238:420,272:343,408:660,517:770|Réducteur|2020|2027|volvo;polestar|3;4",
    "PST|b|0|Polestar électrique|231:330,299:490,408:660,476:740|Réducteur|2020|2027|polestar|4;5",
    "MJ13|d|1248|1.3 MultiJet|95:200|BVM6|2006|2020|fiat;opel;abarth|0;1;2;7",
    "MJ16|d|1598|1.6 MultiJet|95:200,120:320,130:320|BVM6|2014|2027|fiat;jeep;alfa;opel|0;2;3;4",
    "MJ23|d|2287|2.3 MultiJet|120:320,140:350,180:400|BVA9|2014|2027|fiat|8",
    "TJET|e|1368|1.4 T-Jet|145:206,165:230,180:250|BVM5|2006|2024|abarth;fiat|0;1;11",
    "FIRE|h|999|1.0 FireFly Hybrid|70:102|BVM6|2020|2027|fiat;lancia|0;1",
    "FFT4|e|1332|1.3 T4 FireFly|150:270,180:270|DCT6|2018|2027|fiat;jeep;dodge|0;2;3;4",
    "E500|b|0|500e électrique|95:220,118:220,156:260|Réducteur|2020|2027|fiat;abarth|1;3",
    "GME|e|1995|2.0 Turbo|200:330,280:400|ZF8|2016|2027|alfa;jeep|4;5",
    "ALFA22|d|2143|2.2 Diesel|150:380,190:450,210:470|ZF8|2016|2024|alfa|4;5",
    "690T|e|2891|2.9 V6 QV|510:600,540:600|ZF8|2016|2027|alfa|4;5;11",
    "FFVGT|h|1469|1.5 VGT Hybrid|130:240,160:240|DCT7|2022|2027|alfa|3;4",
    "FFPHEV|p|1332|Plug-in Q4|280:270|BVA6|2022|2027|alfa;dodge|3;4",
    "9A2|e|2981|3.0 Flat-6|385:450,450:530,510:470,541:610|PDK / BVM7|2006|2027|porsche|9;11",
    "MA2|e|3995|4.0 Flat-6|400:420,510:470,525:470|PDK|2016|2027|porsche|9;10;11",
    "EA825|e|3996|4.0 V8 biturbo|550:770,650:850,666:850|ZF8|2017|2027|porsche;lamborghini;bentley;audi|4;5;9",
    "EA825P|p|3996|4.0 V8 E-Hybrid|470:650,782:950|ZF8|2017|2027|porsche;lamborghini|4;5",
    "J1|b|0|J1 / PPE 800V|408:585,476:630,646:830,761:1050|Réducteur|2019|2027|porsche;audi|4;5;9",
    "FERV8|e|3855|3.9 V8 biturbo|620:760,720:770|DCT8|2015|2027|ferrari|9;11",
    "FERV6P|p|2992|3.0 V6 Hybrid|830:740,1000:800|DCT8|2019|2027|ferrari|11",
    "FERV12|e|6496|6.5 V12|725:716,830:725|DCT8|2017|2027|ferrari|4;9;11",
    "LAMV10|e|5204|5.2 V10|610:560,640:600|DCT7|2014|2024|lamborghini|11",
    "LAMV12P|p|6498|6.5 V12 Hybrid|1015:1000|DCT8|2023|2027|lamborghini|11",
    "NETTUNO|e|2995|3.0 V6 Nettuno|490:600,550:650,630:730|DCT8|2021|2027|maserati|9;11",
    "GMEM|h|1995|2.0 MHEV|300:450,330:450|ZF8|2016|2027|maserati|4;5",
    "M177|e|3982|4.0 V8 biturbo|510:685,680:800,725:800|ZF8|2016|2027|aston|4;9;11",
    "MCLV8|e|3994|4.0 V8 biturbo|720:770,750:800|DCT7|2017|2027|mclaren|9;11",
    "MCLV6P|p|2993|3.0 V6 Hybrid|680:720|DCT8|2021|2027|mclaren|11",
    "LOTE|b|0|Lotus électrique|603:710,905:985|Réducteur|2023|2027|lotus|4;5;11",
    "SQRF4J16|e|1598|1.6 TGDi|186:275|DCT7|2023|2027|chery;mg;geely;haval|0;3;4;5",
    "SQRF4J20|e|1998|2.0 TGDi|254:390,261:400|DCT7|2023|2027|chery|4;5",
    "GW4B15|e|1499|1.5 T-GDi|143:210,150:230|DCT7|2020|2027|haval;geely;mg|3;4",
    "GW4C20|e|1998|2.0 T-GDi|204:320,224:385|DCT7|2020|2027|haval;tank;geely|4;13",
    "GWMPHEV|p|1499|Hi4 / DHT PHEV|347:525,428:580,476:847|DHT|2022|2027|haval;tank;chery;geely|4",
    "EBY|b|0|Blade EV|204:310,313:360,517:700|Réducteur|2022|2027|byd|0;3;4;5",
    "DMi|p|1498|DM-i Super Hybrid|218:300,262:435,324:550|eCVT|2024|2027|byd|4;5;12",
    "EMG|b|0|MG électrique|143:250,156:280,170:250,204:250,245:350,435:600|Réducteur|2019|2027|mg|2;3;4;6;10",
    "MGHEV|h|1498|Hybrid+|195:425|BVA3|2024|2027|mg|0;3;4",
    "SEAE|b|0|SEA électrique|272:343,428:543,544:686,646:710|Réducteur|2023|2027|zeekr;geely|3;4;5;12",
    "XPEV|b|0|XPeng électrique|276:440,313:450,487:660|Réducteur|2020|2027|xpeng|4;5;12",
    "NIOEV|b|0|NIO électrique|489:700,653:850|Réducteur|2022|2027|nio|4;5",
    "LIREV|p|1496|EREV prolongateur|449:620,544:710|Réducteur|2022|2027|liauto|4;12",
    "LPEV|b|0|Leapmotor électrique|95:158,218:320|Réducteur|2023|2027|leapmotor|1;3;4;5",
    "GWMEV|b|0|ORA électrique|171:250,204:340,408:680|Réducteur|2023|2027|ora|0;3;5",
    "HQE|b|0|Hongqi électrique|344:450,435:600,551:750|Réducteur|2020|2027|hongqi|4;5",
    "XIAE|b|0|Xiaomi électrique|299:400,673:838,1548:1770|Réducteur|2024|2027|xiaomi|4;5",
    "VFE|b|0|VinFast électrique|134:200,201:310,349:500,402:620|Réducteur|2023|2027|vinfast|1;3;4",
    "TOGGE|b|0|Togg électrique|218:350,435:700|Réducteur|2023|2027|togg|3;5",
    "VAZ|e|1596|1.6 essence|106:148,122:170|BVM5|2011|2027|lada|0;5;6;7",
    "TATAD|d|1497|1.5 Revotorq|110:260|BVM6|2016|2027|tata|0;3;4",
    "MHAWK|e|1997|2.0 mStallion|200:380|BVA6|2021|2027|mahindra|4",
    "G15T|e|1497|1.5 T-GDi|163:280|BVA6|2019|2027|kgm|3;4",
    "D22DT|d|2157|2.2 e-XDi|202:441|BVA6|2017|2027|kgm|4;13",
    "GENE|e|1598|Motorisation essence|110:150,130:200,150:250|BVM6|2006|2027|*|0;1;2;3;4;5;6;7;12",
    "GEND|d|1998|Motorisation diesel|115:280,150:340,180:400|BVM6|2006|2027|*|2;3;4;5;6;7;8;13",
    "GENB|b|0|Motorisation électrique|136:260,204:340,272:430|Réducteur|2012|2027|*|0;1;2;3;4;5"
  ];

  /* titre|familles|modèles|phases|sévérité|fréquence|an0|an1|km0|km1|symptômes|cause|action|€min|€max|statut|domaine|ORIGINE|CONSÉQUENCES|REMISE EN ÉTAT */
  var FT = [
    "Courroie humide PureTech désagrégée|EB2;EB2G3|208;308;3008;2008;C3;C4;Corsa;Astra|1;2;3|critique|élevée|2012|2023|40000|120000|Voyant pression huile;Crépine colmatée;Casse moteur|Courroie immergée dégradée par une huile non conforme, débris colmatant la crépine de pompe à huile.|Remplacer courroie dernière référence, déposer le carter, nettoyer crépine et circuit, huile 0W-20 spec exclusive.|450|1100|Rappel + extension 10 ans|Distribution|Courroie travaillant en bain d'huile : additifs lessivés si huile hors spécification ou vidanges espacées.|Perte de pression d'huile, casse moteur complète, immobilisation et risque d'huile projetée sur échappement chaud.|Kit courroie + galets dernière référence, dépose carter, nettoyage crépine et circuit de lubrification, huile 0W-20 PSA B71 2010 exclusivement, contrôle pompe à huile et pression.",
    "Chaîne AAC 1.5 BlueHDi allongée|DV5|308;3008;5008;508;2008;C4;C5;Corsa;Astra|2;3|critique|moyenne|2014|2022|50000|150000|Cliquetis à froid;Casse chaîne;Calage distribution|Chaîne d'arbre à cames 7 mm sous-dimensionnée, guides et tendeurs usés.|Kit chaîne 8 mm renforcé, pignons, carter modifié, contrôle du calage.|1200|2300|Rappel constructeur|Distribution|Chaîne 7 mm insuffisante pour les couples diesel et les régénérations FAP répétées.|Rupture de chaîne, destruction culasse et soupapes, moteur hors service.|Kit chaîne 8 mm renforcé avec pignons et tendeurs, contrôle calage et pompe à vide, huile 0W-30 spec constructeur.",
    "Pompe AdBlue SCR cristallisée|DV5;DV6;DW10;EA288;EA189;OM651;OM654;B47;N47;PANTHER;TDCI;AJ200D;SH;SKD33;GD;MJ16;MJ23;D4FB;D4HB;4N15;CTD;YS23;LZ0|3008;508;Tiguan;Classe C;Série 3;Kuga;Defender;CX-5;Hilux;Tucson;2500 HD|2;3;4;5|majeure|élevée|2006|2027|40000|180000|Countdown antipollution;P20E8;Odeur ammoniaque;Puissance limitée|Cristallisation de l'urée dans le réservoir-pompe et l'injecteur, sondes NOx dérivées.|Réservoir-pompe, injecteur urée, sondes NOx, reset SCR, AdBlue frais ISO 22241.|900|2100|Rappel partiel|Antipollution|Urée qui cristallise lors de cycles courts et avec un AdBlue non conforme ou périmé.|Countdown d'immobilisation, refus de démarrage, émissions NOx hors limites, contrôle technique défavorable.|Remplacer réservoir-pompe et injecteur urée, contrôler les deux sondes NOx, reset des apprentissages SCR, AdBlue ISO 22241 uniquement.",
    "Sondes NOx dérive SCR|DV5;DW10;EA288;OM654;B47;PANTHER;AJ200D;SH;GD;D4HB|3008;508;Classe C;Série 3;Tiguan;Defender;CX-60;Hilux|2;3;4;5|modérée|élevée|2014|2027|40000|180000|Voyant moteur;Countdown;Consommation AdBlue anormale|Sondes NOx amont et aval fatiguées par les cycles thermiques.|Diagnostic guidé des deux sondes, remplacement, reset SCR.|300|1400|Surveillance|Antipollution|Électrodes des sondes NOx empoisonnées par la qualité d'AdBlue et les cycles thermiques.|Régulation SCR faussée, surconsommation d'AdBlue, countdown puis immobilisation.|Diagnostic guidé des deux sondes, remplacement de la sonde dérivante, reset des apprentissages SCR et essai routier.",
    "FAP colmaté en usage urbain|DV5;DV6;DW10;EA288;EA189;OM651;OM654;B47;N47;PANTHER;TDCI;AJ200D;SH;GD;MJ16;D4FB;D4HB;4N15|3008;C5;Tiguan;Golf;Série 3;Classe C;Kuga;Defender;Hilux;Tucson|1;2;3;4;5|majeure|élevée|2006|2027|30000|180000|Voyant FAP;Régénérations fréquentes;Mode dégradé;Dilution huile|Régénérations incomplètes en ville, suie accumulée et gazole dans l'huile.|Régénération forcée, nettoyage ou remplacement FAP, vidange immédiate si dilution.|120|1800|Surveillance|Antipollution|Trajets courts empêchant la montée en température nécessaire aux régénérations actives.|Colmatage total, surpression échappement, dilution de l'huile et risque de casse turbo.|Régénération forcée à la valise, nettoyage chimique ou remplacement du FAP, vidange moteur si dilution, conseil d'usage (trajets longs réguliers).",
    "Vanne EGR encrassée|DV5;DV6;DW10;EA288;OM651;OM654;B47;PANTHER;TDCI;AJ200D;SH;GD;MJ16;D4HB;4N15|3008;508;Tiguan;Passat;Série 3;Classe C;Kuga;Defender;Hilux|1;2;3;4;5|modérée|élevée|2006|2027|40000|180000|À-coups;Fumée noire;Mode tortue|Calamine sur le clapet EGR et le radiateur basse pression.|Nettoyage ou remplacement EGR et radiateur, adaptation à la valise.|150|900|Surveillance|Antipollution|Recirculation de gaz chargés de suies se déposant sur le clapet et l'échangeur.|Débit d'air faussé, mélange trop riche, fumées, usure accélérée du turbo.|Démonter et nettoyer vanne et radiateur EGR, remplacer si clapet grippé, adaptation du débitmètre et essai.",
    "Refroidisseur EGR fuite de glycol|EA288;EA189|Tiguan;Passat;Golf;Octavia;Superb;Ateca;Leon;A4;Q5|2;3;4|critique|moyenne|2008|2022|30000|190000|Odeur glycol;Fumée blanche;Surchauffe|Fuite interne, mélange glycol-suie inflammable au contact des points chauds.|Campagne : refroidisseur EGR, contrôle admission et faisceau, éligibilité VIN.|0|0|Rappel constructeur|Refroidissement|Soudure du faisceau refroidisseur EGR fatiguant sous cycles thermiques diesel.|Fuite de liquide dans l'admission, mélange inflammable, risque d'incendie moteur.|Campagne constructeur : remplacement du refroidisseur EGR, contrôle admission et faisceau, éligibilité vérifiée au VIN.",
    "Refroidisseur EGR BMW risque incendie|B47;N47|Série 1;Série 3;Série 5;X1;X3;X5;Countryman|3;4;6;7|critique|moyenne|2006|2022|20000|180000|Odeur glycol;Fumée;Niveau LDR bas|Fuite interne du refroidisseur avec mélange inflammable.|Campagne BMW : refroidisseur, admission, faisceau, contrôle VIN.|0|0|Rappel constructeur|Refroidissement|Refroidisseur EGR dont les soudures cèdent, glycol aspiré dans l'admission.|Risque d'incendie compartiment moteur, surchauffe, casse moteur.|Campagne : refroidisseur remplacé, admission et faisceau contrôlés, éligibilité VIN.",
    "Pompe à vide assistance freinage|EB2;DV5|3008 II;5008 II;2008 II;C5 Aircross|2|critique|faible|2017|2021|0|90000|Pédale dure;Assistance réduite;Distance allongée|Défaillance de pompe à vide ou de clapet, perte d'assistance.|Campagne : pompe à vide, contrôle circuit, essai de freinage.|0|0|Rappel constructeur|Freinage|Membrane de pompe à vide non conforme sur lots identifiés.|Perte d'assistance de freinage, distances allongées, danger immédiat.|Campagne : pompe à vide remplacée, contrôle clapet et durites, essai de freinage instrumenté.",
    "Turbo géométrie variable grippée|DV5;DV6;DW10;EA288;OM651;OM654;B47;AJ200D;PANTHER;GD;4N15;SH;CTD;YS23|3008;C5;Tiguan;Classe C;Série 3;Defender;Kuga;Hilux|2;3;4;5|majeure|moyenne|2006|2027|70000|250000|Perte de puissance;Sifflement;Fumée noire|Calamine sur les ailettes de géométrie variable, actionneur fatigué.|Nettoyage du mécanisme ou turbo complet, actionneur, apprentissage.|600|2200|Surveillance|Turbo|Suie durcie bloquant les ailettes VGT en usage urbain et bas régime.|Sur ou sous-alimentation, casse turbo possible, consommation en hausse.|Nettoyer le mécanisme VGT ou remplacer le turbo, actionneur neuf, contrôle de la lubrification et de l'admission, apprentissage.",
    "Alimentation huile turbo colmatée|EB2;EP6;EA111;EA888;B48;FOX|208;308;Golf;Tiguan;Série 3;Fiesta;Focus|1;2;3;4|critique|moyenne|2006|2027|60000|200000|Casse turbo;Voyant pression huile;Sifflement|Canalisation d'alimentation et crépine colmatées par résidus.|Turbo, canalisation et crépine neuves, vidange normative.|900|2100|Surveillance|Turbo|Crépine de la canalisation d'huile turbo obstruée par boues et résidus de courroie.|Roulements turbo non lubrifiés, casse turbo, débris dans le moteur.|Turbo échange standard, canalisation et crépine neuves, vidange avec huile spec, contrôle pression huile.",
    "Injecteurs débit retour hors cote|K9K;M9R;DV5;DV6;DW10;EA288;OM651;OM654;B47;N47;AJ200D;GD;4N15;MJ16;MJ23;D4FB;D4HB;CTD;YS23|Clio;Captur;Sandero;Duster;3008;Tiguan;Classe C;Série 3;Hilux;Tucson|1;2;3;4;5|majeure|moyenne|2006|2027|80000|250000|Claquements;Démarrage difficile;Ralenti instable|Usure des injecteurs, qualité gazole, dérive des débits retour.|Test débit retour, codage IMA/SCN, remplacement hors cote.|400|2000|Surveillance|Injection|Usure interne des injecteurs common rail aggravée par un gazole de qualité variable.|Ralenti irrégulier, fumées, surconsommation, casse de pompe HP par retour excessif.|Mesure des débits retour, codage IMA/SCN des injecteurs neufs, remplacement hors cote, filtre gazole neuf.",
    "Pompe haute pression limaille|DV5;DW10;EA288;OM651;OM654;B47;AJ200D;GD;MJ16;D4HB;CTD|3008;Tiguan;Classe C;Série 3;Defender;Hilux;S-Way|2;3;4|critique|faible|2006|2024|150000|400000|Casse injection;Claquement pompe;Mode dégradé permanent|Usure poussoir ou came générant de la limaille dans tout le circuit.|Pompe HP, poussoir, rinçage complet, injecteurs et rampe.|2500|6500|Surveillance renforcée|Injection|Usure du poussoir ou de la came d'entraînement de pompe haute pression.|Limaille dans tout le circuit, destruction injecteurs et rampe, moteur arrêté.|Pompe HP et poussoir neufs, rinçage complet du circuit, injecteurs et rampe remplacés, filtre gazole.",
    "1.2 TCe consommation d'huile|H5Ht;HR12|Clio IV;Captur I;Mégane IV;Kadjar;Scénic IV|3;4|critique|élevée|2015|2018|30000|100000|Appoint > 0,5 L/1000 km;Fumée bleue;Bougies encrassées|Segmentation et décanteur sensibles, dilution par trajets courts.|Test de consommation normé puis échange moteur sous extension, dossier VIN.|0|6500|Extension garantie|Moteur|Segmentation fragile et décanteur saturé sur premières séries 1.2 TCe.|Consommation excessive, encrassement, casse moteur à terme.|Test de consommation normé sur 1000 km, échange moteur pris en charge selon VIN, huile RN17 et intervalle 15000 km.",
    "K9K coussinets de bielles usés|K9K|Clio;Captur;Mégane;Sandero;Duster;Micra;Qashqai;Classe A;Citan|1;2;3;4|critique|faible|2006|2019|120000|280000|Cognement à chaud;Limaille;Casse moteur|Usure des coussinets aggravée par des vidanges espacées.|Analyse huile, mesure jeu coussinets, vidange 15000 km max RN17.|300|5200|Surveillance renforcée|Moteur|Coussinets de bielles sous-lubrifiés lors de vidanges au-delà de 20000 km.|Casse moteur brutale, limaille dans tout le circuit de lubrification.|Analyse d'huile, mesure du jeu aux coussinets, réfection bas moteur si nécessaire, vidange 15000 km avec huile RN17.",
    "Module pompe à eau fissuré|EA211;EA111;DPCA|Polo;Golf;T-Roc;Tiguan;Octavia;Fabia;Ibiza;Leon;A1;A3;Q2|1;2;3;4;5;6;7;8|majeure|élevée|2012|2027|40000|140000|Fuite LDR;Surchauffe;Odeur sucrée|Module thermopompe plastique fissuré par chocs thermiques.|Module complet, purge sous vide, contrôle durites et vase.|350|950|Surveillance|Refroidissement|Corps plastique du module pompe à eau / thermostat sensible aux cycles thermiques.|Fuite de liquide, surchauffe, risque de joint de culasse.|Remplacer le module complet, purge sous vide du circuit, contrôle des durites et du vase d'expansion.",
    "1.0 EcoBoost courroie humide|FOX|Fiesta VII;Focus III;Focus IV;Puma;EcoSport|3;4;7|critique|élevée|2012|2019|50000|130000|Voyant pression huile;Casse moteur|Courroie en bain d'huile désagrégée si huile non conforme.|Courroie, crépine, huile 5W-20 WSS-M2C948-B exclusive.|500|1100|TSB + rappel partiel|Distribution|Courroie immergée se désagrégeant avec une huile hors spécification Ford.|Crépine colmatée, perte de pression d'huile, casse moteur.|Courroie et crépine neuves, huile 5W-20 WSS-M2C948-B exclusivement, contrôle pompe à huile et pression.",
    "2.0 EcoBlue courroie usée|PANTHER|Transit Custom;Transit 2T;Kuga III;Ranger;Amarok|2;3;4|critique|moyenne|2016|2022|60000|180000|Bruit distribution;Débris dans le carter|Usure prématurée de la courroie immergée.|Courroie et crépine, inspection 20000 km, huile WSS-M2C950-A.|600|1400|Contrôle renforcé|Distribution|Courroie humide sollicitée par les charges utilitaires et les intervalles longs.|Rupture de distribution, casse moteur, immobilisation prolongée.|Courroie et crépine remplacées, inspection tous les 20000 km, huile WSS-M2C950-A.",
    "DSG7 DQ200 mécatronique|EA211;EA111;GT10|Polo;Golf;T-Roc;Octavia;Fabia;Ibiza;Leon;A1;A3;Q2|1;2;3;4;5;6;7;8|majeure|moyenne|2008|2027|40000|160000|À-coups;Point mort;Voyant boîte|Accumulateur de mécatronique et embrayage sec usés en ville.|Mise à jour logiciel, mécatronique si pression hors cote, huile spec.|0|2100|TSB logiciel|Transmission|Accumulateur hydraulique perdant sa pression, embrayage sec usé en urbain.|À-coups, perte de propulsion, mode secours.|Mise à jour logiciel boîte, remplacement mécatronique si pression hors cote, huile DQ200 spec.",
    "EAT8 à-coups logiciel|DV5;DW10;EP6P|3008 II;5008 II;508 II;308 III;C5 Aircross;DS7;Astra L|2;3|modérée|moyenne|2018|2023|20000|130000|À-coups 1-2;Hésitations|Cartographie de première série et apprentissages dérivés.|Mise à jour calculateur, recalibration, essai routier, vidange 100000 km.|0|560|TSB logiciel|Transmission|Cartographie de gestion des transitions à basse vitesse perfectible.|À-coups perceptibles, usure prématurée des embrayages.|Mise à jour calculateur boîte, recalibration des apprentissages, essai routier, vidange AW-1 à 100000 km.",
    "ZF8 vidange 100000 km|B48;B58;B47;B57;AJ200D;AJ200P;AJV8;GME;M260|Série 3;Série 5;X3;X5;Giulia;Stelvio;Defender;Range Rover;Touareg;Q7|1;2;3;4;5;6;7;8|info|moyenne|2006|2027|80000|130000|À-coups si huile dégradée|Boîte annoncée lubrifiée à vie mais retours terrain favorisant la vidange.|Vidange ZF8 et crépine 100000 km, huile Lifeguard 8.|350|700|Note entretien|Transmission|Huile de boîte automatique dégradée malgré l'annonce de lubrification à vie.|À-coups, usure des embrayages internes, réparation très coûteuse.|Vidange ZF8 avec crépine à 100000 km, huile Lifeguard 8 exclusivement, adaptation des pressions.",
    "Cellules LG risque thermique|LGEV;EM57;ULT|Kona I;Ioniq I;Niro I;I-Pace;Bolt EV;Leaf II|1;2|critique|moyenne|2016|2023|0|120000|Charge limitée;Odeur;Voyant batterie|Court-circuit interne de cellules sur lots identifiés.|Campagne : BMS, modules ou pack complet, consignes de stationnement.|0|0|Rappel constructeur|Batterie HV|Défaut de fabrication des séparateurs de cellules sur lots ciblés.|Emballement thermique, incendie même véhicule à l'arrêt.|Campagne : mise à jour BMS, remplacement des modules ou du pack, consignes de stationnement extérieur.",
    "E-GMP ICCU défaillant|EGMP|Ioniq 5;Ioniq 6;EV6;EV9;GV60|1|majeure|moyenne|2021|2025|5000|90000|12V non chargée;Perte puissance;Charge AC impossible|Fusible ou transformateur de l'unité de charge intégré défaillant.|Campagne logiciel ICCU puis remplacement si DTC, contrôle 12V et DC-DC.|0|2900|Rappel constructeur|Charge|Unité de charge intégrée dont le fusible ou le transformateur casse en charge rapide.|Batterie 12V déchargée, perte de propulsion, immobilisation.|Mise à jour logicielle ICCU, remplacement si DTC présent, contrôle batterie 12V et convertisseur DC-DC.",
    "e-TNGA boulons de roue|E4TN|bZ4X;RZ;Solterra|1|critique|faible|2022|2023|0|8000|Risque desserrage roue;Vibration|Couple de serrage des boulons de moyeu non conforme en usine.|Campagne : boulons remplacés, couple contrôlé, VIN avant livraison.|0|0|Rappel constructeur|Pneumatiques|Assemblage de moyeu non conforme sur premiers lots de plateforme électrique.|Desserrage de roue en roulant, accident.|Campagne : boulons de moyeu remplacés, couple contrôlé, interdiction de livraison avant passage.",
    "Mach-E contacteurs HV|GE1|Mustang Mach-E;Explorer EV|1|critique|faible|2021|2022|0|60000|Perte puissance soudaine;Mode tortue|Ouverture sous charge des contacteurs haute tension.|Campagne : boîtier contacteurs, logiciel, essai validation.|0|0|Rappel constructeur|Batterie HV|Contacteurs haute tension ouvrant sous charge, soudures fatiguées.|Coupure de propulsion en circulation, perte d'assistance.|Campagne : boîtier contacteurs remis à niveau, mise à jour logicielle, essai de validation.",
    "4xe batterie HV incendie|FF4XE;GME4XE|Renegade;Compass II;Wrangler JL;Grand Cherokee WL|1;2|critique|faible|2020|2023|0|60000|Odeur;Voyant HV;Fumée|Cellules haute tension susceptibles de court-circuit.|Campagne : stationner extérieur sans charger, diagnostic pack, modules.|0|0|Rappel constructeur|Batterie HV|Cellules haute tension présentant un défaut de séparateur sur lots identifiés.|Risque d'incendie même à l'arrêt, véhicule immobilisé.|Campagne : consignes de stationnement, diagnostic du pack, remplacement des modules concernés.",
    "Ingenium chaîne allongée|AJ200D|Defender;Discovery Sport;Evoque II;Velar;F-Pace;E-Pace;XE;XF|1;2|critique|moyenne|2015|2020|60000|160000|Cliquetis au démarrage;Casse chaîne|Allongement documenté de la chaîne sur 2.0 Ingenium diesel.|Kit chaîne révisé, tendeurs dernière référence, huile STJLR, 16000 km max.|1500|3200|TSB kit révisé|Distribution|Tendeurs et chaîne Ingenium s'allongeant prématurément sous charge diesel.|Décalage de distribution, casse moteur.|Kit chaîne révisé et tendeurs dernière référence, huile STJLR, intervalle ramené à 16000 km.",
    "Skyactiv-D dilution repère X|SH;SKD33|Mazda3 III;Mazda6 III;CX-5 II;CX-60;CX-80|1;2;3|majeure|élevée|2012|2027|10000|120000|Niveau au-dessus du repère X;Odeur gazole|Post-injections de régénération FAP lessivant du gazole dans le carter.|Vidange 10000 km, jauge repère X à chaque plein, mise à jour PCM.|100|380|TSB Mazda|Moteur|Régénérations FAP incomplètes envoyant du gazole dans l'huile moteur.|Huile diluée, film lubrifiant perdu, usure des coussinets.|Vidange tous les 10000 km, contrôle de la jauge repère X à chaque plein, mise à jour PCM.",
    "Theta II coussinets de bielles|G4KH|Ceed GT;ProCeed;Tucson III;Sportage IV;i30 N|2;3;4|critique|faible|2011|2021|80000|200000|Cognement à chaud;Limaille|Usure des coussinets de bielles, campagnes KSDS selon marché.|Diagnostic cliquetis, mise à jour KSDS, prise en charge selon VIN.|0|6200|Campagne KSDS|Moteur|Coussinets de bielles sous-dimensionnés sur familles Theta turbocompressées.|Casse moteur brutale, limaille dans le circuit.|Diagnostic cliquetis, mise à jour logiciel KSDS de détection, échange moteur pris en charge selon VIN.",
    "HEMI poussoirs AFM|HEMI|Charger VII;Challenger III;Durango IV;1500 DT;Grand Cherokee WL|4;5;7|critique|moyenne|2006|2023|60000|200000|Claquement haut moteur;Ratés|Poussoirs de désactivation AFM et rouleaux usés.|Kit poussoirs révisé, arbre à cames si marqué, huile MS-6395.|1500|4800|Surveillance renforcée|Moteur|Poussoirs du système de désactivation de cylindres s'effondrant sous charge.|Casse poussoirs, arbre à cames marqué, moteur hors service.|Kit poussoirs révisé, arbre à cames si marqué, huile MS-6395 exclusivement, contrôle pression.",
    "Model S / X eMMC usée|TSLALR|Model S;Model X|2|majeure|moyenne|2012|2018|80000|180000|Écran noir;MCU lent|Usure de la mémoire eMMC 8 Go du MCU1.|Campagne : eMMC 64 Go ou rétrofit MCU2.|0|2600|Rappel constructeur|Électronique|Mémoire eMMC 8 Go atteignant sa limite d'écritures.|Écran noir, perte des fonctions, caméra et dégivrage inopérants.|Campagne : remplacement eMMC 64 Go ou rétrofit MCU2.",
    "MEB logiciel et batterie 12V|APP310;APP550|ID.3;ID.4;ID.5;Enyaq;Q4 e-tron;Born;Tavascan|1|modérée|moyenne|2019|2027|0|80000|Écran noir;12V déchargée;Charge DC bridée|Piles logicielles immatures et gestion de veille perfectible.|Campagnes OTA ou atelier, batterie 12V AGM, contrôle DC-DC.|0|340|Campagne logicielle|Logiciel|Versions logicielles MEB de première génération instables.|Redémarrages, écran noir, batterie 12V déchargée.|Mises à jour OTA ou atelier, batterie 12V AGM neuve, contrôle du convertisseur DC-DC.",
    "Batterie 12V véhicule non prêt|APP310;EGMP;EMG;EBY;LPEV;XPEV;NIOEV;SEAE;TSLALR;ZKX;PST;EVV|ID.3;Ioniq 5;EV6;MG4;Dolphin;C10;G6;ET5;Zeekr X;Model 3;Polestar 2|1;2|modérée|moyenne|2017|2027|20000|130000|Véhicule non prêt;Écran noir;Voyants aléatoires|Batterie 12V plomb très sollicitée par les cycles DC-DC et la veille.|Batterie 12V AGM ou EFB, test DC-DC, mise à jour gestion veille.|120|340|Surveillance|Batterie 12V|Batterie 12V plomb supportant mal les cycles DC-DC et la veille télématique des VE.|Non-démarrage malgré traction chargée, fonctions perdues.|Batterie 12V AGM ou EFB neuve, test du convertisseur DC-DC, mise à jour de la gestion de veille.",
    "Freins corrodés par régénératif|APP310;EGMP;EMG;EBY;ZKX;TSLALR;EVV;PST;E4TN;GE1;ULT|ID.3;Ioniq 5;MG4;Seal;Model 3;XC40;Polestar 2;bZ4X;Mach-E;Bolt EV|1;2|mineure|moyenne|2017|2027|15000|120000|Disques corrodés;Bruit;Freinage moins mordant|Freinage régénératif sollicitant peu les mécanismes.|Nettoyage et lubrification annuel, purge du liquide tous les 2 ans.|80|320|Note entretien|Freinage|Freinage régénératif laissant plaquettes et disques peu sollicités.|Corrosion de surface, bruit, efficacité réduite par humidité.|Nettoyage et lubrification des coulisseaux chaque année, purge du liquide tous les 2 ans.",
    "Hybrides e-CVT robustesse|ZR;ZR2;A25A;H4M;LEB;LFB|Yaris;Corolla;C-HR;RAV4;Prius;Camry;UX;NX;LBX;Swace|1;2;3;4;5;11;12|info|élevée|2006|2027|0|450000|Aucun symptôme notable|Train planétaire sans embrayage ni alternateur, très robuste.|Nettoyage du filtre de batterie HV 30000 km, bilan santé annuel.|0|90|Note fiabilisation|Hybridation|Architecture à train planétaire sans pièces d'usure classiques.|Fiabilité élevée, entretien réduit, coûts d'usage bas.|Nettoyage du filtre de batterie haute tension tous les 30000 km, bilan de santé annuel.",
    "CVT Xtronic patinage|HR13;KR20|Qashqai J11;Qashqai J12;X-Trail T32;Juke II;QX50|2;3;4;5|majeure|moyenne|2014|2027|60000|180000|Patinage;Bruit chaîne CVT;Surchauffe|Huile CVT dégradée et chaîne poussante usée en usage chargé.|Vidange NS-3 60000 km, apprentissages, contrôle refroidisseur.|300|2700|Note entretien|Transmission|Huile CVT se dégradant sous charges et températures élevées.|Patinage, à-coups, casse de boîte coûteuse.|Vidange huile NS-3 tous les 60000 km, apprentissages, contrôle du refroidisseur CVT.",
    "CVT Lineartronic patinage|FB20;FB25|Impreza V;XV II;Crosstrek III;Forester V;Outback VI|2;3;5;6|majeure|moyenne|2012|2027|60000|180000|Patinage;Voyant CVT|Huile CVT dégradée et chaîne usée.|Vidange CVT 60000 km, huile spec Subaru, apprentissages.|300|2700|TSB Subaru|Transmission|Huile CVT Lineartronic oxydée en usage chargé et remorquage.|Patinage, surchauffe, casse de boîte.|Vidange CVT tous les 60000 km avec huile spec Subaru, apprentissages, contrôle refroidisseur.",
    "1.5 VTEC dilution d'huile|L15B|Civic X;CR-V V;Integra|10;5|majeure|moyenne|2016|2019|5000|80000|Niveau d'huile qui monte;Odeur essence|Trajets courts par climat froid envoyant de l'essence dans le carter.|Mise à jour PGM-FI, vidanges rapprochées, contrôle du niveau.|0|240|TSB calculateur|Moteur|Injection directe et trajets courts froids : essence imbrûlée rejoignant le carter.|Huile diluée, usure accélérée, voyant de niveau.|Mise à jour PGM-FI, vidanges rapprochées en hiver, contrôle hebdomadaire du niveau.",
    "VC-Turbo coussinets de bielles|KR20|QX50;QX60|2;1|critique|faible|2018|2024|60000|160000|Cognement à chaud;Limaille|Rapport volumétrique variable sensible à l'huile et aux charges.|Analyse huile, jeu coussinets, huile spec VC-Turbo, vidange 10000 km.|400|6500|Campagne constructeur|Moteur|Mécanisme de rapport volumétrique variable sollicitant coussinets et huile.|Cognement, limaille, casse moteur.|Analyse d'huile, contrôle du jeu aux coussinets, huile spec VC-Turbo, vidange tous les 10000 km.",
    "VE Chine 12V et OTA|LPEV;GWMEV;XPEV;NIOEV;SEAE;EMG;EBY;HQE;XIAE|C10;ORA 03;G6;ET5;EX5;MG4;Seal;Zeekr X;Tiggo 7;H6;E-HS9;SU7|1|mineure|moyenne|2022|2027|5000|80000|Écran figé;Non prêt après OTA|Campagnes OTA successives et veille télématique vidant la 12V.|Batterie 12V AGM, dernière version logicielle, maintien de charge.|120|340|Surveillance|Logiciel|Mises à jour OTA fréquentes et veille excessive sur batterie 12V plomb.|Écrans figés, véhicule non prêt après mise à jour.|Batterie 12V AGM, dernière version logicielle, maintien de charge en stockage prolongé.",
    "DCT7 à-coups basse vitesse|SQRF4J16;GW4B15;GW4C20;G4FP;G4LD|Tiggo 7;Tiggo 8;Jolion;H6;Tucson;Sportage;i30|1;3;4|modérée|moyenne|2020|2027|10000|90000|À-coups en ville;Broutage|Cartographie DCT de première série perfectible en urbain.|Mise à jour calculateur boîte, apprentissages, essai routier.|0|320|Campagne logicielle|Transmission|Cartographie d'embrayage DCT perfectible à basse vitesse.|À-coups, broutage, usure prématurée des disques.|Mise à jour calculateur boîte, réapprentissage des points de contact, essai routier de validation.",
    "Pompe à chaleur vanne 4 voies|EGMP;APP550;EM2;SEAE|Ioniq 5;EV6;ID.4;3008 III;EX5;Zeekr X|1|modérée|faible|2021|2027|20000|160000|Chauffage faible en hiver;Autonomie réduite|Vanne 4 voies ou compresseur électrique défaillant.|Diagnostic frigorifique, vanne, mise à jour logiciel thermique.|400|2400|Surveillance|Climatisation|Vanne 4 voies du circuit thermique se grippant par froid intense.|Chauffage insuffisant, autonomie hivernale réduite, charge DC bridée.|Diagnostic frigorifique, remplacement de la vanne ou du compresseur, mise à jour du logiciel thermique.",
    "Suspension pneumatique boudins|AJ300;AJV8;M254;OM656|Range Rover;Discovery;Defender;GLE;GLS;Touareg;Q7|3;4;5;2|modérée|faible|2006|2027|80000|220000|Affaissement;Compresseur bruyant|Membranes de coussins poreuses et compresseur vieillissant.|Remplacement boudin ou compresseur, calibration de hauteur.|400|2400|Surveillance|Suspension|Membranes des coussins pneumatiques poreuses avec l'âge et le sel.|Affaissement d'assiette, compresseur en surchauffe, voyant suspension.|Remplacer le boudin ou le compresseur, calibration de hauteur à la valise, contrôle des valves.",
    "Triangles et silentblocs|EB2;DV5;EA211;B48;G4FP;GENE|208;3008;5008;Clio V;Captur II;Golf;Série 1;Classe A;Tucson|1;2;3;4|mineure|élevée|2006|2027|40000|180000|Claquement train avant;Usure pneus irrégulière|Biellettes et silentblocs de bras fatigués.|Remplacement biellettes ou bras complets, géométrie complète.|200|800|Surveillance|Suspension|Biellettes de barre stabilisatrice et silentblocs usés par chocs et trottoirs.|Claquements, flou de direction, usure irrégulière des pneus.|Remplacer biellettes ou bras complets, géométrie complète, contrôle des rotules.",
    "BSI écran et caméra figés|EB2;DV5;EP6P;EB2G3|3008 II;5008 II;508 II;308 III;C5 Aircross|2;3|mineure|moyenne|2017|2023|10000|160000|Écran figé;Caméra noire;ADAS indisponible|Logiciel multimédia et faisceau de hayon fatigué.|Mise à jour BSI et multimédia, reprise faisceau hayon, calibration.|150|750|Campagne logicielle|Électronique|Faisceau de hayon fatigué à force d'ouvertures et logiciel immature.|Écran figé, caméra de recul noire, ADAS indisponibles.|Mise à jour BSI et multimédia, reprise du faisceau de hayon, calibration caméra.",
    "Batterie 12V Stop and Start|EB2;DV5;EA211;B48;M254;G4FP;FOX;GENE|208;3008;C3;Clio;Golf;Série 3;Classe C;Tucson;Fiesta|1;2;3;4|modérée|élevée|2006|2027|20000|100000|Non prêt;Voyants aléatoires|Batterie AGM/EFB sollicitée par les micro-cycles urbains.|Batterie AGM/EFB, test alternateur, reset gestion énergie.|150|420|Surveillance|Batterie 12V|Micro-cycles Stop&Start urbains usant prématurément la batterie AGM/EFB.|Non-démarrage, voyants aléatoires, fonctions perdues.|Batterie AGM/EFB neuve, test de l'alternateur, reset de la gestion d'énergie.",
    "Condenseur de climatisation percé|EB2;DV5;EA211;B48;M254;G4FP;GENE|208;3008;5008;C5;Golf;Série 3;Classe C;Tucson|1;2;3;4|mineure|moyenne|2006|2027|40000|180000|Froid insuffisant;Perte progressive|Condenseur percé par gravillons ou joints dégradés.|Détection de fuite, condenseur, recharge gaz spec.|150|1200|Surveillance|Climatisation|Gravillons perçant le condenseur et joints de fluide frigorigène vieillis.|Perte de froid, compresseur sollicité, inconfort estival.|Détection de fuite, remplacement du condenseur, recharge avec le gaz spécifié, contrôle des pressions.",
    "Frein de parking électrique|EB2;DV5;EA211;B48;M254;G4FP;HEMI|3008;5008;C5;Golf;Passat;Série 3;Classe C;Tucson;Durango|2;3;4|modérée|moyenne|2006|2027|60000|220000|Blocage;Voyant EPB;Frein ne se desserre pas|Actionneur ou câble fatigué, corrosion du mécanisme.|Remplacement actionneur, procédure de dépose, calibration.|250|1000|Surveillance|Freinage|Actionneur de frein de parking corrodé, câble grippé.|Blocage du véhicule, immobilisation, voyant EPB.|Remplacer l'actionneur, procédure de dépose à la valise, calibration et essai.",
    "Capteur ABS et couronne|EB2;DV5;EA211;B48;M254;G4FP;GENE|208;3008;C3;Golf;Série 3;Classe C;Tucson;Clio|1;2;3;4|modérée|moyenne|2006|2027|40000|200000|Voyants ABS ESP;Régulateur inactif|Capteur ou couronne dentée dégradés par boue et sel.|Remplacement capteur et couronne, effacement défauts, essai.|120|520|Surveillance|Freinage|Capteur ABS et couronne exposés aux projections, boue et sel.|Perte ABS/ESP, régulateur et ADAS désactivés.|Remplacer le capteur et la couronne si endommagée, effacer les défauts, essai dynamique.",
    "Toit panoramique infiltration|EB2;EA211;B48;M254;AJ200P|3008;5008;Tiguan;Série 3;Classe C;Evoque|2;3;4|mineure|faible|2006|2027|40000|220000|Traces d'eau au ciel de toit|Drains d'évacuation bouchés et joints vieillis.|Nettoyage des drains, joints, séchage habitacle.|80|700|Surveillance|Carrosserie|Drains d'évacuation obstrués par feuilles et poussières.|Infiltration d'eau, auréoles, corrosion locale, odeur d'humidité.|Nettoyage des drains, remplacement des joints, séchage complet de l'habitacle.",
    "Radar ACC désalignement|EB2;EA211;B48;M254;G4FP;EGMP;APP310|3008;5008;Golf;Série 3;Classe C;Tucson;Ioniq 5;ID.3|2;3;4;1|modérée|faible|2019|2027|10000|190000|ACC indisponible;Voyant radar|Choc de pare-chocs ou dépose sans calibration.|Calibration radar statique et dynamique après intervention.|150|600|Note entretien|ADAS|Radar frontal désaligné après choc ou dépose de pare-chocs.|ACC et freinage d'urgence dégradés ou indisponibles.|Calibration statique et dynamique du radar après toute intervention sur le pare-chocs.",
    "Batterie HV dégradation|APP310;APP550;EGMP;EMG;EBY;LPEV;TSLALR;EVV;PST|ID.3;ID.4;Ioniq 5;EV6;MG4;Seal;C10;Model 3;XC40;Polestar 2|1;2|modérée|faible|2017|2027|60000|260000|Autonomie réduite;Charge lente|Vieillissement cellulaire et déséquilibre des modules.|Bilan SOH, équilibrage modules, mise à jour BMS, modules si SOH bas.|0|9500|Surveillance|Batterie HV|Vieillissement naturel des cellules accentué par les charges rapides répétées.|Autonomie réduite, puissance de charge bridée.|Bilan SOH, équilibrage des modules, mise à jour BMS, remplacement des modules si SOH bas.",
    "Réducteur EV sifflement|APP310;EGMP;EMG;EBY;ZKX;TSLALR|ID.3;Ioniq 5;MG4;Seal;208 II;Model 3|1|mineure|faible|2019|2027|60000|240000|Sifflement proportionnel à la vitesse|Huile de réducteur dégradée ou roulements usés.|Vidange réducteur et contrôle des roulements.|250|1600|Note entretien|Transmission|Huile de réducteur oxydée et roulements sollicités par le couple instantané.|Sifflement, usure d'engrenages, casse de réducteur.|Vidange du réducteur avec huile spec, contrôle des roulements et du jeu d'engrenages.",
    "GPL ECO-G jeu aux soupapes|H4Dg|Sandero III;Duster III;Logan III;Jogger;Clio V|3;5|mineure|faible|2019|2027|60000|170000|Perte de puissance à chaud;Cliquetis|Combustion GPL plus chaude sollicitant les sièges de soupapes.|Contrôle et réglage du jeu 60000 km, huile RN17.|0|340|Note entretien|Moteur|Température de combustion GPL supérieure, sièges de soupapes sollicités.|Recul du jeu, perte de compression, cliquetis.|Contrôle et réglage du jeu aux soupapes tous les 60000 km, huile RN17.",
    "Bougies de préchauffage|DV5;DV6;DW10;EA288;OM654;B47;PANTHER;AJ200D;GD;CTD|3008;Tiguan;Série 3;Classe C;Transit;Defender;Hilux|2;3;4|modérée|moyenne|2006|2027|80000|220000|Démarrage difficile à froid;Fumée blanche|Bougies ou boîtier de préchauffage usés.|Remplacement bougies et boîtier, effacement défauts.|200|750|Surveillance|Moteur|Bougies de préchauffage en fin de vie et boîtier de commande fatigué.|Démarrage difficile à froid, fumée blanche, régénérations FAP perturbées.|Remplacer les bougies et le boîtier de préchauffage, effacer les défauts, essai à froid.",
    "Calamine admission injection directe|EA888;EA113;EP6;GME;G4FP;SQRF4J16;B48;M254|Golf;Tiguan;308 II;3008;Giulia;Tucson;Tiggo 8;Série 3;Classe C|2;3;4|modérée|élevée|2006|2027|40000|140000|Ralenti instable;Ratés à froid|Dépôts sur les soupapes d'admission en injection directe.|Décalaminage walnut blasting, décanteur, bougies.|150|520|Surveillance|Moteur|Le carburant ne lave plus les soupapes en injection directe, dépôts carbonés.|Ralenti instable, ratés à froid, perte de rendement.|Décalaminage par walnut blasting, nettoyage du décanteur, bougies neuves.",
    "Dilution d'huile trajets courts|EB2;FOX;EA211;B48;L15B;GENE|208;308;Fiesta;Focus;Civic;Golf;Série 3|1;2;3;4|majeure|moyenne|2006|2027|5000|90000|Niveau d'huile qui monte;Odeur essence|Moteur non chaud : essence condensée rejoignant le carter.|Vidange rapprochée, mise à jour calculateur, trajets longs réguliers.|100|320|Surveillance|Moteur|Trajets courts empêchant la mise en température, carburant imbrûlé dans l'huile.|Huile diluée, lubrification dégradée, usure prématurée.|Vidange rapprochée, mise à jour calculateur, alterner avec des trajets longs.",
    "Étriers de frein grippés|EB2;DV5;EA211;B48;G4FP;GENE|208;3008;C3;Golf;Série 3;Tucson|1;2;3;4|modérée|moyenne|2006|2027|50000|180000|Freinage qui tire;Usure irrégulière|Coulisseaux d'étriers corrodés, pistons grippés.|Révision étriers, graissage coulisseaux, plaquettes.|150|700|Surveillance|Freinage|Coulisseaux corrodés par le sel et défaut de graissage périodique.|Freinage déséquilibré, usure irrégulière, échauffement.|Révision des étriers, graissage des coulisseaux, plaquettes neuves et purge du liquide.",
    "Direction assistée électrique|EB2;EA211;B48;M254;G4FP;PE|208;3008;C3;Golf;Série 3;Classe C;Tucson;Mazda3|1;2;3;4|modérée|faible|2006|2027|40000|180000|Direction dure;Voyant EPS|Capteur d'angle ou moteur EPS défaillant.|Diagnostic EPS, calibration capteur d'angle, remplacement.|250|1500|Surveillance|Direction|Capteur d'angle dérivant et connectique oxydée.|Assistance intermittente, direction lourde, voyant EPS.|Diagnostic EPS, calibration du capteur d'angle, remplacement si nécessaire.",
    "Bougies et bobines ratés|EB2;EA211;B48;PE;M254;G4FP;GENE|208;308;Golf;Série 3;Mazda3;Classe C;Tucson|1;2;3;4|modérée|élevée|2006|2027|40000|130000|Ratés;Voyant clignotant;Perte puissance|Bobines et bougies usées.|Bougies et bobine défaillante, effacement défauts.|120|520|Surveillance|Moteur|Bobines d'allumage fatiguées par les cycles thermiques, bougies usées.|Ratés d'allumage, destruction du catalyseur, perte de puissance.|Remplacer bougies et bobine défaillante, effacer les défauts, essai routier.",
    "Joint de culasse fuite LDR|EB2;FOX;B48;PE;GENE|208;308;Clio IV;Fiesta;Focus;Mazda3|1;2;3;4|critique|faible|2006|2027|100000|280000|Fumée blanche;Surchauffe;Mayonnaise huile|Surchauffes répétées ayant endommagé le joint.|Culasse rectifiée, joint neuf, contrôle planéité, purge complète.|1500|3800|Surveillance|Moteur|Surchauffes répétées ou vieillissement du joint de culasse.|Mélange liquide/huile, surchauffe, casse moteur.|Dépose culasse, rectification, joint neuf, contrôle de planéité, purge complète du circuit.",
    "OM654 chaîne côté volant|OM654|Classe C W205;Classe E W213;GLC X253;Vito|4;5;2;3|majeure|faible|2016|2020|120000|280000|Cliquetis côté boîte;Bruit au ralenti|Chaîne placée côté volant moteur, usure spécifique.|Kit chaîne complet, injecteurs codés SCN si atteints.|900|2600|Surveillance|Distribution|Chaîne en bout de moteur côté volant moteur, accès et usure spécifiques.|Cliquetis, décalage de distribution, casse possible.|Kit chaîne complet, injecteurs codés SCN si atteints, contrôle de la pompe à huile.",
    "Système 48V alterno-démarreur|M254;EA211|Classe C;Classe E;GLE;Golf VIII;Passat B9|5;6;2;8|modérée|faible|2018|2027|20000|120000|Voyant 48V;Redémarrages erratiques|Alterno-démarreur à courroie et DC-DC très sollicités.|Contrôle RSG, courroie dédiée, batterie 48V, DC-DC.|400|1800|Surveillance|Hybridation|Courroie dédiée et alterno-démarreur 48V sollicités en urbain.|Voyant 48V, redémarrages erratiques, perte d'assistance.|Contrôle du RSG, courroie dédiée, batterie 48V et convertisseur DC-DC.",
    "Pompe de gavage carburant|EB2;EP6;B48;GME;G4FP;GENE;GEND|3008;Golf;Série 3;Giulia;Tucson|1;2;3;4|majeure|moyenne|2006|2027|80000|250000|Démarrage difficile;Perte puissance;Air dans le circuit|Pompe de gavage et clapet anti-retour usés.|Pompe gavage et clapet, purge circuit, contrôle pression.|300|1200|Surveillance|Carburant|Pompe de gavage usée, clapet anti-retour fuyard.|Alimentation HP insuffisante, démarrage difficile, à-coups.|Remplacer pompe de gavage et clapet, purge du circuit, contrôle des durites et de la pression.",
    "Support moteur hydraulique|EB2;DV5;EA211;G4FP;GENE|208;3008;C3;Golf;Tucson|1;2;3;4|modérée|moyenne|2006|2027|80000|260000|Vibrations au ralenti;Claquement|Support moteur hydraulique fuyard, silentblocs déchirés.|Remplacement supports moteur et boîte, contrôle alignement.|300|1200|Surveillance|Moteur|Support hydraulique perdant son fluide, silentblocs déchirés.|Vibrations transmises à l'habitacle, fatigue des autres supports.|Remplacer les supports moteur et boîte, contrôle de l'alignement de la ligne.",
    "Cardan soufflet et graisse|GENE;GEND;EB2;EA211|Clio;Golf;208;Tucson|1;2;3;4|mineure|moyenne|2006|2027|60000|220000|Graisse projetée;Claquement en braquage|Soufflet de cardan fissuré, graisse perdue.|Remplacement soufflet ou cardan complet, colliers neufs.|150|700|Surveillance|Transmission|Soufflet fissuré par vieillissement, graisse évacuée puis contamination.|Usure du cardan, claquement, rupture possible.|Remplacer le soufflet ou le cardan complet, graissage et colliers neufs.",
    "Boîte manuelle synchronisateurs|GENE;GEND|Clio;Golf;Focus;308|1;2;3|modérée|faible|2006|2027|100000|280000|Craquement au passage;Rapport qui refuse|Synchronisateurs usés, huile de boîte dégradée.|Vidange boîte, réglage tringlerie, réfection si nécessaire.|300|2200|Surveillance|Transmission|Synchronisateurs usés et huile de boîte oxydée.|Craquements, rapports refusés, usure des pignons.|Vidange de boîte, réglage de la tringlerie, réfection des synchronisateurs si nécessaire.",
    "Antivol clé non reconnue|GENE;EB2;EA211|208;Golf;Clio;Tucson|1;2;3;4|modérée|faible|2006|2027|20000|220000|Démarrage refusé;Clé non reconnue|Transpondeur ou antenne d'antidémarrage défaillants.|Appairage valise, remplacement antenne, contrôle transpondeur.|150|800|Surveillance|Électronique|Antenne d'antidémarrage ou transpondeur de clé défaillant.|Démarrage impossible, immobilisation imprévisible.|Appairage à la valise, remplacement de l'antenne, contrôle du transpondeur de clé.",
    "Lève-vitre et tringlerie|GENE|Clio;Golf;208;Tucson|1;2;3;4|mineure|moyenne|2006|2027|40000|220000|Vitre bloquée;Bruit moteur|Mécanisme de lève-vitre fatigué, coulisses sèches.|Remplacement mécanisme, graissage, réinitialisation anti-pincement.|150|700|Surveillance|Carrosserie|Mécanisme et moteur de lève-vitre usés, coulisses non lubrifiées.|Vitre bloquée, anti-pincement déclenché, inconfort.|Remplacer le mécanisme, graisser les coulisses, réinitialiser l'anti-pincement.",
    "Entretien V8 / V12 lourd|EA825;FERV8;LAMV10;M177|Mclaren;Bentayga;Continental GT;Urus;Huracan;Roma;812|1;3;8;4|info|faible|2006|2027|0|150000|Coût d'entretien élevé|Motorisations d'exception à accès mécanique spécifique.|Entretien réseau constructeur, huile spec, intervalles réduits en sportif.|0|0|Note utilisation|Entretien|Architecture V8/V12 biturbo à accès complexe et charges thermiques élevées.|Coûts d'entretien très supérieurs, risques si entretien différé.|Entretien en réseau, huile spec, intervalles réduits en usage sportif, contrôle des turbos."
  ];

  /* ref|marques|familles|modèles|phases|titre|date|catégorie|sévérité|résumé|action|domaine */
  var TS = [
    "RPL-PSA-2024-EB2|peugeot;citroen;opel;ds;fiat|EB2;EB2G3|208;2008;308;3008;C3;C4;Corsa;Astra|1;2;3|Campagne courroie de distribution PureTech|2024-04|Rappel|critique|Casse moteur par colmatage de crépine sur 1.2 PureTech 2012-2023.|Contrôle et remplacement de la courroie, nettoyage du circuit d'huile, prise en charge selon VIN.|Distribution",
    "RPL-PSA-2023-DV5|peugeot;citroen;opel;ds|DV5|308;3008;5008;508;C4;C5;Corsa;Astra|2;3|Campagne chaîne AAC 1.5 BlueHDi|2023-11|Rappel|critique|Rupture de chaîne d'arbre à cames pouvant casser le moteur.|Kit chaîne 8 mm renforcé, pignons, carter modifié, contrôle de la distribution.|Distribution",
    "RPL-PSA-2021-VAC|peugeot;citroen;ds|EB2;DV5|3008 II;5008 II;2008 II;C5 Aircross|2|Campagne pompe à vide de freinage|2021-06|Rappel|critique|Défaut d'assistance de freinage lié à la pompe à vide.|Pompe à vide remplacée, contrôle du circuit d'assistance, essai de freinage.|Freinage",
    "RPL-PSA-2019-ADB|peugeot;citroen;ds;opel|DV5;DV6;DW10|3008;5008;508;C5;DS7|2;3|Campagne réservoir AdBlue BlueHDi|2019-10|Rappel|majeure|Défaut du réservoir-pompe AdBlue, countdown et immobilisation.|Réservoir-pompe, injecteur urée, reset des apprentissages SCR.|Antipollution",
    "RPL-PSA-2018-SUS|peugeot;citroen|EB2;DV5|3008 II;5008 II;C5 Aircross|2|Campagne trains roulants avant|2018-05|Rappel|majeure|Fixation et usure prématurée d'éléments de train avant.|Contrôle et remplacement des biellettes et fixations, géométrie.|Suspension",
    "TSB-PSA-2024-EDCS6|peugeot;citroen;opel;ds;fiat;alfa;jeep;lancia|EB2G3|208;2008;308;408;C3;C4;Corsa;Mokka;Astra;600;Tonale;Junior|2;3;4;6|Bulletin boîte e-DCS6 hybride|2024-06|Transmission|modérée|À-coups et calages au redémarrage sur premières séries.|Mise à jour calculateur boîte et moteur, apprentissages, essai routier.|Transmission",
    "TSB-PSA-2024-ECMP|peugeot;citroen;opel;ds;fiat;jeep;toyota|ZKX|208 II;2008 II;C3 IV;Corsa F;Mokka B;Proace City|1;2|Bulletin e-CMP chargeur et 12V|2024-05|Charge|modérée|Charge AC interrompue et véhicule non prêt.|Diagnostic OBC, mise à jour, batterie 12V AGM, contrôle du câble T2.|Charge",
    "TSB-PSA-2020-EAT8|peugeot;citroen;ds;opel|DV5;DW10;EP6P|3008 II;5008 II;508 II;DS7;C5 Aircross|2|Bulletin logiciel boîte EAT8|2020-09|Transmission|modérée|À-coups et hésitations à basse vitesse.|Mise à jour calculateur boîte, recalibration, essai routier.|Transmission",
    "TSB-PSA-2023-CAL|peugeot;citroen;ds;opel|EB2;DV5;EB2G3|208;3008;5008;C5;Corsa|2;3|Bulletin calibration caméra et radar|2023-04|ADAS|modérée|ADAS indisponibles après vitrage ou choc.|Calibration statique et dynamique de la caméra et du radar.|ADAS",
    "TSB-RLT-2019-H5HT|renault;dacia|H5Ht;HR12|Clio IV;Captur I;Mégane IV;Kadjar;Scénic IV|3;4|Bulletin consommation d'huile 1.2 TCe|2019-03|Moteur|critique|Consommation excessive et casses moteur sur premières séries.|Test normé sur 1000 km puis échange moteur sous extension, dossier VIN.|Moteur",
    "RPL-RLT-2019-EGR|renault;dacia|M9R|Mégane IV;Kadjar;Scénic IV;Trafic;Espace V|3;4|Campagne refroidisseur EGR dCi|2019-10|Rappel|critique|Fuite interne du refroidisseur EGR sur certaines séries.|Refroidisseur remplacé, contrôle admission et faisceau, éligibilité VIN.|Refroidissement",
    "TSB-RLT-2020-K9K|renault;dacia;nissan;mercedes|K9K|Clio;Captur;Mégane;Sandero;Duster;Micra;Qashqai;Classe A;Citan|1;2;3;4|Bulletin vidange 15000 km huile RN17|2020-05|Entretien|modérée|Protection des coussinets et du turbo par réduction de l'intervalle.|Vidange 15000 km ou 1 an maximum, huile RN17 ou MB 229.52.|Entretien",
    "TSB-RLT-2024-AMPR|renault;alpine;nissan|5AT|R5 E-Tech;A290;A390|Micra|1|Bulletin 12V et gestion de charge AmpR|2024-11|Batterie 12V|mineure|Véhicule non prêt après stockage prolongé.|Batterie 12V, mise à jour logicielle, maintien de charge.|Batterie 12V",
    "RPL-BMW-2022-EGR|bmw;mini|B47;N47|Série 1;Série 3;Série 5;X1;X3;X5;Countryman|3;4;6;7|Campagne refroidisseur EGR diesel|2022-08|Rappel|critique|Fuite de glycol avec risque d'incendie.|Refroidisseur, admission et faisceau si atteint, contrôle VIN.|Refroidissement",
    "RPL-BMW-2021-N47|bmw;mini|N47;B47|Série 1;Série 3;X1;X3;Countryman|3;6;2|Campagne chaîne de distribution|2021-04|Rappel|critique|Allongement de chaîne côté volant moteur pouvant casser le moteur.|Kit chaîne complet dernière référence, guides, tendeur, contrôle calage.|Distribution",
    "RPL-BMW-2024-IB|bmw|GEN5|i4;iX;iX1|1|Campagne gestion batterie HV Gen5|2024-05|Rappel|majeure|Défaut logiciel de surveillance de la batterie haute tension.|Mise à jour logicielle, contrôle des modules, essai de validation.|Batterie HV",
    "TSB-BMW-2019-CBS|bmw;mini|B48;B58;B47|Série 1;Série 3;Série 5;X1;X3;X5;Countryman;Cooper|3;4;6;7|Bulletin huile LL-17FE+ et CBS réduit|2019-04|Entretien|info|Spécification d'huile et intervalles CBS trop longs en usage sévère.|0W-20 LL-17FE+ et CBS ramené à 15000 km ou 1 an.|Entretien",
    "RPL-MB-2023-EQ|mercedes|EM0055|EQA;EQB;EQC;EQE;EQS|1|Campagne gestion HV et chargeur EQ|2023-09|Rappel|majeure|Défaut de surveillance batterie et de chargeur embarqué.|Mise à jour logicielle, contrôle OBC et batterie 12V.|Batterie HV",
    "TSB-MB-2021-NOX|mercedes|OM654;OM651|Classe C;Classe E;GLC;GLE;GLS;Vito|4;5;6|Bulletin sondes NOx diagnostic guidé|2021-03|Antipollution|modérée|Countdown antipollution récurrent.|Diagnostic des sondes, injecteur urée, reset SCR, AdBlue frais.|Antipollution",
    "TSB-MB-2022-48V|mercedes|M254;M256|Classe C;Classe E;GLC;GLE|5;6|Bulletin système 48V et courroie|2022-05|Hybridation|modérée|Voyants 48V et redémarrages erratiques.|Contrôle RSG, courroie dédiée, batterie 48V, DC-DC.|Hybridation",
    "RPL-VW-2022-EA288|vw;audi;skoda;seat;cupra|EA288;EA189|Golf;Passat;Tiguan;Octavia;Superb;Ateca;Leon;A4;A5;Q5|2;3;4;7;8|Campagne refroidisseur EGR TDI|2022-04|Rappel|critique|Risque d'incendie par fuite interne du refroidisseur EGR.|Refroidisseur remplacé, admission contrôlée, éligibilité VIN.|Refroidissement",
    "RPL-VW-2023-ID|vw;audi;skoda;cupra|APP310;APP550|ID.3;ID.4;ID.5;Enyaq;Q4 e-tron;Born|1|Campagne ouvrants et surveillance HV MEB|2023-07|Rappel|majeure|Verrouillage de porte et surveillance HV sur certaines séries.|Contrôle et remplacement des actionneurs, mise à jour logicielle.|Carrosserie",
    "TSB-VW-2020-DQ200|vw;audi;skoda;seat;cupra|EA211;EA111|Polo;Golf;T-Roc;Octavia;Fabia;Ibiza;Leon;A1;A3;Q2|1;2;3;4;5;6;7;8|Bulletin DSG7 DQ200 logiciel et huile|2020-02|Transmission|majeure|À-coups et défauts de mécatronique sur DQ200 à sec.|Mise à jour logiciel, huile spec, mécatronique si accumulateur hors service.|Transmission",
    "TSB-VAG-2025-PPE|audi;porsche|J1|Q6 e-tron;Macan Electric|1|Bulletin PPE 800V préconditionnement|2025-02|Logiciel|modérée|Bugs de lancement de la plateforme PPE 800V.|Mise à jour, batterie 12V, préconditionnement avant charge DC.|Logiciel",
    "RPL-POR-2021-J1|porsche;audi|J1|Taycan;e-tron GT|1|Campagne logiciel puissance onduleur|2021-06|Rappel|majeure|Perte de puissance soudaine par défaut d'onduleur ou de 12V.|Campagne logicielle, diagnostic HV, contrôle batterie 12V.|Batterie HV",
    "TSB-POR-2019-PDK|porsche|9A2;MA2;EA825|911 992;718 Cayman;Macan I;Cayenne III;Panamera|8;4;1;3;2|Bulletin vidange PDK 60000 km|2019-06|Transmission|info|Huile PDK dégradée en usage urbain.|Vidange PDK et filtre à 60000 km, huile spec Porsche.|Transmission",
    "TSB-FRD-2019-FOX|ford|FOX|Fiesta VII;Focus III;Focus IV;Puma;EcoSport|3;4;7|Bulletin 1.0 EcoBoost huile exclusive|2019-08|Distribution|critique|Désagrégation de courroie si huile non conforme.|5W-20 WSS-M2C948-B exclusivement, contrôle courroie et crépine.|Distribution",
    "RPL-FRD-2017-FOX|ford|FOX|Fiesta VII;Focus III;EcoSport|3;7|Campagne durite de dégazage EcoBoost|2017-03|Rappel|critique|Surchauffe et risque d'incendie par fuite de liquide.|Remplacement de la durite de dégazage, contrôle complet du circuit.|Refroidissement",
    "RPL-FRD-2022-MACHE|ford|GE1|Mustang Mach-E|1|Campagne contacteurs HV Mach-E|2022-06|Rappel|critique|Ouverture sous charge des contacteurs haute tension.|Boîtier contacteurs remis à niveau, logiciel, essai de validation.|Batterie HV",
    "TSB-FRD-2021-PAN|ford;vw|PANTHER|Transit Custom;Transit 2T;Kuga III;Ranger;Amarok|2;3;4|Bulletin 2.0 EcoBlue courroie 20000 km|2021-02|Distribution|critique|Usure prématurée de la courroie immergée.|Inspection tous les 20000 km, crépine, huile WSS-M2C950-A.|Distribution",
    "RPL-TYT-2022-BZ4X|toyota;lexus;subaru|E4TN|bZ4X;RZ;Solterra|1|Campagne boulons de roue e-TNGA|2022-06|Rappel|critique|Risque de desserrage de roue sur premiers lots.|Boulons de moyeu remplacés, couple contrôlé, VIN avant livraison.|Pneumatiques",
    "TSB-TYT-2020-HYB|toyota;lexus;suzuki|ZR;ZR2;A25A|Yaris IV;Corolla E210;C-HR II;RAV4 V;Prius V;UX;NX II;Swace|1;2;4;5;12|Bulletin filtre batterie hybride 30000 km|2020-06|Hybridation|info|Colmatage du filtre de batterie HV sous l'assise.|Nettoyage tous les 30000 km et bilan de santé annuel.|Hybridation",
    "TSB-TYT-2019-GD|toyota|GD;GD2|Hilux VIII;Land Cruiser 250|8;1|Bulletin DPF calculateur régénération|2019-09|Antipollution|majeure|Régénérations incomplètes en usage urbain.|Mise à jour calculateur, régénération forcée, trajet autoroutier.|Antipollution",
    "TSB-HND-2018-L15B|honda|L15B|Civic X;CR-V V|10;5|Bulletin dilution d'huile PGM-FI|2018-11|Moteur|majeure|Essence dans l'huile par climat froid et trajets courts.|Mise à jour PGM-FI, vidange rapprochée, contrôle du niveau.|Moteur",
    "RPL-HND-2020-FUEL|honda;acura|L15B;LFB|Civic X;Civic XI;CR-V V;CR-V VI;Jazz IV;Integra|10;11;5;6;4|Campagne pompe carburant basse pression|2020-05|Rappel|critique|Déformation du rotor pouvant couper l'alimentation.|Remplacement de la pompe, contrôle démarrage et pression rail.|Carburant",
    "RPL-HK-2021-LGEV|hyundai;kia;jaguar;chevrolet|LGEV;EM57|Kona I;Ioniq I;Niro I;I-Pace;Bolt EV;Leaf II|1;2|Campagne batterie LG cellules|2021-01|Rappel|critique|Risque d'incendie des cellules LG sur lots identifiés.|BMS, modules ou pack, limitation transitoire, consignes de stationnement.|Batterie HV",
    "RPL-HK-2024-EGMP|hyundai;kia;genesis|EGMP|Ioniq 5;Ioniq 6;EV6;EV9;GV60|1|Campagne ICCU 800V|2024-03|Rappel|majeure|Perte de puissance et 12V non chargée par ICCU défaillant.|Logiciel ICCU puis remplacement si DTC, contrôle batterie 12V.|Charge",
    "RPL-HK-2023-ABS|hyundai;kia;genesis|G4FP;EGMP|Tucson IV;Sportage V;Ioniq 5;EV6;GV60|1;4;5|Campagne module ABS relais|2023-09|Rappel|critique|Court-circuit possible du module ABS à l'arrêt.|Remplacement du relais et du faisceau, stationner à l'écart.|Freinage",
    "TSB-HK-2020-KSDS|hyundai;kia|G4KH|Ceed GT;ProCeed;Tucson III;Sportage IV;i30 N|2;3;4|Bulletin KSDS détection cliquetis|2020-07|Moteur|critique|Coussinets de bielles Theta selon marché.|Mise à jour KSDS et prise en charge moteur selon VIN.|Moteur",
    "TSB-MZD-2019-SH|mazda|SH;SKD33|Mazda3 III;Mazda6 III;CX-5 II;CX-60;CX-80|1;2;3|Bulletin Skyactiv-D jauge X et PCM|2019-03|Moteur|majeure|Dilution par régénérations FAP incomplètes.|Jauge repère X à chaque plein, vidange 10-12000 km, mise à jour PCM.|Moteur",
    "TSB-JLR-2020-AJ20|landrover;jaguar|AJ200D|Defender;Discovery Sport;Evoque II;Velar;F-Pace;E-Pace;XE;XF|1;2|Bulletin Ingenium chaîne et courroie|2020-09|Distribution|critique|Chaîne 2.0D allongée et courroie humide 1.5 essence.|Kit chaîne révisé, inspection courroie, huile STJLR, 16000 km max.|Distribution",
    "RPL-JLR-2023-IPACE|jaguar|LGEV|I-Pace|1|Campagne I-Pace batterie LG|2023-05|Rappel|critique|Risque thermique des cellules LG.|Limitation de charge transitoire puis remplacement des modules ou du pack.|Batterie HV",
    "RPL-GM-2021-BOLT|chevrolet|ULT;LGEV|Bolt EV|1|Campagne Bolt EV batterie LG|2021-08|Rappel|critique|Risque d'incendie des cellules LG, défaut de fabrication.|Modules ou pack, logiciel de limitation, stationner à l'écart.|Batterie HV",
    "RPL-GM-2023-L87|cadillac;chevrolet;gmc|L87;L84|Tahoe;Silverado;Escalade;Corvette|4;5;8|Campagne moteur V8 AFM DFM|2023-04|Rappel|majeure|Usure des poussoirs de désactivation de cylindres.|Contrôle et remplacement du kit poussoirs, huile dexos spec.|Moteur",
    "RPL-RAM-2023-HEMI|ram;dodge;chrysler;jeep|HEMI|1500 DT;Charger VII;Challenger III;Durango IV|5;7;3;4|Campagne poussoirs AFM HEMI|2023-04|Rappel|majeure|Usure des poussoirs de désactivation de cylindres.|Kit poussoirs révisé, arbre à cames si atteint, huile MS-6395.|Moteur",
    "TSB-FCA-2019-MJT|fiat;alfa;jeep|MJ16;MJ13;MJ23|500X;Tipo;Renegade;Compass;Ducato|1;2;3|Bulletin MultiJet courroie 120000 km|2019-05|Distribution|modérée|Échéances de courroie 1.6, 2.0, 2.2 et 2.3.|Courroie, galets, pompe à eau, huile 5W-30 C2 spec.|Distribution",
    "TSB-FCA-2018-TA|fiat;abarth;alfa|TJET|Panda;500;595;695;Giulietta|1;3|Bulletin MultiAir huile 5W-40 C3|2018-03|Moteur|majeure|Module MultiAir hydraulique très sensible à l'huile.|5W-40 C3 spec exclusivement, vidange 15000 km maximum.|Moteur",
    "TSB-NSN-2018-HRA2|nissan|HRA2;HR13|Micra V;Juke I;Note III;Qashqai J12|5;1;3|Bulletin 1.2 DIG-T chaîne et consommation|2018-06|Moteur|majeure|Allongement de chaîne et consommation d'huile.|Contrôle du bruit à froid, test de consommation, kit chaîne si nécessaire.|Distribution",
    "TSB-NSN-2022-CVT|nissan;infiniti|HR13;KR20|Qashqai J11;Qashqai J12;X-Trail T32;Juke II;QX50|2;3;4;1|Bulletin CVT Xtronic et VC-Turbo|2022-05|Transmission|majeure|Patinage CVT et cognement VC-Turbo.|Vidange CVT NS-3 60000 km, huile spec VC-Turbo, analyse d'huile.|Transmission",
    "TSB-SUB-2022-CVT|subaru|FB20;FB25|Impreza V;XV II;Crosstrek III;Forester V;Outback VI|2;3;5;6|Bulletin CVT Lineartronic 60000 km|2022-02|Transmission|modérée|À-coups et patinage si huile CVT dégradée.|Vidange CVT 60000 km, apprentissages, huile spec Subaru.|Transmission",
    "TSB-CN-2025-OTA|byd;mg;chery;geely;zeekr;xpeng;nio;leapmotor;ora;haval;hongqi;xiaomi|LPEV;XPEV;NIOEV;SEAE;EMG;EBY;HQE;XIAE|C10;ORA 03;G6;ET5;EX5;MG4;Seal;Zeekr X;Tiggo 7;H6;E-HS9;SU7|1|Bulletin VE Chine OTA et 12V|2025-02|Logiciel|mineure|Écrans figés et batterie 12V déchargée après OTA.|Dernière version logicielle, batterie 12V AGM, maintien de charge.|Logiciel",
    "TSB-CN-2025-HEAT|nio;xpeng;zeekr;byd;mg;leapmotor|NIOEV;XPEV;SEAE;EBY;EMG;LPEV|ET5;G6;Zeekr X;Seal;MG4;C10|1|Bulletin pompe à chaleur vanne 4 voies|2025-01|Climatisation|modérée|Chauffage faible en hiver et autonomie réduite.|Vanne 4 voies, mise à jour logiciel thermique, contrôle compresseur.|Climatisation",
    "TSB-CN-2024-DCT|chery;haval;geely;mg|SQRF4J16;GW4B15;GW4C20|Tiggo 7;Tiggo 8;Jolion;H6;Coolray|1|Bulletin DCT7 et DHT cartographie|2025-04|Transmission|modérée|À-coups en ville sur DCT7 et DHT.|Mise à jour calculateur boîte, apprentissages, essai routier.|Transmission",
    "TSB-GEN-2024-HV|hyundai;kia;genesis|EGMP|Ioniq 5;Ioniq 6;EV6;EV9;GV60|1|Bulletin préconditionnement batterie hiver|2024-12|Batterie HV|info|Charge DC lente par temps froid.|Activation du préconditionnement via navigation vers borne, mise à jour BMS.|Batterie HV",
    "TSB-ALL-2024-ADAS|peugeot;vw;bmw;mercedes;hyundai;toyota;renault;ford;volvo;audi|EB2;EA211;B48;M254;G4FP;EGMP;APP310;ZR;FOX;B4204T|3008;5008;Golf;Série 3;Classe C;Tucson;Ioniq 5;ID.3;Corolla;Clio V;Focus IV;XC60 II;A3 8Y|2;3;4;1;12;5;7;8|Bulletin calibration ADAS après vitrage|2024-06|ADAS|modérée|ACC et maintien de voie indisponibles après pare-brise.|Calibration statique et dynamique caméra, radar si nécessaire.|ADAS",
    "TSB-ALL-2023-EPB|peugeot;citroen;vw;bmw;mercedes;hyundai;dodge|EB2;DV5;EA211;B48;M254;G4FP;HEMI|3008;5008;C5;Golf;Passat;Série 3;Classe C;Tucson;Durango|2;3;4|Bulletin frein de parking électrique|2023-09|Freinage|modérée|Blocage EPB et actionneur fatigué.|Remplacement actionneur, procédure de dépose, calibration valise.|Freinage",
    "TSB-ALL-2022-12V|peugeot;renault;vw;bmw;mercedes;hyundai;ford;fiat|EB2;DV5;EA211;B48;M254;G4FP;FOX|208;3008;C3;Clio;Golf;Série 3;Classe C;Tucson;Fiesta;Panda|1;2;3;4|Bulletin batterie 12V Stop and Start|2022-10|Batterie 12V|modérée|Non prêt et voyants aléatoires par batterie AGM/EFB usée.|Batterie AGM/EFB, test alternateur, reset BSI, contrôle DC-DC.|Batterie 12V",
    "TSB-ALL-2025-INJ|peugeot;vw;mercedes;bmw;landrover;toyota;fiat;kia;mitsubishi;nissan;ram|DV5;DW10;EA288;OM654;B47;AJ200D;GD;MJ16;D4HB;4N15;CTD|3008;508;Tiguan;Classe C;Série 3;Defender;Hilux;Ducato;Sorento;L200;Navara|2;3;4|Bulletin injecteurs diesel débit retour|2025-05|Injection|modérée|Claquements et démarrage difficile par usure des injecteurs.|Test débit retour, codage IMA/SCN, remplacement hors cote.|Injection",
    "TSB-ALL-2025-SCR|peugeot;vw;mercedes;bmw;ford;landrover;mazda;toyota;fiat;kia;mitsubishi;nissan;ram;chevrolet|DV5;DW10;EA288;OM654;B47;PANTHER;AJ200D;SH;GD;MJ16;D4HB;4N15;CTD|3008;508;Tiguan;Classe C;Série 3;Transit;Defender;CX-5;Hilux;Ducato;Sorento;L200;Navara;Silverado|2;3;4;5|Bulletin AdBlue SCR cristallisation|2025-06|Antipollution|modérée|Countdown antipollution et cristallisation de l'urée.|Réservoir-pompe, injecteur urée, sondes NOx, reset SCR, AdBlue ISO 22241.|Antipollution",
    "TSB-ALL-2025-DPF|peugeot;vw;mercedes;bmw;ford;landrover;mazda;toyota;fiat;kia;mitsubishi;nissan;ram;chevrolet|DV5;DW10;EA288;OM654;B47;PANTHER;AJ200D;SH;GD;MJ16;D4HB;4N15;CTD|3008;508;Tiguan;Classe C;Série 3;Transit;Defender;CX-5;Hilux;Ducato;Sorento;L200;Navara;Silverado|2;3;4;5|Bulletin FAP colmatage urbain|2025-07|Antipollution|modérée|Régénérations incomplètes et dilution d'huile en urbain.|Régénération forcée, nettoyage ou remplacement FAP, vidange si dilution.|Antipollution"
  ];

  /* clé|familles|carburant|base km|mois|huile|litres|distribution|km dist|mois dist|opérations|contrôles|fluides */
  var SVC = [
    "def|*|*|20000|12|5W-30 ACEA C3|4.5|Selon constructeur|150000|72|Vidange huile + filtre^20000^12;Filtre habitacle^20000^12;Filtre à air^40000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Courroie accessoires^120000^72;Contrôle plaquettes et disques^20000^12;Contrôle trains et géométrie^40000^24;Contrôle éclairage et ADAS^20000^12;Contrôle pneumatiques^10000^6;Rotation pneumatiques^10000^6|Niveau huile;Niveau LDR;Liquide de freins;Pression pneus;Plaquettes;Jeux direction;Fuites sous caisse;Voyants valise;Éclairage;Essuie-glaces|DOT4;G12 OAT;120;2.4;2.4;R1234yf;AGM 70Ah",
    "ess|*|e|20000|12|0W-20 API SP|4.2|Chaîne|0|0|Vidange huile + filtre^20000^12;Filtre habitacle^20000^12;Filtre à air^40000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Nettoyage papillon^60000^0;Contrôle décanteur^80000^0;Contrôle plaquettes et disques^20000^12;Contrôle trains et géométrie^40000^24;Contrôle catalyseur et sondes^60000^0;Contrôle pneumatiques^10000^6|Niveau huile;Niveau LDR;Dilution essence;Pression pneus;Plaquettes;Jeux direction;Fuites;Voyants;Ralenti et ratés|DOT4;G12 OAT;115;2.4;2.4;R1234yf;EFB 60Ah",
    "die|*|d|20000|12|5W-30 ACEA C3|5.0|Selon constructeur|150000|72|Vidange huile + filtre^20000^12;Filtre gazole^40000^48;Filtre habitacle^20000^12;Filtre à air^40000^48;Appoint AdBlue^10000^6;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Nettoyage EGR^60000^0;Contrôle régénération FAP^40000^0;Contrôle injecteurs^80000^0;Bougies de préchauffage^80000^0;Contrôle plaquettes et disques^20000^12;Contrôle trains et géométrie^40000^24;Contrôle turbo et durites^60000^0;Contrôle pneumatiques^10000^6|Niveau huile;Repère X dilution;Niveau LDR;AdBlue;Pression pneus;Plaquettes;Fuites gazole;Voyants antipollution;Bruit turbo;Fumée|DOT4;G12 OAT;125;2.5;2.5;R1234yf;AGM 80Ah",
    "hyb|*|h|15000|12|0W-16 API SP|4.2|Chaîne|0|0|Vidange huile + filtre^15000^12;Filtre batterie HV^30000^24;Filtre habitacle^15000^12;Filtre à air^40000^48;Bougies iridium^100000^0;Liquide de freins^0^24;LDR moteur et inverter^150000^120;Bilan santé HV^15000^12;Contrôle plaquettes et disques^15000^12;Contrôle trains et géométrie^40000^24;Contrôle pneumatiques^10000^6|Niveau huile;LDR inverter;Ventilation batterie HV;Pression pneus;Plaquettes;Corrosion disques;Voyants hybridation|DOT4;SLLC;103;2.4;2.4;R1234yf;AGM 60Ah",
    "phe|*|p|15000|12|0W-20 API SP|4.5|Chaîne|0|0|Vidange huile + filtre^15000^12;Filtre habitacle^15000^12;Filtre à air^40000^48;Bougies^60000^48;Liquide de freins^0^24;LDR moteur et HV^120000^72;Bilan HV et OBC^15000^12;Contrôle câble T2^20000^12;Contrôle plaquettes et disques^15000^12;Contrôle trains^40000^24;Contrôle pneumatiques^10000^6|Niveau huile;Niveau LDR;Charge AC et DC;Câble T2;Pression pneus;Corrosion disques;Voyants HV;Batterie 12V|DOT4;LDR spec;125;2.5;2.5;R1234yf;AGM 70Ah",
    "ele|*|b|20000|24|Sans objet|0|Réducteur|150000|0|Filtre habitacle^20000^24;Liquide de freins^0^24;Huile réducteur^150000^0;LDR batterie HV^120000^72;Test batterie 12V^30000^24;Bilan SOH batterie HV^15000^12;Contrôle freins et corrosion^15000^12;Contrôle trains et géométrie^40000^24;Rotation pneumatiques^10000^6;Contrôle câble T2^20000^12;Contrôle pompe à chaleur^40000^24;Mise à jour logiciel BMS^20000^12|Batterie 12V;LDR batterie;SOH HV;Corrosion disques;Pression pneus;Usure pneus;Charge AC et DC;Fuites circuit batterie;Voyants HV|DOT4 LV;LDR batterie spec;130;2.6;2.6;R1234yf;AGM 12V",
    "EB2|EB2;EB2G3|e|20000|12|0W-20 PSA B71 2010|3.2|Courroie humide bain d'huile|100000|72|Vidange huile + filtre^20000^12;Contrôle visuel courroie humide^20000^12;Contrôle crépine pompe à huile^40000^12;Courroie + crépine^100000^72;Filtre habitacle^20000^12;Filtre à air^40000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Boîtier eau et thermostat^90000^0;Contrôle consommation d'huile^10000^6;Contrôle plaquettes et disques^20000^12;Contrôle trains et biellettes^40000^24|Niveau huile;Consommation d'huile;Niveau LDR;État courroie;Débris carter;Pression huile;Pression pneus;Plaquettes;Biellettes;Voyants|DOT4;G30 PSA;110;2.4;2.4;R1234yf;AGM 60Ah",
    "DV5|DV5;DV6;DW10|d|25000|12|0W-30 PSA B71 2312|3.9|Courroie + chaîne AAC|150000|120|Vidange huile + filtre^25000^12;Contrôle chaîne AAC 7 mm^60000^0;Kit chaîne AAC 8 mm renforcé^100000^0;Courroie distribution + pompe à eau^150000^120;Filtre gazole^40000^48;Filtre habitacle^25000^12;Filtre à air^40000^48;Appoint AdBlue^10000^6;Réservoir pompe AdBlue^60000^0;Contrôle sondes NOx^60000^0;Nettoyage EGR^60000^0;Contrôle régénération FAP^40000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Contrôle turbo géométrie^70000^0;Contrôle injecteurs^80000^0;Contrôle plaquettes et disques^25000^12;Pompe à vide freinage^60000^0|Niveau huile;Niveau LDR;AdBlue;Bruit chaîne AAC;Countdown SCR;Pression pneus;Plaquettes;Assistance freinage;Fuites|DOT4;G30 PSA;110;2.4;2.4;R1234yf;AGM 70Ah",
    "K9K|K9K;M9R|d|15000|12|5W-30 RN17|4.5|Courroie de distribution|150000|72|Vidange huile + filtre^15000^12;Courroie + galets + pompe à eau^150000^72;Filtre gazole^30000^24;Filtre à air^30000^24;Filtre habitacle^15000^12;Écoute coussinets de bielles^120000^0;Analyse huile limaille^60000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Contrôle alimentation huile turbo^60000^0;Contrôle injecteurs débit retour^80000^0;Appoint AdBlue si SCR^10000^6;Contrôle plaquettes^15000^12|Niveau huile;Limaille;Niveau LDR;Bruit coussinets;Pression pneus;Plaquettes;Fuites;Bruit turbo|DOT4;Glaceol RX D;110;2.4;2.4;R1234yf;AGM 70Ah",
    "VAG|EA211;EA111;EA888;EA113;EA288;EA189|e|15000|12|0W-20 VW 508 00|4.0|Courroie ou chaîne selon code|210000|0|Vidange huile + filtre^15000^12;Contrôle courroie distribution^90000^0;Courroie + galets + pompe à eau^210000^0;Module pompe à eau thermostat^90000^0;Filtre habitacle^30000^24;Filtre à air^60000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Vidange DSG7 DQ200^60000^0;Nettoyage papillon^60000^0;Contrôle consommation d'huile^10000^6;Contrôle plaquettes^15000^12|Niveau huile;Niveau LDR;Fuite module eau;Pression pneus;Plaquettes;À-coups DSG;Consommation|DOT4;G12evo;120;2.4;2.4;R1234yf;AGM 70Ah",
    "BMW|B48;B38;B58;S58;B47;N47;B57|e|15000|12|0W-20 BMW LL-17FE+|5.25|Chaîne de distribution|0|0|Vidange huile + filtre^15000^12;Filtre habitacle^25000^24;Filtre à air^60000^48;Bougies^60000^48;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Vidange ZF8^100000^0;Courroie accessoires^120000^72;Contrôle consommation d'huile^10000^6;Bilan HV si PHEV^15000^12;Contrôle refroidisseur huile^80000^0;Contrôle plaquettes^15000^12|Niveau huile;Niveau LDR;Pression pneus;Plaquettes;Charge AC;Fuites|DOT4 LV;BMW HT-12;140;2.5;2.7;R1234yf;AGM 80Ah",
    "MB|OM654;OM651;OM656;M254;M256;M260;M282|d|20000|12|5W-30 MB 229.52|6.0|Chaîne de distribution|0|0|Vidange huile + filtre^20000^12;Filtre gazole^60000^48;Filtre à air^60000^48;Filtre habitacle^25000^24;Appoint AdBlue^10000^6;Diagnostic sondes NOx^60000^0;Nettoyage EGR^60000^0;Contrôle régénération FAP^40000^0;Vidange 9G-Tronic^100000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Codage injecteurs SCN^80000^0;Chaîne côté volant moteur^120000^0;Contrôle plaquettes^20000^12|Niveau huile;Niveau LDR;AdBlue;Countdown;Bruit chaîne;Pression pneus;Plaquettes|DOT4+;MB 331.0;140;2.6;2.6;R1234yf;AGM 95Ah",
    "HK|G4FP;G4FT;G4FTP;G4KH;G4LF;G4LD;G3LC;G4LA;D4FB;D4HB|e|15000|12|0W-20 API SP C2|4.0|Chaîne de distribution|0|0|Vidange huile + filtre^15000^12;Filtre habitacle^15000^12;Filtre à air^40000^48;Bougies^60000^48;Décalaminage GDi^60000^48;Vidange DCT7 ou DCT8^60000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Bilan HV si hybridé^15000^12;Contrôle cliquetis KSDS^40000^0;Contrôle plaquettes^15000^12;Contrôle trains et biellettes^40000^24|Niveau huile;Niveau LDR;Cliquetis moteur;À-coups DCT;Pression pneus;Plaquettes;Biellettes|DOT4;Hyundai LLC;110;2.4;2.4;R1234yf;AGM 60Ah",
    "EGMP|EGMP;EVK;APP310;APP550|b|20000|24|Sans objet|0|Réducteur|150000|0|Filtre habitacle^20000^24;Bilan SOH et ICCU^15000^12;Contrôle DTC ICCU campagne^15000^12;Liquide de freins^0^24;Test batterie 12V^30000^24;LDR batterie HV^120000^72;Huile réducteur^150000^0;Contrôle freins et corrosion^15000^12;Rotation pneumatiques^10000^6;Contrôle pompe à chaleur^40000^24;Mise à jour BMS OTA^20000^12|Batterie 12V;DTC ICCU;SOH HV;Charge AC et DC;Corrosion disques;Chauffage hiver|DOT4;LDR spec;120;2.5;2.5;R1234yf;AGM 70Ah",
    "TYT|ZR;ZR2;A25A;A25AP;M15A| h|15000|12|0W-16 API SP|4.2|Chaîne de distribution|0|0|Vidange huile + filtre^15000^12;Filtre batterie HV^30000^24;Bilan santé HV^15000^12;Filtre habitacle^15000^12;Filtre à air^40000^48;Bougies iridium^100000^0;Liquide de freins^0^24;LDR moteur et inverter^150000^120;Contrôle plaquettes et corrosion^15000^12;Contrôle trains^40000^24;Rotation pneumatiques^10000^6;Câble T2 si PHEV^20000^12|Niveau huile;LDR inverter;Ventilation HV;SOH;Pression pneus;Corrosion disques;Charge AC|DOT4;Toyota SLLC;103;2.4;2.4;R1234yf;AGM 60Ah",
    "JLR|AJ200D;AJ200P;AJ300;AJV8;AJ150P3|d|16000|12|0W-20 STJLR.03.5006|6.0|Chaîne ou courroie humide|100000|72|Vidange huile + filtre^16000^12;Contrôle chaîne Ingenium^60000^0;Kit chaîne révisé^100000^0;Filtre gazole^60000^48;Filtre à air^60000^48;Filtre habitacle^20000^12;Appoint AdBlue^10000^6;Vidange ZF8^100000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Contrôle suspension pneumatique^60000^0;Contrôle injecteurs^80000^0;Contrôle plaquettes^16000^12|Niveau huile;Niveau LDR;Bruit chaîne;AdBlue;Suspension pneumatique;Pression pneus;Plaquettes|DOT4;JLR STJLR;150;2.6;2.8;R1234yf;AGM 95Ah",
    "USV8|HEMI;HEMIHC;CTD;L87;L84;LT1;COYOTE;PENTA|e|12000|12|0W-20 dexos1 Gen3|7.6|Chaîne de distribution|0|0|Vidange huile + filtre^12000^12;Bougies^60000^48;Filtre habitacle^20000^12;Filtre à air^40000^24;Contrôle poussoirs AFM DFM^60000^0;Vidange boîte automatique^80000^0;Liquide de freins^0^24;Liquide de refroidissement^120000^60;Filtre gazole si Duramax^40000^24;Appoint DEF si diesel^10000^6;Contrôle plaquettes^12000^12|Niveau huile;Consommation;Claquement AFM;Niveau LDR;Pression pneus;Plaquettes|DOT4;DEX-COOL;150;2.4;2.6;R1234yf;AGM 80Ah",
    "CNE|EBY;EMG;SEAE;XPEV;NIOEV;LPEV;GWMEV;HQE;XIAE;VFE;TOGGE|b|20000|24|Sans objet|0|Réducteur|150000|0|Filtre habitacle^20000^24;Bilan SOH HV^15000^12;Liquide de freins^0^24;Test batterie 12V^30000^24;LDR batterie HV^120000^72;Huile réducteur^150000^0;Contrôle freins et corrosion^15000^12;Rotation pneumatiques^10000^6;Mise à jour OTA^20000^12;Contrôle pompe à chaleur^40000^24|Batterie 12V;SOH;OTA;Corrosion disques;Pression pneus;Charge AC et DC;Chauffage|DOT4;Spec constructeur;120;2.5;2.5;R1234yf;AGM 60Ah",
    "CNP|DMi;GWMPHEV;LIREV|p|10000|12|0W-20 API SP|4.5|Chaîne de distribution|0|0|Vidange huile + filtre^10000^12;Filtre habitacle^10000^12;Filtre à air^20000^24;Bougies^60000^48;Vidange DHT^60000^0;Bilan HV et OBC^15000^12;Liquide de freins^0^24;LDR moteur et HV^120000^72;Contrôle freins^15000^12;Rotation pneumatiques^10000^6|Niveau huile;Niveau LDR;Charge AC et DC;SOH;À-coups DHT;Pression pneus;Corrosion disques|DOT4;Spec constructeur;120;2.5;2.5;R1234yf;AGM 70Ah"
  ];

  /* Forfaits main-d'œuvre + pièces estimés par nature d'intervention (€) */
  var FORFAITS = [
    ["Vidange", 130], ["Filtre habitacle", 45], ["Filtre à air", 55], ["Filtre gazole", 95],
    ["Bougies de préchauffage", 260], ["Bougies iridium", 190], ["Bougies", 150],
    ["Liquide de freins", 95], ["Liquide de refroidissement", 130], ["LDR", 160],
    ["Courroie distribution", 780], ["Courroie + crépine", 950], ["Courroie + galets", 820],
    ["Courroie accessoires", 220], ["Kit chaîne", 1450], ["Chaîne côté volant", 1600],
    ["Module pompe à eau", 480], ["Boîtier eau", 420], ["Pompe à vide", 320],
    ["Réservoir pompe AdBlue", 1250], ["Appoint AdBlue", 45], ["Sondes NOx", 620],
    ["Nettoyage EGR", 240], ["Nettoyage papillon", 130], ["Nettoyage chaîne", 0],
    ["régénération FAP", 180], ["Décalaminage", 220], ["Injecteurs", 780],
    ["Codage injecteurs", 260], ["turbo", 1350], ["Vidange DSG", 390], ["Vidange DCT", 390],
    ["Vidange ZF8", 420], ["Vidange 9G", 430], ["Vidange boîte", 380], ["Vidange DHT", 340],
    ["Huile réducteur", 240], ["Test batterie 12V", 60], ["Bilan SOH", 120], ["Bilan santé HV", 120],
    ["Bilan HV", 140], ["Filtre batterie HV", 90], ["Mise à jour", 90], ["Diagnostic", 90],
    ["Contrôle", 0], ["Rotation pneumatiques", 50], ["Analyse huile", 110], ["Écoute coussinets", 90],
    ["Pompe à chaleur", 480], ["Câble T2", 60], ["Suspension pneumatique", 620], ["poussoirs", 1900]
  ];

  function nk(s) {
    return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  }
  function slug(s) {
    var k = nk(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return k || "x";
  }
  function num(v, d) {
    var n = Number(v);
    return isFinite(n) ? n : d;
  }
  function txt(v, d) {
    var s = String(v == null ? "" : v).trim();
    return s || d;
  }

  var models = [];
  var md = {};
  BR.forEach(function (b) {
    var bid = b[0];
    md[bid] = [];
    var raw = MD[bid];
    if (!raw) { return; }
    raw.split("|").forEach(function (row) {
      var f = row.split("^");
      var name = txt(f[0], "");
      if (!name) { return; }
      var y0 = num(f[1], 2006);
      var y1 = num(f[2], 2027);
      if (y0 > y1) { var t = y0; y0 = y1; y1 = t; }
      var seg = Math.min(13, Math.max(0, num(f[3], 2)));
      var ph = Math.min(12, Math.max(1, num(f[4], 1)));
      var exists = md[bid].some(function (m) { return m[0] === name; });
      if (exists) { return; }
      md[bid].push([name, y0, y1, seg, ph]);
      models.push({ id: bid + "-" + slug(name), b: bid, n: name, y: [y0, y1], seg: seg, phase: ph });
    });
  });

  var fams = [];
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
    var brands = txt(f[8], "*") === "*" ? ["*"] : f[8].split(";").map(function (x) { return nk(x); }).filter(Boolean);
    var segs = txt(f[9], "*") === "*" ? [] : f[9].split(";").map(function (x) { return num(x, -1); }).filter(function (x) { return x >= 0 && x <= 13; });
    fams.push({
      code: code, fuel: fuel, disp: num(f[2], 0), label: txt(f[3], code), vars: vars,
      gb: txt(f[5], "BVM6"), y0: num(f[6], 2006), y1: num(f[7], 2027), brands: brands, segs: segs
    });
  });

  var me = {};
  models.forEach(function (m) {
    var out = [];
    var seen = {};
    fams.forEach(function (F) {
      var okBrand = F.brands.indexOf("*") > -1 || F.brands.indexOf(nk(m.b)) > -1;
      if (!okBrand) { return; }
      if (F.segs.length && F.segs.indexOf(m.seg) < 0) { return; }
      var a = Math.max(F.y0, m.y[0]);
      var b = Math.min(F.y1, m.y[1]);
      if (a > b) { return; }
      F.vars.forEach(function (v) {
        var key = F.code + "|" + v[0] + "|" + F.gb;
        if (seen[key]) { return; }
        seen[key] = 1;
        out.push([F.code, F.code, F.label + " " + v[0], F.fuel, F.disp, v[0], v[1], F.gb, a, b]);
      });
    });
    if (!out.length) {
      var donor = null;
      for (var i = 0; i < fams.length; i++) {
        if (fams[i].brands.indexOf(nk(m.b)) > -1) { donor = fams[i]; break; }
      }
      if (!donor) {
        for (var j = 0; j < fams.length; j++) {
          if (fams[j].code === "GENE") { donor = fams[j]; break; }
        }
      }
      if (donor) {
        var v0 = donor.vars[0];
        out.push([donor.code, donor.code, donor.label + " " + v0[0], donor.fuel, donor.disp, v0[0], v0[1], donor.gb, m.y[0], m.y[1]]);
      }
    }
    out.sort(function (a, b) { return a[5] - b[5]; });
    me[m.id] = out.slice(0, 12).map(function (e) {
      return [e[0], e[1], e[2] + " (" + e[8] + "-" + e[9] + ")", e[3], e[4], e[5], e[6], e[7], e[8], e[9]];
    });
  });

  var ft = FT.map(function (r) { return r.split("|"); });
  var ts = TS.map(function (r) { return r.split("|"); });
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

  window.MD_RAW = { br: BR, md: md, me: me, ft: ft, ts: ts, svc: svc, segs: SEGS, forfaits: FORFAITS };
  window.__S.data = true;
})();
